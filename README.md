# Pocket Hoops

A miniature basketball toy in a glass sphere, for iPhone. Tilt to roll the ball, flick your wrist up to shoot.
Three.js, TypeScript and Vite. No backend, no accounts, no downloaded assets: textures and sound are generated in code.

## Play it on an iPhone

Safari only gives a page the motion sensors over **https**, so opening a local `http://` address on the phone plays in touch mode.

1. Host it. For GitHub Pages: run `npm run pages`, commit `docs`, and set Settings, Pages to deploy this branch from `/docs`. Any static https host also works (`npm run build`, output `dist`; `netlify.toml` is included).
2. Open the address in Safari, tap **Play**, then **Use motion** and allow access.
3. For full screen and offline play: Share, then **Add to Home Screen**.

Turn on portrait lock. Web Audio follows the ring/silent switch, so turn silent mode off to hear the game.

## Develop

```
npm install
npm run dev       # http://localhost:5173
npm test          # physics, shooting, motion, rules
npm run build     # type-check, bundle, write the offline service worker
```

On a computer: drag or use the arrow keys to lean, swipe up or hold and release Space to shoot.
`?debug` exposes `window.hoops`; `?dpr=1` fixes the render scale and turns off adaptive resolution.

## How it works

| Where | What |
| --- | --- |
| `src/physics` | One rigid ball at a fixed 240 Hz: impulse contacts with friction and spin against the shell, a torus rim and the board, plus a two-way coupled cord net |
| `src/input` | `interpreter.ts` turns sensor samples into gravity, inertial force, flicks and shakes; `touch.ts` is the openly separate fallback |
| `src/game` | Launch aiming, shot detection, mode rules, achievements and saves |
| `src/render` | Studio lighting, baked ball skins, and a glass shell traced in the final pass (two refractions, Fresnel, critical angle) |
| `src/audio` | Synthesised impacts, net, rolling and ambience |

A flick sets the ball's launch velocity with some help towards the hoop (Settings, Aim help). After that nothing steers it.
Geometry lives in `src/physics/dimensions.ts` and is shared by the physics and the renderer. Retune it with `npm test`, since the hoop's position decides whether a shot can clear the rim.
