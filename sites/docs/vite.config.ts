import { escapeSvelte, mdsvex } from 'mdsvex'
import { join } from 'path'
import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import { codeToHtml } from 'shiki'
import { rehypeGithubAlerts } from 'rehype-github-alerts'
import { remarkToc } from './src/lib/remark-toc.ts'

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				experimental: { async: true },
			},

			adapter: adapter(),
			prerender: {
				// /suspense isn't linked from any page, so the crawler won't find it on its own
				entries: ['*', '/suspense'],
			},
			preprocess: [
				mdsvex({
					extensions: ['.svx', '.md'],
					highlight: {
						async highlighter(code, lang = 'text') {
							// mdsvex passes `null` (not `undefined`) for fences without a language
							const html = await codeToHtml(code, { lang: lang ?? 'text', theme: 'github-dark' })
							return `{@html \`${escapeSvelte(html)}\` }`
						},
					},
					layout: join(import.meta.dirname, './src/lib/markdown-layout.svelte'),
					layoutPropForwarding: 'runes',
					rehypePlugins: [rehypeGithubAlerts],
					remarkPlugins: [remarkToc],
				}),
			],
			extensions: ['.svelte', '.svx', '.md'],
		}),
	],
})
