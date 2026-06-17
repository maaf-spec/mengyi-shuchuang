import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const out = fs.openSync(path.join(root, 'vite.out.log'), 'a');
const err = fs.openSync(path.join(root, 'vite.err.log'), 'a');

const child = spawn(process.execPath, [viteBin, '--host', '127.0.0.1'], {
  cwd: root,
  detached: true,
  stdio: ['ignore', out, err],
  windowsHide: true
});

child.unref();
console.log(child.pid);
