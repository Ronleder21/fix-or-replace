import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import { navLinks } from '../navLinks.js'
import styles from './Navbar.module.css'

// `user` is the logged in user; without it the login button is shown
export default function Navbar({ user }) {
  // Only matters on narrow screens, where links and buttons sit in a menu
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} dir="ltr" onClick={close}>
          <span className={styles.dot} aria-hidden="true" />
          Fix or Replace
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-label={open ? 'סגירת תפריט' : 'פתיחת תפריט'}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>

        <div id="main-menu" className={`${styles.menu} ${open ? styles.open : ''}`} onClick={close}>
          <nav className={styles.links} aria-label="ניווט ראשי">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            {user ? (
              <Button to="/dashboard" variant="ghost" aria-label={`אזור אישי, ${user.name}`}>
                <span className={styles.avatar} aria-hidden="true">
                  {user.name[0]}
                </span>
                <span className={styles.userName}>{user.name.split(' ')[0]}</span>
              </Button>
            ) : (
              <Button to="/login" variant="ghost">
                התחברות
              </Button>
            )}
            <Button to="/diagnosis/appliance">התחל אבחון</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
