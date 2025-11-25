import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { viteCfg } from './src/config.js';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@': resolve(__dirname, 'src'),
		},
	},
	server: {
		host: viteCfg.devHost,
		open: viteCfg.devOpen,
		port: viteCfg.devPort,
	},
	build: {
		lib: {
			entry: resolve(__dirname, 'src/index.js'),
			name: viteCfg.libName,
			fileName: viteCfg.libFileName,
			formats: viteCfg.libFormats,
		},
		rollupOptions: {
			external: ['vue'],
			output: { globals: { vue: 'Vue' } },
		},
		minify: viteCfg.buildMinify,
	},
});
