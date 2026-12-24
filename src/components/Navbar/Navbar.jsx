import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import { navLinks } from '../navLinks.js'
import styles from './Navbar.module.css'

// `user` is static dummy data; without it the login button is shown
export default function Navbar({ user }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.start}>
          <Link to="/" className={styles.logo} dir="ltr">
            <span className={styles.dot} aria-hidden="true" />
            Fix or Replace
          </Link>
          <nav className={styles.links} aria-label="ניווט ראשי">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.actions}>
          {user ? (
            <Button to="/dashboard" variant="ghost" aria-label={`אזור אישי, ${user.name}`}>
              <span className={styles.avatar} aria-hidden="true">
                {user.name[0]}
              </span>
              {user.name}
            </Button>
          ) : (
            <Button to="/login" variant="ghost">
              התחברות
            </Button>
          )}
          <Button to="/diagnosis/appliance">התחל אבחון</Button>
        </div>
      </div>
    </header>
  )
}
