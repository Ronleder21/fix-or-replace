import Icon from '../Icon/Icon.jsx'
import styles from './Chip.module.css'

// Pill that can be selected, with an optional icon
export default function Chip({ icon, selected, onClick, children }) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ''}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {icon && <Icon name={icon} size="sm" />}
      {children}
    </button>
  )
}
