# Stoplight

A React and TypeScript stoplight. One lamp is lit at a time, and the page shows only that light, centered.

## Cycle

The default sequence repeats:

| Light | Duration |
| --- | --- |
| Green | 5 seconds |
| Yellow | 1 second |
| Red | 2 seconds |

Red is on top, yellow in the middle, and green on the bottom. The cycle order is separate from that stack.

## Run

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — typecheck and build for production
- `npm run preview` — serve the production build
- `npm run lint` — run Oxlint

## Layout

- `src/components/Stoplight.tsx` renders the housing and lamps.
- `src/stoplight/phases.ts` defines the light ids and `DEFAULT_PHASES`.
- `src/stoplight/useStoplight.ts` advances the cycle and clears its timeout on cleanup.
- `src/App.tsx` centers the stoplight on the page.

## Customize

`Stoplight` accepts two optional props.

`phases` replaces the default cycle. Pass a stable array (a module constant or a memoized value). A new array on each render restarts the timer and the light will not advance.

```tsx
const phases = [
  { light: 'red', durationMs: 4000 },
  { light: 'green', durationMs: 4000 },
] as const

<Stoplight phases={phases} />
```

`activeLight` holds one lamp on and turns the timer off.

```tsx
<Stoplight activeLight="red" />
```
