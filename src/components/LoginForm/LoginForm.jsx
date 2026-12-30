import { useState } from 'react'
import Button from '../Button/Button.jsx'
import Checkbox from '../Checkbox/Checkbox.jsx'
import FormField from '../FormField/FormField.jsx'
import { emptyLogin, getLoginErrors } from '../../data/auth.js'
import { useForm } from '../useForm.js'
import styles from './LoginForm.module.css'

// onLogIn gets the details, and returns false when they are wrong
export default function LoginForm({ onLogIn }) {
  const { form, values, errors, update, handleSubmit } = useForm(emptyLogin, getLoginErrors, async (details) => {
    if (!(await onLogIn(details))) return { form: 'האימייל או הסיסמה שגויים' }
  })
  const [askedReset, setAskedReset] = useState(false)
  // Wrong details: the message does not say which field is wrong, so both are marked
  const wrongDetails = errors.form ? { 'aria-invalid': true } : {}

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <FormField
        label="אימייל"
        placeholder="name@example.com"
        type="email"
        dir="ltr"
        autoComplete="email"
        maxLength={254}
        value={values.email}
        onChange={(value) => update('email', value)}
        error={errors.email}
        {...wrongDetails}
      />
      <FormField
        label="סיסמה"
        type="password"
        dir="ltr"
        autoComplete="current-password"
        maxLength={128}
        value={values.password}
        onChange={(value) => update('password', value)}
        error={errors.password}
        {...wrongDetails}
      />
      {errors.form && (
        <p className={styles.error} role="alert">
          {errors.form}
        </p>
      )}
      <div className={styles.options}>
        <Checkbox label="זכור אותי" checked={values.remember} onChange={(value) => update('remember', value)} />
        <Button variant="text" onClick={() => setAskedReset(true)}>
          שכחתי סיסמה
        </Button>
      </div>
      <p className={styles.reset} role="status">
        {askedReset && 'איפוס סיסמה עוד לא פעיל. אפשר לפתוח חשבון חדש עם אימייל אחר.'}
      </p>
      <Button type="submit">התחברות ←</Button>
    </form>
  )
}
