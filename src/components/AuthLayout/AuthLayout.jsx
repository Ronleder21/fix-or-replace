import { NavLink } from 'react-router-dom'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import loginImage from '../../assets/images/login-page-1.jpg'
import styles from './AuthLayout.module.css'

const tabs = [
  { label: 'התחברות', to: '/login' },
  { label: 'הרשמה', to: '/register' },
]

// Form on one side and a photo on the other.
export default function AuthLayout({ children }) {
  return (
    <div className={styles.grid}>
      <section className={styles.panel}>
        <div className={styles.content}>
          <div className={styles.heading}>
            <SectionLabel number="02" line>
              כניסה
            </SectionLabel>
            <h1 className={styles.title}>כל האבחונים שלכם. במקום אחד.</h1>
          </div>
          <nav className={styles.tabs} aria-label="התחברות או הרשמה">
            {tabs.map((tab) => (
              <NavLink key={tab.to} to={tab.to} className={styles.tab}>
                {tab.label}
              </NavLink>
            ))}
          </nav>
          {children}
        </div>
      </section>

      <div className={styles.photo}>
        <img
          className={styles.image}
          src={loginImage}
          alt="טכנאי מחייך מתקן מכונת כביסה עם כפפות וחגורת כלים צהובות"
        />
        <p className={styles.tag}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.score} dir="ltr">
            82%
          </span>
          <span className={styles.caption}>ציון כדאיות לדוגמה</span>
        </p>
      </div>
    </div>
  )
}
