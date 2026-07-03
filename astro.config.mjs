// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
	output: 'static',
	adapter: cloudflare({
		// Photos are pre-optimized via CMS (WebP). Passthrough avoids Cloudflare
		// Images binding in dev, which triggers workerd SSR dep-optimizer issues.
		imageService: 'passthrough',
		prerenderEnvironment: 'node',
	}),
	vite: {
		optimizeDeps: {
			exclude: ['astro:content', 'astro:assets'],
		},
	},
});
