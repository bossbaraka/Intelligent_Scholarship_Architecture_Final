import esbuild from 'esbuild';

const watch = process.argv.includes('--watch');

const ctx = await esbuild.context({
  entryPoints: ['src/main.ts'],
  bundle: true,
  outfile: 'plugin/code.js',
  format: 'iife',
  target: 'es2019',
  legalComments: 'none',
  logLevel: 'info',
  loader: { '.svg': 'text' },
});

if (watch) {
  await ctx.watch();
  console.log('watching…');
} else {
  await ctx.rebuild();
  await ctx.dispose();
}
