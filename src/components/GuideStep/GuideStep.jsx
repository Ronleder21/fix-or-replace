import StepDrawing from '../StepDrawing/StepDrawing.jsx'
import { findDrawing } from '../../data/stepDrawings.js'
import styles from './GuideStep.module.css'

// One numbered step, for use inside an <ol>.
// Without a `drawing`, one is chosen by the words of the step and the appliance type.
export default function GuideStep({ number, title, text, drawing, type }) {
  return (
    <li className={styles.step}>
      <div className={styles.row}>
        <span className={styles.number} aria-hidden="true">
          0{number}
        </span>
        <div className={styles.info}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
      <StepDrawing name={drawing ?? findDrawing({ title, text }, type)} label={`איור: ${title}`} />
    </li>
  )
}
