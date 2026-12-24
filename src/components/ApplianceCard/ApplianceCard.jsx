import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon.jsx'
import styles from './ApplianceCard.module.css'

// With `to` it is a large link (landing page).
// With `onSelect` it is a small button that can be selected (wizard).
export default function ApplianceCard({ number, name, icon, to, selected = false, onSelect }) {
  if (onSelect) {
    return (
      <button
        type="button"
        className={`${styles.card} ${styles.compact} ${selected ? styles.selected : ''}`}
        aria-pressed={selected}
        onClick={onSelect}
      >
        <Icon name={icon} />
        <span className={styles.compactName}>{name}</span>
      </button>
    )
  }

  return (
    <Link to={to} className={styles.card}>
      <span className={styles.top}>
        <Icon name={icon} />
        <span className={styles.number} aria-hidden="true">
          {number}
        </span>
      </span>
      <h3 className={styles.name}>{name}</h3>
    </Link>
  )
}
