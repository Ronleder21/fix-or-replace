import { useId } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './FormField.module.css'

// Label with a text input, or with a select when `options` is passed.
// `code` shows the value in the display font, for serial numbers and codes.
export default function FormField({ label, error, options, placeholder, code = false, onChange, ...rest }) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    onChange: (event) => onChange(event.target.value),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...rest,
  }

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {options ? (
        <div className={styles.selectWrapper}>
          <select className={`${styles.input} ${styles.select}`} {...shared}>
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className={styles.arrow}>
            <Icon name="chevronDown" size="sm" />
          </span>
        </div>
      ) : (
        <input
          type="text"
          className={`${styles.input} ${code ? styles.code : ''}`}
          placeholder={placeholder}
          {...shared}
        />
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
