import { useEffect, useState } from 'react'
import styles from './ScorePanel.module.css'

const statuses = { fix: 'OK', technician: 'Check', replace: 'Stop' }
const duration = 900
const arc = 'M 24 170 A 136 136 0 0 1 296 170'

// Counts from 0 to the target, like a display booting
function useCountUp(target, animated) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!animated) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = reduced ? 1 : Math.min(Math.max((now - start) / duration, 0), 1)
      setValue(Math.round(target * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, animated])

  return animated ? value : target
}

// `animated={false}` shows the score at once, for a document that is printed
export default function ScorePanel({ score, verdict, errorCode, module, animated = true }) {
  const shown = useCountUp(score, animated)

  return (
    <div className={styles.panel}>
      <div className={styles.top}>
        <h2 className={styles.caption}>ציון כדאיות התיקון</h2>
        <span className={styles.status} dir="ltr">
          <span className={styles.dot} aria-hidden="true" />
          {statuses[verdict]}
        </span>
      </div>

      <div className={styles.gauge}>
        <svg viewBox="0 0 320 190" aria-hidden="true">
          <path className={styles.track} d={arc} />
          <path className={styles.active} d={arc} pathLength="100" strokeDasharray={`${shown} 100`} />
        </svg>
        <p className={styles.score} dir="ltr">
          <span aria-hidden="true">{shown}%</span>
          <span className="visually-hidden">{score}%</span>
        </p>
      </div>

      <dl className={styles.details} dir="ltr">
        <div>
          <dt className={styles.caption}>Code</dt>
          <dd>{errorCode ? `ERR ${errorCode}` : '—'}</dd>
        </div>
        <div>
          <dt className={styles.caption}>Module</dt>
          <dd>{module}</dd>
        </div>
      </dl>
    </div>
  )
}
