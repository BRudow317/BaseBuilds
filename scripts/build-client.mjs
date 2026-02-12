import { build, context } from 'esbuild';
import { swcPlugin } from 'esbuild-plugin-swc';

const isProd = process.argv.includes('--prod');
const isWatch = process.argv.includes('--watch');

const config = {
	entryPoints: ['src/client/index.tsx'],
	bundle: true,
	outfile: 'public/js/app.js',
	platform: 'browser',
	format: 'iife',
	target: 'es2020',
	minify: isProd,
    tsconfig: 'tsconfig.client.json',
	sourcemap: isProd ? true : 'inline',
	define: {
		'process.env.NODE_ENV': JSON.stringify(isProd ? 'production' : 'development')
	},
	plugins: [
		swcPlugin({
			jsc: {
				parser: {
					syntax: 'typescript',
					tsx: true
				},
				transform: {
					react: {
						runtime: 'automatic'
					}
				}
			}
		})
	]
};

if (isWatch) {
	const ctx = await context(config);
	await ctx.watch();
	console.log('Client build watching...');
} else {
	await build(config);
}
