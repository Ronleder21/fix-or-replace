import styles from './ReadoutStat.module.css'

// Yellow number on black, like an appliance display
export default function ReadoutStat({ label, value, note }) {
  return (
    <div className={styles.panel} role="status">
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        <bdi>{value}</bdi>
      </p>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  )
}
