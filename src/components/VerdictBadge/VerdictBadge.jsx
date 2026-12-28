import styles from './VerdictBadge.module.css'

const names = { fix: 'לתקן לבד', technician: 'להזמין טכנאי', replace: 'להחליף לחדש' }

// verdict: fix (yellow) | technician (ink) | replace (rust)
export default function VerdictBadge({ verdict }) {
  return <span className={`${styles.badge} ${styles[verdict]}`}>{names[verdict]}</span>
}
