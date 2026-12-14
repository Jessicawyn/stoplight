import { useEffect, useState } from 'react'
import { DEFAULT_PHASES, type LightId, type StoplightPhase } from './phases'

export function useStoplight(
  phases: readonly StoplightPhase[] = DEFAULT_PHASES,
): LightId {
  const [index, setIndex] = useState(0)
  const phase = phases[index]

  useEffect(() => {
    if (phases.length === 0) return

    const current = phases[index] ?? phases[0]
    const timeoutId = window.setTimeout(() => {
      setIndex((currentIndex) => (currentIndex + 1) % phases.length)
    }, current.durationMs)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [index, phases])

  return phase?.light ?? phases[0]?.light ?? 'red'
}
