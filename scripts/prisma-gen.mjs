import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const isWin = process.platform === 'win32';
const prismaBin = path.resolve(
  'node_modules',
  '.bin',
  isWin ? 'prisma.cmd' : 'prisma'
);

const result = spawnSync(
  fs.existsSync(prismaBin) ? `"${prismaBin}"` : 'npx prisma',
  ['generate'],
  {
    encoding: 'utf8',
    shell: true,
    stdio: 'pipe',
  }
);

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);

if (result.status === 0) {
  process.exit(0);
}

const combined = `${result.stdout || ''}\n${result.stderr || ''}`;
const clientDir = path.resolve('node_modules', '.prisma', 'client');
const clientIndex = path.join(clientDir, 'index.js');
const winEngine = path.join(clientDir, 'query_engine-windows.dll.node');

const isWindowsDllLock =
  isWin &&
  combined.includes('EPERM') &&
  combined.includes('query_engine-windows.dll.node') &&
  fs.existsSync(clientIndex) &&
  fs.existsSync(winEngine);

if (isWindowsDllLock) {
  // Clean up leftover .tmp* files from the locked rename attempt
  try {
    for (const file of fs.readdirSync(clientDir)) {
      if (file.startsWith('query_engine-windows.dll.node.tmp')) {
        fs.rmSync(path.join(clientDir, file), { force: true });
      }
    }
  } catch {
    // Ignore cleanup errors
  }

  console.warn(
    '\n[prisma-gen] Existing Prisma Client detected (Windows engine DLL is locked by running dev server). Proceeding to next build...\n'
  );
  process.exit(0);
}

process.exit(result.status ?? 1);
