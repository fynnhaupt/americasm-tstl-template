import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const outDir = join(root, 'build');

// Always copied from the project root, any case / extension (like npm does, plus the changelog).
const ALWAYS_INCLUDED = /^(readme|license|licence|changelog)(\..*)?$/i;

// Never copied (npm's always-ignored VCS folders and junk files).
const IGNORED_NAMES = new Set([
  '.git',
  '.svn',
  '.hg',
  'CVS',
  '.DS_Store',
  '.lock-wscript',
  'config.gypi',
  'npm-debug.log',
  '.npmignore'
]);
const IGNORED_PATTERNS = [/^\._/, /\.orig$/, /^\..*\.swp$/, /^\.wafpickle-\d+$/];

function isIgnored(path: string): boolean {
  const name = basename(path);
  return IGNORED_NAMES.has(name) || IGNORED_PATTERNS.some((pattern) => pattern.test(name));
}

function copy(relativePath: string): void {
  const source = join(root, relativePath);
  if (!existsSync(source)) {
    throw new Error(`Missing "${relativePath}". Did the compile step run?`);
  }
  cpSync(source, join(outDir, relativePath), {
    recursive: true,
    filter: (path) => !isIgnored(path)
  });
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

copy('dist');
copy('resource.toml');

// Optional: only resources with streamed assets have this folder.
if (existsSync(join(root, 'stream'))) {
  copy('stream');
}

for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (entry.isFile() && ALWAYS_INCLUDED.test(entry.name)) {
    copy(entry.name);
  }
}

console.log(`Resource built to ${outDir}`);
