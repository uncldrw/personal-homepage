import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import contentCollections from '@content-collections/vite';
import { defineConfig } from 'vite';
import { detectServices } from './vite/detect-services.ts';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Runes-Modus für alle eigenen Dateien erzwingen (kann mit Svelte 6 entfallen).
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ regions: ['fra1'] }),
			prerender: { handleUnseenRoutes: 'ignore' }
		}),
		contentCollections(),
		detectServices()
	]
});
