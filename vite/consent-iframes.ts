import { relative, sep } from 'node:path';
import type { PreprocessorGroup } from 'svelte/compiler';

type Options = { root?: string; exclude?: string[]; component?: string };

const IMPORT_NAME = 'ConsentIFrame';
const PROTECTED = /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi;
const TAG = /<iframe\b([^>]*)>|<\/iframe\s*>/gi;
const OPT_OUT = /\bdata-consent\s*=\s*["']?off\b/i;

function rewriteMarkup(markup: string): { code: string; changed: boolean } {
	let pending = false;
	let changed = false;
	const code = markup.replace(TAG, (tag, attrs: string | undefined) => {
		if (attrs === undefined) {
			if (!pending) return tag;
			pending = false;
			return `</${IMPORT_NAME}>`;
		}
		if (OPT_OUT.test(attrs)) return tag;
		changed = true;
		pending = !/\/\s*$/.test(attrs);
		return `<${IMPORT_NAME}${attrs}>`;
	});
	return { code, changed };
}

export function consentIframes(options: Options = {}): PreprocessorGroup {
	const exclude = options.exclude ?? ['src/lib/components/embeds', 'node_modules'];
	const component = options.component ?? '#lib/components/embeds/IFrame.svelte';
	const importLine = `import ${IMPORT_NAME} from '${component}';`;

	return {
		name: 'consent-iframes',
		markup({ content, filename }) {
			if (!filename || !/<iframe\b/i.test(content)) return;
			const rel = relative(options.root ?? process.cwd(), filename)
				.split(sep)
				.join('/');
			if (exclude.some((prefix) => rel.startsWith(prefix) || rel.includes(`/${prefix}/`))) return;

			let changed = false;
			let last = 0;
			let code = '';
			for (const match of content.matchAll(PROTECTED)) {
				const result = rewriteMarkup(content.slice(last, match.index));
				changed ||= result.changed;
				code += result.code + match[0];
				last = match.index + match[0].length;
			}
			const tail = rewriteMarkup(content.slice(last));
			changed ||= tail.changed;
			code += tail.code;
			if (!changed) return;

			const instance = /<script\b(?![^>]*\bmodule\b)[^>]*>/i.exec(code);
			code = instance
				? code.slice(0, instance.index + instance[0].length) +
					`\n${importLine}` +
					code.slice(instance.index + instance[0].length)
				: `<script>${importLine}</script>\n${code}`;
			return { code };
		}
	};
}
