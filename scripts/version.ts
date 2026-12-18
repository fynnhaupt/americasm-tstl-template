import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Changesets only bumps package.json, so this copies its version into resource.toml.
const root = resolve(import.meta.dirname, '..');

const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  version: string;
};

const manifestPath = join(root, 'resource.toml');
const manifest = readFileSync(manifestPath, 'utf8');

// The version key of the [resource] table, which comes before the next table header.
const versionLine = /^(\[resource\][^[]*?^version\s*=\s*)"[^"]*"/m;
if (!versionLine.test(manifest)) {
  throw new Error('No version in the [resource] table of "resource.toml".');
}

writeFileSync(manifestPath, manifest.replace(versionLine, `$1"${version}"`));

console.log(`Set resource.toml to version ${version}`);
