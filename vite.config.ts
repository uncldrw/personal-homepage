import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import contentCollections from '@content-collections/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Runes-Modus für alle eigenen Dateien erzwingen (kann mit Svelte 6 entfallen).
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// adapter-auto erkennt Vercel, Netlify, Cloudflare Pages u. a. automatisch.
			adapter: adapter()
		}),
		contentCollections()
	]
});
