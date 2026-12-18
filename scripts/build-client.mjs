/**
 * Build the browser artifact: client.js
 *
 * The DSH browser module loader expects a script that calls
 * window.__ModuleLoader__.load({ id, factory(require) {...} }). The factory is
 * a CommonJS function body; React and react/jsx-runtime come from the loader's
 * shared module table (never bundle a second React copy).
 */
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const entry = path.join(root, 'client', 'src', 'index.jsx');
const outFile = path.join(root, 'client.js');

const result = await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome110'],
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
  loader: { '.css': 'text' },
  define: { 'process.env.NODE_ENV': '"production"' },
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'warning',
});

const code = result.outputFiles[0].text;
const wrapped = [
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(pkg.name)},`,
  '  factory: (require) => {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  code,
  '    return module.exports;',
  '  }',
  '});',
  '',
].join('\n');

fs.writeFileSync(outFile, wrapped, 'utf8');
console.log(`client.js written: ${(Buffer.byteLength(wrapped, 'utf8') / 1024).toFixed(1)} KiB`);
