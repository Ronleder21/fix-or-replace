import Icon from '../Icon/Icon.jsx'
import styles from './SafetyStrip.module.css'

export default function SafetyStrip({ children }) {
  return (
    <div className={styles.strip}>
      <div className={`container ${styles.content}`}>
        <p className={styles.text}>
          <Icon name="warning" />
          {children}
        </p>
        <span className={styles.label} dir="ltr">
          Safety first
        </span>
      </div>
    </div>
  )
}
