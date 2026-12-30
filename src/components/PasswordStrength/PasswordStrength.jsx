import { getPasswordStrength } from '../../data/auth.js'
import styles from './PasswordStrength.module.css'

const names = ['', 'חלשה מדי', 'בסדר', 'טובה', 'חזקה']

// Four segments that fill up while a new password is typed
export default function PasswordStrength({ password }) {
  const strength = getPasswordStrength(password)

  return (
    <div className={styles.strength}>
      <div className={styles.bar} aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span key={step} className={`${styles.segment} ${step <= strength ? styles.filled : ''}`} />
        ))}
      </div>
      <p className={styles.text}>
        <span>לפחות 8 תווים, כולל ספרה</span>
        {strength > 0 && <span>הסיסמה {names[strength]}</span>}
      </p>
    </div>
  )
}
