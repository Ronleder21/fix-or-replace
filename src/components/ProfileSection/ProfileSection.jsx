import styles from './ProfileSection.module.css'

// One row of the settings page: the title on the right and the content next to it
export default function ProfileSection({ id, title, danger = false, children }) {
  return (
    <section id={id} className={styles.section}>
      <div className={`container ${styles.row}`}>
        <h2 className={`${styles.title} ${danger ? styles.danger : ''}`}>{title}</h2>
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  )
}
