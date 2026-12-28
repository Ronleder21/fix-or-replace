import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import styles from './CauseList.module.css'

export default function CauseList({ causes }) {
  return (
    <div>
      <SectionLabel number="02" line>
        הגורמים הסבירים
      </SectionLabel>
      <h2 className="visually-hidden">הגורמים הסבירים</h2>
      <ol className={styles.list}>
        {causes.map((cause, index) => (
          <li key={cause.name} className={styles.cause}>
            <span className={styles.number} aria-hidden="true">
              0{index + 1}
            </span>
            <div className={styles.info}>
              <h3 className={styles.name}>{cause.name}</h3>
              <p className={styles.text}>{cause.text}</p>
            </div>
            <bdi className={styles.chance}>{cause.chance}%</bdi>
          </li>
        ))}
      </ol>
    </div>
  )
}
