import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin } from 'vite';
import { componentServices } from '../src/lib/consent/registry.ts';

const VIRTUAL_ID = 'virtual:detected-services';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

type Options = { root?: string; dirs?: string[]; ignore?: string[] };

function walk(dir: string, out: string[] = []): string[] {
	let entries;
	try {
		entries = readdirSync(dir, { withFileTypes: true });
	} catch {
		return out;
	}
	for (const entry of entries) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) walk(path, out);
		else if (entry.name.endsWith('.svelte')) out.push(path);
	}
	return out;
}

export function detectServices(options: Options = {}): Plugin {
	const dirs = options.dirs ?? ['src'];
	const ignore = options.ignore ?? ['src/lib/components/embeds'];
	let root = options.root ?? process.cwd();
	let current = '[]';

	const patterns = Object.entries(componentServices).map(
		([component, service]) => [new RegExp(`<${component}[\\s/>]`), service] as const
	);

	function scan(): string {
		const found = new Set<string>();
		for (const dir of dirs) {
			for (const file of walk(join(root, dir))) {
				const rel = relative(root, file).split(sep).join('/');
				if (ignore.some((prefix) => rel.startsWith(prefix))) continue;
				const source = readFileSync(file, 'utf8');
				for (const [pattern, service] of patterns) {
					if (pattern.test(source)) found.add(service);
				}
			}
		}
		return JSON.stringify([...found].sort());
	}

	return {
		name: 'detect-services',
		configResolved(config) {
			root = options.root ?? config.root;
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
				if (!file.endsWith('.svelte')) return;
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
