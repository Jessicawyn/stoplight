export type LightId = 'red' | 'yellow' | 'green'

export type StoplightPhase = {
  light: LightId
  durationMs: number
}

export const DEFAULT_PHASES: readonly StoplightPhase[] = [
  { light: 'green', durationMs: 5000 },
  { light: 'yellow', durationMs: 1000 },
  { light: 'red', durationMs: 2000 },
]
