import { NavLink } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import styles from './AdminSidebar.module.css'

export default function AdminSidebar({ sections, onLogOut }) {
  return (
    <aside className={styles.sidebar}>
      <p className={styles.caption} dir="ltr">
        Admin console
      </p>
      <nav className={styles.links} aria-label="תפריט ניהול">
        {sections.map((section) => (
          <NavLink key={section.id} to={`/admin/${section.id}`} className={styles.link}>
            {section.name}
            <span className={styles.dot} aria-hidden="true" />
          </NavLink>
        ))}
      </nav>
      <div>
        <Button variant="inverse" size="small" onClick={onLogOut}>
          יציאה מהניהול
        </Button>
      </div>
    </aside>
  )
}
