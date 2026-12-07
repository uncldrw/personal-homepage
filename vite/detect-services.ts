import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Logger, Plugin } from 'vite';
import { buildCatalog, isExternal } from '../src/lib/consent/catalog.ts';
import { site } from '../src/lib/config/site.ts';

const VIRTUAL_ID = 'virtual:detected-services';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

type Options = { root?: string; dirs?: string[]; ignore?: string[]; extensions?: string[] };

const IFRAME_SRC = /<(?:iframe|IFrame)\b[^>]*?\bsrc\s*=\s*["']([^"'{}]+)["'][^>]*>/g;
const SERVICE_ATTR = /<(?:IFrame|EmbedGate)\b[^>]*?\bservice\s*=\s*["']([^"'{}]+)["']/g;
const DYNAMIC_SRC = /<(?:iframe|IFrame)\b[^>]*?\bsrc\s*=\s*\{/;

function walk(dir: string, extensions: string[], out: string[] = []): string[] {
	let entries;
	try {
		entries = readdirSync(dir, { withFileTypes: true });
	} catch {
		return out;
	}
	for (const entry of entries) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) walk(path, extensions, out);
		else if (extensions.some((ext) => entry.name.endsWith(ext))) out.push(path);
	}
	return out;
}

export function detectServices(options: Options = {}): Plugin {
	const dirs = options.dirs ?? ['src', 'content'];
	const ignore = options.ignore ?? ['src/lib/components/embeds', 'src/routes/_components'];
	const extensions = options.extensions ?? ['.svelte', '.md'];
	const catalog = buildCatalog(site);
	let root = options.root ?? process.cwd();
	let logger: Logger | undefined;
	let current = '[]';
	const warned = new Set<string>();

	const components = Object.entries(catalog.componentServices).map(
		([component, service]) => [new RegExp(`<${component}[\\s/>]`), service] as const
	);

	function warn(message: string) {
		if (warned.has(message)) return;
		warned.add(message);
		(logger?.warn ?? console.warn)(`[detect-services] ${message}`);
	}

	function scan(): string {
		const found = new Set<string>();
		for (const dir of dirs) {
			for (const file of walk(join(root, dir), extensions)) {
				const rel = relative(root, file).split(sep).join('/');
				if (ignore.some((prefix) => rel.startsWith(prefix))) continue;
				const source = readFileSync(file, 'utf8');
				for (const [pattern, service] of components) {
					if (pattern.test(source)) found.add(service);
				}
				for (const [, id] of source.matchAll(SERVICE_ATTR)) {
					if (id in catalog.all) found.add(id);
					else warn(`${rel}: Dienst "${id}" ist nicht registriert.`);
				}
				for (const [, src] of source.matchAll(IFRAME_SRC)) {
					if (!isExternal(src, site.url)) continue;
					const id = catalog.matchEmbed(src);
					if (id) found.add(id);
					else
						warn(
							`${rel}: iFrame von ${src} gehört zu keinem registrierten Dienst. Bitte unter site.services.custom mit passendem "embeds"-Muster anlegen, sonst fehlt er in der Datenschutzerklärung.`
						);
				}
				if (DYNAMIC_SRC.test(source)) {
					warn(
						`${rel}: iFrame mit dynamischer src. Den Dienst bitte per service="…" angeben oder in site.services.enabled eintragen.`
					);
				}
			}
		}
		return JSON.stringify([...found].sort());
	}

	return {
		name: 'detect-services',
		configResolved(config) {
			root = options.root ?? config.root;
			logger = config.logger;
		},
		resolveId(id) {
			if (id === VIRTUAL_ID) return RESOLVED_ID;
		},
		load(id) {
			if (id !== RESOLVED_ID) return;
			current = scan();
			return `export default ${current};`;
		},
		configureServer(server) {
			const refresh = (file: string) => {
				if (!extensions.some((ext) => file.endsWith(ext))) return;
				const next = scan();
				if (next === current) return;
				current = next;
				for (const environment of Object.values(server.environments)) {
					const mod = environment.moduleGraph.getModuleById(RESOLVED_ID);
					if (mod) environment.moduleGraph.invalidateModule(mod);
				}
				server.ws.send({ type: 'full-reload' });
			};
			server.watcher.on('add', refresh);
			server.watcher.on('change', refresh);
			server.watcher.on('unlink', refresh);
		}
	};
}
