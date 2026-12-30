import { leadStatuses } from '../../data/leads.js'
import styles from './StatusBadge.module.css'

// status: new (yellow) | sent (bone) | done (ink)
export default function StatusBadge({ status }) {
  return <span className={`${styles.badge} ${styles[status]}`}>{leadStatuses[status]}</span>
}
