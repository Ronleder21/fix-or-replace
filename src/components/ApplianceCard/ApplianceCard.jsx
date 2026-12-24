import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon.jsx'
import styles from './ApplianceCard.module.css'

export default function ApplianceCard({ number, name, icon, to }) {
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
