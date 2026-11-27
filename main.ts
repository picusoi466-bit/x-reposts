// make.fun X reposts entry (makefun-x-reposts-02): the entry is the posts
// themselves. The user posts on X from one public account, each post quoting
// or replying directly to a different one of make.fun's newest posts on
// x.com/makefunai, with make.fun (or @makefunai) and his play code in its
// own words. POSTS.json at this repository's root names those posts, up to
// 15, and this program (Node 22, standard library only) copies POSTS.json
// to /output/POSTS.json, where the gate reads it. That is all it has to do:
// the house reads each post's reposts, quotes and likes from X itself, and
// nothing this program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
