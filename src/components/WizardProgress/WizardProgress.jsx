import { Link } from 'react-router-dom'
import styles from './WizardProgress.module.css'

// Steps that were already done link back to their page
export default function WizardProgress({ steps, current }) {
  return (
    <nav className={styles.progress} aria-label="שלבי האבחון">
      <div className="container">
        <ol className={styles.steps}>
          {steps.map((step, index) => {
            const label = (
              <>
                <span className={styles.number}>0{index + 1}</span>
                <span className={styles.title}>{step.title}</span>
              </>
            )
            return (
              <li
                key={step.path}
                className={`${styles.step} ${index === current ? styles.current : ''}`}
                aria-current={index === current ? 'step' : undefined}
              >
                {index < current ? (
                  <Link to={step.path} className={styles.label}>
                    {label}
                  </Link>
                ) : (
                  <span className={styles.label}>{label}</span>
                )}
                {index === current && <span className={styles.dot} aria-hidden="true" />}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
