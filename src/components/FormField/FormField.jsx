import { useId } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './FormField.module.css'

// Label with a text input, a select (`options`) or a text area (`multiline`).
// `code` shows the value in the display font, for serial numbers and codes.
export default function FormField({
  label,
  error,
  options,
  multiline = false,
  code = false,
  placeholder,
  onChange,
  ...rest
}) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    onChange: (event) => onChange(event.target.value),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...rest,
  }

  const codeClass = code === 'large' ? styles.codeLarge : code ? styles.code : ''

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
      ) : multiline ? (
        <>
          <textarea className={`${styles.input} ${styles.textarea}`} placeholder={placeholder} {...shared} />
          <p className={styles.counter} dir="ltr">
            {rest.value.length} / {rest.maxLength}
          </p>
        </>
      ) : (
        <input
          type="text"
          className={`${styles.input} ${codeClass}`}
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
