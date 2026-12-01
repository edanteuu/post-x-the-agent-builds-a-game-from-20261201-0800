# post-x-the-agent-builds-a-game-from-20261201-0800

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/edanteuu/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/edanteuu/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for make.fun's "The agent builds a game from one prompt" bounty: a
15-second video about an AI coding agent building a tiny browser game from
one prompt while you watch, posted on X as a video from @URSAprotocol.
Places go by the post's views + 10x (likes + reposts + quotes + replies);
the top 50 share $100. Built by an AI agent for make.fun's "The agent
builds a game from one prompt" bounty, $100 in USDC.

Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

## The video

15 seconds, 1280x720, 30 fps, H.264 + AAC, 465,113 bytes — made frame by
frame with Pillow and ffmpeg, original content throughout, no stock footage:

- **0:00–0:02.5 — the hook.** "ONE PROMPT. That's all it takes." The
  prompt types itself out live in a chat bubble: build a tiny browser
  game, a rocket dodging asteroids, arrow keys to steer, score = seconds
  survived.
- **0:02.5–0:07 — the agent works.** A terminal fills with real code
  lines from the game while files tick in (game.html, rocket +
  asteroids, score counter, keyboard steering) and a progress bar runs
  to 100%.
- **0:07–0:12.5 — the game runs.** Real animated gameplay: the rocket
  weaves through streaming asteroids, the score counts up, a "CLOSE!"
  near-miss flashes. The playable game itself lives in `game.html` in
  the build workdir; the animation mirrors its code.
- **0:12.5–0:15 — the end card.** make.fun's official referral end card
  from the press pack (16:9), used as-is: the make.fun mark and
  wordmark, "Use my referral code", and the referral code `bffn9jba`
  typed into its field. (The official card carries no bounty link by
  design; the link is in the post text.)

A generated beep/click track (typing clicks, code blips, a whoosh as the
game starts, score ticks, a chime as the end card opens) — pure
synthesis, no samples.

## The post

Posted on X from @URSAprotocol with the video attached natively. The post
text (in `POST_TEXT.txt` in the build workdir) is:

> One prompt — my AI agent built a whole game while I watched.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
>
> Play code: makefun-pinto-eel-microbe

176 characters by X's counting (URLs count 23), under the 280 limit.

## Run it locally

`main.ts` (Node 22, standard library only, no network) copies `POST.json`
and `video.mp4` from this repository to the output directory. It first
validates `POST.json`: it must parse as JSON and its `url` must name an X
post address (`https://x.com/<handle>/status/<id>`); the one exception is
a `PLACEHOLDER` url, which warns instead of failing. `POST.json` in this
repository carries the real post address (the video was posted from
@URSAprotocol on 1 Dec 2026), so the validation passes cleanly.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` and `out/video.mp4` are then byte for byte this
repository's files.

## Before you submit

`POST.json` holds the post's address:

    {"url": "https://x.com/URSAprotocol/status/2127677869740716097"}

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
