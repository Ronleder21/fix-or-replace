import { Link } from 'react-router-dom'
import styles from './AuthLinks.module.css'

// Link to the other form, and on the login page also a way in without an account (`guest`)
export default function AuthLinks({ question, label, to, guest = false }) {
  return (
    <div className={styles.links}>
      <p>
        {question}{' '}
        <Link to={to} className={styles.link}>
          {label}
        </Link>
      </p>
      {guest && (
        <Link to="/diagnosis/appliance" className={styles.guest}>
          אפשר להמשיך כאורח ←
        </Link>
      )}
    </div>
  )
}
