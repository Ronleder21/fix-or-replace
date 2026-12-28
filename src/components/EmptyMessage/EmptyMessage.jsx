import Button from '../Button/Button.jsx'
import styles from './EmptyMessage.module.css'

// Shown instead of a page that has no data yet
export default function EmptyMessage({ title, text, buttonLabel, buttonTo }) {
  return (
    <section className={`container ${styles.message}`}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{text}</p>
      <Button to={buttonTo}>{buttonLabel}</Button>
    </section>
  )
}
