import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

declare const process: {
	argv: string[];
	env: Record<string, string | undefined>;
};

const configuredBasePath = process.env.BASE_PATH;
const basePath: '' | `/${string}` = configuredBasePath?.startsWith('/')
		? (configuredBasePath as `/${string}`)
		: '';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({ fallback: 'index.html' }),
			paths: {
				base: basePath
			},
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			}
		})
	]
});
