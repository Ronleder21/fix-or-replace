import styles from './SectionLabel.module.css'

// Index label such as "N° 01 — איך זה עובד".
// `line` adds a hairline that fills the rest of the row. Pass dir="ltr" for English text.
export default function SectionLabel({ number, line = false, dir, children }) {
  return (
    <span className={styles.row}>
      <span className={styles.label} dir={dir}>
        <bdi dir="ltr">N° {number}</bdi> — <bdi>{children}</bdi>
      </span>
      {line && <span className={styles.line} aria-hidden="true" />}
    </span>
  )
}
