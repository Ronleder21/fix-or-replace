import { Link } from 'react-router-dom'
import { navLinks } from '../navLinks.js'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.start}>
          <Link to="/" className={styles.logo} dir="ltr">
            Fix or Replace
          </Link>
          <nav className={styles.links} aria-label="ניווט תחתון">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <Link to="/admin">ניהול</Link>
          </nav>
        </div>
        <span className={styles.copyright} dir="ltr">
          © 2026 FIX OR REPLACE
        </span>
      </div>
    </footer>
  )
}
