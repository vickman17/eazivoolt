/* Runs the Vite dev server and the admin/blog API backend together, so
   `npm run dev` gives you a working site + /admin without a second terminal.

   The Vite dev server proxies /api to the backend (see vite.config.js);
   without it those requests fail with ECONNREFUSED. */

import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const children = [];
let shuttingDown = false;

function run(name, command, args, { fatal }) {
  const child = spawn(command, args, { stdio: 'inherit', shell: isWindows });
  child.on('exit', (code) => {
    if (shuttingDown) return;
    if (fatal) {
      console.log(`\n[dev] "${name}" stopped (code ${code}). Shutting down…`);
      shutdown();
    } else {
      console.log(`\n[dev] "${name}" stopped (code ${code}). The web server keeps running.`);
    }
  });
  children.push(child);
}

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  children.forEach((child) => {
    if (!child.killed) child.kill();
  });
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// The API is non-fatal: if it fails to start (e.g. port 4000 already in use by
// another instance) the Vite dev server still runs and can proxy to that one.
run('api', 'node', ['server/index.mjs'], { fatal: false });
run('vite', 'vite', [], { fatal: true });
