# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Math games for a soon-to-be first grader. Client-only React 19 + TypeScript + Vite app; no backend and no persistence (game state resets on reload).

## Commands

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run typecheck  # tsc -b
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
npm run lint       # see caveat below
```

- There is no test framework. Verify changes with `npm run typecheck` and by playing the game in the browser.
- `npm run lint` passing says nothing about the app code: `eslint.config.js` only matches `**/*.{js,jsx}`, so every `.ts`/`.tsx` file is ignored (no TypeScript parser is installed).

## Architecture

`src/games/registry.ts` is the single source of truth. `App.tsx` generates a `/games/<id>` route for each entry in its `games` array, and `HomePage.tsx` renders a card for each in array order. Unknown URLs redirect to `/`.

To add a game, create `src/games/<YourGame>/<YourGame>Game.tsx` with a default-exported, prop-less component, then add an entry to `games`. No routing or home page changes are needed.

Each game is a self-contained folder that owns its state, CSS and helpers. There is no shared component library or layout: each game renders its own `<main>` and header, including the `<Link to="/">` back to the game list.

Two rendering approaches are in use:

- **React state + DOM/SVG** (`CarParking`, `Scales`): everything on screen derives from `useState` values during render.
- **Canvas loop** (`SonicSteeplechase`): a `requestAnimationFrame` loop started once on mount reads game state from the `state` ref, not React state. `number`, `busy` and `status` are React copies that drive the surrounding UI, so any change to game progress must update both the ref and the React state (see `restart`). The loop itself completes a jump or fall when its duration elapses. The jump duration (720 ms) is hardcoded in both `draw` and the loop, so change them together.

## Conventions

- CSS is global, not CSS Modules. Class names are BEM-style under a per-game block prefix (`parking__`, `scales__`, `steeple__`) to avoid collisions. Shared color and shadow variables are in `src/index.css`; home page styles are in `src/App.css`.
- Local imports include the file extension (`./cars.ts`, `./NumberCounter.tsx`).
- `tsconfig.app.json` enables `verbatimModuleSyntax` (use `import type` or inline `type` for types) and `erasableSyntaxOnly` (no enums, namespaces or constructor parameter properties).
- Interactive controls and visuals carry `aria-label`s, and changing status text uses `aria-live`.
