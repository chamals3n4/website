// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://chamalsena.me',
	redirects: { '/open-source': '/projects' },
	integrations: [mdx(), sitemap()],
	markdown: {
		syntaxHighlight: {
			type: 'shiki',
			excludeLangs: ['math'],
		},
		shikiConfig: {
			theme: 'github-dark',
			langAlias: {
				bash: 'shellscript',
				shell: 'shellscript',
				sh: 'shellscript',
				zsh: 'shellscript',
				yml: 'yaml',
			},
		},
	},
	fonts: [
		{
			// Downloaded at build time and served from our own domain.
			provider: fontProviders.google(),
			name: 'Geist',
			cssVariable: '--font-geist',
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Geist Mono',
			cssVariable: '--font-geist-mono',
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
