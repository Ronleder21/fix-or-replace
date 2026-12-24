import styles from './StatsSection.module.css'

const stats = [
  { value: '30 שניות', label: 'זמן אבחון' },
  { value: '₪450', label: 'חיסכון ממוצע', dir: 'ltr' },
  { value: '8', label: 'סוגי מכשירים' },
]

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <ul className={styles.grid}>
          {stats.map((stat) => (
            <li key={stat.label} className={styles.stat}>
              <bdi className={styles.value} dir={stat.dir}>
                {stat.value}
              </bdi>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
