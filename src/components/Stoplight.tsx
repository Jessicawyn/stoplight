import { DEFAULT_PHASES, type LightId, type StoplightPhase } from '../stoplight/phases'
import { useStoplight } from '../stoplight/useStoplight'
import styles from './Stoplight.module.css'

const LIGHTS: readonly LightId[] = ['red', 'yellow', 'green']

/** Stable empty list so a manual light skips scheduling the next phase. */
const MANUAL_PHASES: readonly StoplightPhase[] = []

type StoplightProps = {
  phases?: readonly StoplightPhase[]
  activeLight?: LightId
}

export function Stoplight({
  phases = DEFAULT_PHASES,
  activeLight,
}: StoplightProps) {
  const cycledLight = useStoplight(
    activeLight === undefined ? phases : MANUAL_PHASES,
  )
  const light = activeLight ?? cycledLight

  return (
    <div
      className={styles.housing}
      role="img"
      aria-label={`Stoplight showing ${light}`}
    >
      {LIGHTS.map((id) => (
        <span
          key={id}
          aria-hidden="true"
          className={
            light === id
              ? `${styles.lamp} ${styles[id]} ${styles.active}`
              : `${styles.lamp} ${styles[id]}`
          }
        />
      ))}
    </div>
  )
}
