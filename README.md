# Math Games 🎓

A small collection of math games for a soon-to-be first grader, built with
React + TypeScript + Vite.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Games

### 🚗 Car Parking Counter

A counting game from **0 to 100**:

- A **big counter** shows the current number.
- **+ / −** buttons below it park or un-park one car at a time (clamped to 0–100).
- A **10×10 parking lot** (100 slots) fills up in reading order as the number
  grows, and empties as it shrinks — so the number always equals the count of
  parked cars.
- Each slot is randomly assigned one of six vehicles: passenger car 🚗,
  sport car 🏎️, lorry truck 🚚, fire truck 🚒, police car 🚓, ambulance 🚑.
- **🔀 New cars** re-shuffles the vehicle types.

## Adding a new game

1. Create a component under `src/games/<YourGame>/`.
2. Add an entry to the `games` array in `src/games/registry.ts`.

The home page and routing pick it up automatically.
