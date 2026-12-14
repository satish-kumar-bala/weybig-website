#!/usr/bin/env node
import { spawnSync } from 'child_process';
function run(label, cmd, args, {
  optional = false
} = {}) {
  const r = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });
  if (r.status === 0) return;
  if (optional) {
    console.warn(`[build] ${label} failed (continuing — it is not required).`);
    return;
  }
  console.error(`[build] ${label} failed — stopping.`);
  process.exit(r.status || 1);
}
run('vite build', 'npx', ['vite', 'build', '--outDir', 'dist']);
run('seo pass', 'node', ['tools/seo-build.js']);
