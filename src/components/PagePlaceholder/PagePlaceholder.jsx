import Button from '../Button/Button.jsx'
import styles from './PagePlaceholder.module.css'

// Temporary content until each page is built. Delete once no page uses it.
export default function PagePlaceholder({ number, title, links = [] }) {
  return (
    <section className={`container ${styles.placeholder}`}>
      <span className={styles.label} dir="ltr">
        N° {number}
      </span>
      <h1 className={styles.title}>{title}</h1>
      <p>העמוד הזה עוד בבנייה.</p>
      <div className={styles.links}>
        {links.map((link) => (
          <Button key={link.to} to={link.to} variant="ghost">
            {link.label}
          </Button>
        ))}
      </div>
    </section>
  )
}
