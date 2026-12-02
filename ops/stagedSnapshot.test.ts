import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { CANON_ROOT, REPO_ROOT } from '../packages/canon-schema/src/index.ts';
import { canonVersion } from '../packages/generator/src/index.ts';
import { needsCheck, snapshotFor, SNAPSHOT_PATH, versionOf } from './stagedSnapshot.ts';

function canonFiles(): Map<string, string> {
  const out = new Map<string, string>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else out.set(relative(CANON_ROOT, path).split(sep).join('/'), readFileSync(path, 'utf8').replace(/\r\n/g, '\n'));
    }
  };
  walk(CANON_ROOT);
  return out;
}

test('a commit that touches the canon, its version or the snapshot is checked; others are not', () => {
  assert.equal(needsCheck(['canon/public/product/x.md']), true);
  assert.equal(needsCheck(['packages/canon-schema/package.json']), true);
  assert.equal(needsCheck([SNAPSHOT_PATH]), true);
  assert.equal(needsCheck(['ops/buildStatus.ts', 'README.md']), false);
  assert.equal(needsCheck([]), false);
});

test('built from the canon on disk, it is the snapshot pnpm generate writes', () => {
  const committed = readFileSync(join(REPO_ROOT, SNAPSHOT_PATH), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(snapshotFor(canonFiles(), canonVersion()), committed);
});

test('a public page left out of the commit is left out of the snapshot', () => {
  const all = canonFiles();
  const page = [...all.keys()].find((p) => p.startsWith('public/'))!;
  const without = new Map(all);
  without.delete(page);
  assert.notEqual(snapshotFor(without, canonVersion()), snapshotFor(all, canonVersion()));
});

test('a canon that does not parse is refused rather than half built', () => {
  const broken = new Map(canonFiles());
  broken.set('public/product/broken.md', '---\nnot: [closed\n---\nbody');
  assert.throws(() => snapshotFor(broken, '1.0.0'), /does not parse/);
});

test('the version comes from the staged package file', () => {
  assert.equal(versionOf('{"version":"2.3.4"}'), '2.3.4');
  assert.equal(versionOf('{}'), '0.0.0');
});
