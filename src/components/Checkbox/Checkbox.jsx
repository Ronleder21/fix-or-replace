import { useId } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './Checkbox.module.css'

export default function Checkbox({ label, checked, onChange, error }) {
  const errorId = useId()

  return (
    <div>
      <label className={styles.label}>
        <input
          type="checkbox"
          className={styles.input}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <span className={styles.box}>
          <Icon name="check" size="sm" />
        </span>
        {label}
      </label>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
