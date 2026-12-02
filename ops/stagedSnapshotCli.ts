import { execFileSync } from 'node:child_process';
import { needsCheck, snapshotFor, SNAPSHOT_PATH, VERSION_PATH, versionOf } from './stagedSnapshot.ts';

/// `pnpm snapshot:staged [--stage]`
///
/// Runs before every commit (.githooks/pre-commit). When the commit touches the
/// canon, it builds the public snapshot from the staged canon and refuses the
/// commit if the staged snapshot is not that. With --stage it puts the right
/// snapshot in the index and leaves the working copy alone, so work another
/// session has not committed yet stays where it is.

function git(args: string[], input?: string): string {
  return execFileSync('git', args, { encoding: 'utf8', input, maxBuffer: 64 * 1024 * 1024 });
}

function staged(path: string): string {
  try {
    return git(['show', `:${path}`]);
  } catch {
    return '';
  }
}

const lf = (s: string) => s.replace(/\r\n/g, '\n');

const changed = git(['diff', '--cached', '--name-only']).split('\n').filter(Boolean);
if (!needsCheck(changed) && !process.argv.includes('--stage')) process.exit(0);

const canon = new Map<string, string>();
for (const line of git(['ls-files', '--stage', '--', 'canon/']).split('\n').filter(Boolean)) {
  const [meta, path] = line.split('\t');
  const sha = meta!.split(' ')[1]!;
  canon.set(path!.slice('canon/'.length), lf(git(['cat-file', 'blob', sha])));
}

const want = snapshotFor(canon, versionOf(staged(VERSION_PATH)));
if (lf(staged(SNAPSHOT_PATH)) === want) process.exit(0);

if (process.argv.includes('--stage')) {
  const sha = git(['hash-object', '-w', '--stdin'], want).trim();
  git(['update-index', '--cacheinfo', `100644,${sha},${SNAPSHOT_PATH}`]);
  console.log(`staged ${SNAPSHOT_PATH} built from the staged canon; the working copy is unchanged`);
  process.exit(0);
}

console.error(
  [
    `The staged ${SNAPSHOT_PATH} does not match the staged canon, so CI would fail this push.`,
    'Put the right one in this commit with:',
    '  pnpm snapshot:staged --stage',
    'It builds the snapshot from the staged canon only, so canon pages not in this commit stay out.',
  ].join('\n'),
);
process.exit(1);
