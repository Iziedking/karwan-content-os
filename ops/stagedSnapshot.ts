import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { loadCanon } from '../packages/canon-schema/src/index.ts';
import { buildPublicSnapshot, serialisePublicSnapshot } from '../packages/generator/src/index.ts';

/// The public snapshot a commit must carry, worked out from what is staged.
///
/// CI fails any push whose committed snapshot does not match its committed
/// canon. Three canon commits on 2 Dec 2026 went in without it. `pnpm generate`
/// alone does not settle it either: it reads the working copy, so a canon page
/// another session has not committed yet ends up in the snapshot and the commit
/// fails the other way. So this reads the canon from the index, the same files
/// the commit will hold.

export const SNAPSHOT_PATH = 'packages/public-kit/canon.public.json';
export const VERSION_PATH = 'packages/canon-schema/package.json';

/// A commit needs the check when it changes anything the snapshot is built
/// from: a canon page, the version it is stamped with, or the snapshot itself.
export function needsCheck(stagedPaths: string[]): boolean {
  return stagedPaths.some((p) => p.startsWith('canon/') || p === VERSION_PATH || p === SNAPSHOT_PATH);
}

/// The snapshot for a set of canon files, keyed by their path under canon/.
export function snapshotFor(canon: Map<string, string>, version: string): string {
  const root = mkdtempSync(join(tmpdir(), 'karwan-canon-'));
  try {
    for (const [path, content] of canon) {
      const target = join(root, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content, 'utf8');
    }
    const { files, issues } = loadCanon(root);
    if (issues.length > 0) {
      throw new Error(`the staged canon does not parse: ${issues[0]!.path}: ${issues[0]!.message}`);
    }
    return serialisePublicSnapshot(buildPublicSnapshot(files, { canonVersion: version }));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

export function versionOf(packageJson: string): string {
  return (JSON.parse(packageJson) as { version?: string }).version ?? '0.0.0';
}
