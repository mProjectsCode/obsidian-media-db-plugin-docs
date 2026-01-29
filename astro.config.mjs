// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.moritzjung.dev',
	base: '/obsidian-media-db-plugin-docs',
	integrations: [
		starlight({
			title: 'Media DB Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/mProjectsCode/obsidian-media-db-plugin' }],
			components: {
				TableOfContents: './src/components/TableOfContents.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Installation', link: '/guides/installation/' },
						{ label: 'Getting Started', link: '/guides/getting-started/' },
						{ label: 'Features', link: '/guides/features/' },
						{ label: 'Templates', link: '/guides/templates/' },
						{ label: 'Bulk Import', link: '/guides/bulk-import/' },
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 3,
			},
			customCss: [
				// Relative path to your custom CSS file
				'./src/styles/custom.css',
			],
			plugins: [
				starlightLinksValidator({
					errorOnRelativeLinks: false,
				}),
			],
		}),
	],
});
