import { scenes } from './scenes.jsx'
import styles from './StepDrawing.module.css'

// Line drawing of one repair step. `name` is a key in scenes.jsx.
export default function StepDrawing({ name, label }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 480 240" role="img" aria-label={label}>
      {scenes[name]}
    </svg>
  )
}
