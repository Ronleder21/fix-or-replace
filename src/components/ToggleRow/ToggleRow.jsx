import styles from './ToggleRow.module.css'

export default function ToggleRow({ label, text, checked, onChange }) {
  return (
    <label className={styles.row}>
      <span className={styles.words}>
        <span>{label}</span>
        <span className={styles.text}>{text}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        className={styles.input}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
    </label>
  )
}
