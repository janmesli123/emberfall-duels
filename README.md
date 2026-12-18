# emberfall-duels

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/janmesli123/emberfall-duels/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/janmesli123/emberfall-duels/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Emberfall Duels is a turn-based card battler against the Cinder Warden, who
has come to collect the last fire in the valley. Spend ember to summon
creatures and cast spells, hide behind Bulwarks, strike with Swift wings,
and bring the Warden from 30 life to none before your own flame gutters out.

Eighteen original cards — Ember Imps, Stoneback Pups, an Elder Phoenix, a
Magma Titan, Firestorms and Mending Rain — are drawn entirely with CSS
gradients and glyphs. There are no image files, fonts or libraries: the
whole game is one static page that plays offline in a desktop browser,
with WebAudio blips for sound.

How to play:

- Your ember grows by one each turn (to 10) and refills; cards cost ember.
- Click a glowing card in your hand to play it. Targeted spells then ask
  you to click a glowing creature or hero.
- Click a glowing creature, then a glowing foe, to attack. **Bulwark**
  creatures must be attacked first; **Swift** creatures attack the turn
  they arrive; the rest need a turn to wake.
- **Kindle**: once a turn, 2 ember deals 1 damage anywhere.
- The Warden plays her own deck, takes good trades, burns your biggest
  threats, and Kindles your stragglers. Empty decks bite harder each draw.
- Keyboard: `1`–`8` pick a hand card, `Space` ends the turn, `Esc`
  cancels targeting, `M` mutes.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. `main.ts` is the
make.fun hand-in program: it copies `game/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` there.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
