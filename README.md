# u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Nghyuu/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Nghyuu/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Letter Snake — a snake game where your tail spells the word. Steer the snake around a 12×12 letter grid and eat the letters of the target word **in order** — every letter you eat shows up on your tail.

## How to play

- **Steer** with Arrow keys / WASD, or tap the on-screen arrow pad.
- **Gold tile** = the next letter you need. Eat it to grow and score.
- **Wrong letter** = lose a life (3 hearts). Walls and your own tail are deadly too — a crash costs a life and the snake respawns in the centre.
- **Spell 5 words** before the 120-second timer runs out. Each finished word pays a bonus and the snake gets faster.
- **P** pauses, **R** restarts, **Enter** starts.

Letter values: common letters 5 points, rare letters (J, Q, X, Z) 25 points, everything else 10. Correct letters in a row build a combo.

## Run it

```sh
python3 -m http.server 8080 --directory game
```

Then open http://localhost:8080 — or open `game/index.html` directly, no build step, no network.

Screenshot presets for testing: `index.html?shot=start`, `index.html?shot=play`, `index.html?shot=end`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=sgg7ehtv&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
