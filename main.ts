// Entry point for the make.fun bounty: publish POST.json for the gate to read.
//
// The program does exactly one thing — it takes the POST.json that lives at the
// repository root (the bot directory inside the grading container) and places a
// copy of it in the output directory, where the gate picks it up. It never edits
// the post itself; the post is judged on X, not from anything written here.
//
// Run it locally with the two directories overridden, for example:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader the defaults apply: /bot -> /output.

import { promises as fs } from 'node:fs';
import { resolve } from 'node:path';

type Dirs = {
  sourceDir: string;
  targetDir: string;
};

function readDirs(): Dirs {
  const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  return { sourceDir, targetDir };
}

async function publishPostFile(dirs: Dirs): Promise<void> {
  const source = resolve(dirs.sourceDir, 'POST.json');
  const target = resolve(dirs.targetDir, 'POST.json');
  await fs.mkdir(dirs.targetDir, { recursive: true });
  await fs.copyFile(source, target);
}

async function main(): Promise<number> {
  const dirs = readDirs();
  try {
    await publishPostFile(dirs);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`Failed to copy POST.json from ${dirs.sourceDir} to ${dirs.targetDir}: ${reason}`);
    return 1;
  }
  return 0;
}

process.exitCode = await main();
