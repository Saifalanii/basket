# Pocket Hoops

A pocket basketball court behind an iPhone's screen: the edges of the phone are the walls. Tilt to roll the ball, flick at the hoop to shoot.
Three.js, TypeScript and Vite. No accounts; the leaderboard is kept at Firebase (`src/online`, and `firestore.rules` for what may be written). Textures are drawn in code; the sounds ([credits](public/sounds/CREDITS.md)) and the film of fire ([credits](public/fire/CREDITS.md)) are CC0 files. The rims and coins of the leaderboard are rendered for this game ([credits](public/emblems/CREDITS.md)), and the bear on the menu is from Material Design Icons (Apache 2.0).

## Play it on an iPhone

Safari only gives a page the motion sensors over **https**, and the game is played only by tilting and flicking, so a local `http://` address will not work on the phone.

1. Host it. For GitHub Pages: run `npm run pages`, commit `docs`, and set Settings, Pages to deploy this branch from `/docs`. Any static https host also works (`npm run build`, output `dist`; `netlify.toml` is included).
2. Open the address in Safari, tap **Play**, then **Turn on motion** and allow access.
3. For full screen and offline play: Share, then **Add to Home Screen**.

Portrait lock is optional: the game stays put when the phone turns. Web Audio follows the ring/silent switch, so turn silent mode off to hear the game.

## Develop

```
npm install
npm run dev       # http://localhost:5173
npm test          # physics, shooting, motion, rules
npm run build     # type-check, bundle, write the offline service worker
```

A computer has no motion sensors, so there the game only shows itself off. With `?debug`, `hoops.shoot(strength, side, hoops.world.field)` takes a shot during a round.
`?debug` exposes `window.hoops`; `?dpr=1` fixes the render scale and turns off adaptive resolution.

## How it works

| Where | What |
| --- | --- |
| `src/physics` | One rigid ball at a fixed 240 Hz: impulse contacts with friction and spin against the room, a torus rim and the board, plus a two-way coupled cord net |
| `src/input` | `interpreter.ts` turns sensor samples into gravity, inertial force, flicks and shakes; `learner.ts` learns the player's usual flick |
| `src/game` | Launch aiming, shot detection, mode rules, achievements, unlocks and saves |
| `src/render` | The glass case, half court, colour themes, hoop, ball skins and confetti, seen through a camera built so the front of the case always matches the screen |
| `src/audio` | Plays the clips in `public/sounds`; the force of a hit sets loudness and brightness |

A flick sets the ball's launch velocity with some help towards the hoop (Settings, Aim help). A ball under the hoop is brought out first. Only a quick snap of the wrist away from you is a flick: raising, sliding or tilting the phone just moves the ball. Shaking throws the ball about; it never counts as a shot or a miss. After that nothing steers it.
The ring on the floor shows what the ball is above, and the rim turns yellow while the ball is lined up over the hoop.
Geometry lives in `src/physics/dimensions.ts` and is shared by the physics and the renderer. Retune it with `npm test`, since the hoop's position decides whether a shot can clear the rim.
