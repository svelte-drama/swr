import { escapeSvelte, mdsvex } from 'mdsvex';
import { join } from 'path'
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { codeToHtml } from 'shiki'

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			preprocess: [mdsvex({
				extensions: ['.svx', '.md'],
				highlight: {
					async highlighter(code, lang = 'text') {
						const html = await codeToHtml(code, { lang, theme: 'github-dark' })
						return `{@html \`${escapeSvelte(html)}\` }`;
					}
				},
				layout: join(import.meta.dirname, "./src/lib/markdown-layout.svelte"),
				layoutPropForwarding: "runes"
			})],
			extensions: ['.svelte', '.svx', '.md']
		})
	]
});
