# star-chasing-cat

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/oliveriolikescoding/star-chasing-cat/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/oliveriolikescoding/star-chasing-cat/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**雨夜追星猫 · Star-Chasing Cat** — a tiny HTML5 pixel game built from exactly one prompt:

> "A cat chases falling stars across rainy rooftops at night, pixel art."

Made for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

## How to play

Open `game.html` in any browser (double-click works, no server needed), or serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/game.html
```

- **← → / A D** or **drag** — move the cat along the rooftop
- Catch falling stars: **+10** each. Golden comet: **+50**
- Miss 3 stars and the night is over
- **R** restart · **M** mute · **Space** start

Score and best score are shown at the top; best is saved in your browser.

## Files

| File | What it is |
| --- | --- |
| `game.html` | The whole game, one self-contained file (no external requests, no assets) |
| `video/final.mp4` | 38 s vertical clip (720×1280, H.264+AAC) — the video posted to X |
| `screenshots/` | Title, gameplay and game-over captures |
| `POST.json` | The X post URL of the entry (filled in after posting) |
| `post-copy.md` | The post text, Chinese + English versions |

## The video

38 seconds, 9:16: title card with the one prompt, 30 seconds of real gameplay (an auto-played run, score 240), end card. Chiptune loop synthesized locally, no audio files. Built and recorded with Playwright + ffmpeg, verified frame by frame.

## License

MIT — see [LICENSE](LICENSE).
