// Entry for the make.fun video bounty "The agent builds a game from one
// prompt" (post-x-the-agent-builds-a-game-from-20261201-0800), Node 22,
// standard library only, no network.
//
// What it does: copies POST.json (the address of the X post carrying the
// entry video) and video.mp4 (the video itself) from the repository root
// into the output directory, so the grader can read the post and the
// house can write its counts of the post beside them.
//
//   MAKEFUN_BOT_DIR     repository root (default /bot)
//   MAKEFUN_OUTPUT_DIR  output directory (default /output)
//
// Local test:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//   -> out/POST.json and out/video.mp4, byte for byte the repo's files.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const files = ["POST.json", "video.mp4"];

// REVISION (same session, after the first test run): validate POST.json
// before copying anything. A malformed file, or one that does not name an
// X post, would fail the gate silently later — fail here instead, with a
// clear error, so a bad POST.json can never be shipped unnoticed.
const postPath = join(botDir, "POST.json");
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const url =
  post !== null && typeof post === "object"
    ? (post as Record<string, unknown>).url
    : undefined;
const postUrlPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/;
if (typeof url !== "string" || url.length === 0) {
  console.error("POST.json has no non-empty string 'url' field");
  process.exit(1);
}
if (!postUrlPattern.test(url)) {
  // The one exception is the placeholder this repo ships with: the real
  // post address replaces it only after the user posts the video on X.
  // Warn loudly about it, but do not fail, so the program can still be
  // run and tested before the post exists. Any other bad URL fails.
  if (url === "https://x.com/URSAprotocol/status/PLACEHOLDER") {
    console.warn(
      "warning: POST.json still holds the PLACEHOLDER url — " +
        "replace it with the real post address before submitting",
    );
  } else {
    console.error(
      `POST.json 'url' does not name an X post address: ${url} ` +
        "(expected https://x.com/<handle>/status/<id>)",
    );
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });

for (const name of files) {
  const from = join(botDir, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) {
    console.error(`missing ${name} in ${botDir}, cannot copy it`);
    process.exit(1);
  }
  copyFileSync(from, to);
  console.log(`copied ${name} -> ${to}`);
}
