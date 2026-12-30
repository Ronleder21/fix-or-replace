import { useId, useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './FormField.module.css'

// Label with a text input, a select (`options`) or a text area (`multiline`).
// A password field gets a button that shows or hides it. `hint` is help text under the field.
// `code` shows the value in the display font, for serial numbers and codes.
export default function FormField({
  label,
  error,
  hint,
  type = 'text',
  options,
  multiline = false,
  code = false,
  placeholder,
  onChange,
  ...rest
}) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const [showPassword, setShowPassword] = useState(false)
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ')
  const shared = {
    id,
    onChange: (event) => onChange(event.target.value),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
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
      ) : type === 'password' ? (
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? 'text' : 'password'}
            className={`${styles.input} ${styles.password}`}
            placeholder={placeholder}
            {...shared}
          />
          <button
            type="button"
            className={styles.reveal}
            aria-label={`${showPassword ? 'הסתרת' : 'הצגת'} ${label}`}
            onClick={() => setShowPassword(!showPassword)}
          >
            <Icon name={showPassword ? 'eyeOff' : 'eye'} size="sm" />
          </button>
        </div>
      ) : (
        <input
          type={type}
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
      {hint && <div id={hintId}>{hint}</div>}
    </div>
  )
}
