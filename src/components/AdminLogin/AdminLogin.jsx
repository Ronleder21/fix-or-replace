import { useState } from 'react'
import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import PasswordStrength from '../PasswordStrength/PasswordStrength.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import { createAdmin, hasAdmin, logInAdmin } from '../../data/accounts.js'
import { getNewPasswordErrors } from '../../data/auth.js'
import { useForm } from '../useForm.js'
import styles from './AdminLogin.module.css'

const getPasswordErrors = ({ password }) => (password ? {} : { password: 'כתבו סיסמה.' })

// Stands before the admin page. The first time, it asks to choose the admin password,
// so that no password is written in the code.
export default function AdminLogin({ onLogIn }) {
  const [isNew] = useState(() => !hasAdmin())
  const { form, values, errors, update, handleSubmit } = useForm(
    { password: '', confirm: '' },
    isNew ? getNewPasswordErrors : getPasswordErrors,
    async ({ password }) => {
      if (isNew) await createAdmin(password)
      else if (!(await logInAdmin(password))) return { password: 'הסיסמה שגויה.' }
      onLogIn()
    },
  )

  return (
    <section className={`container ${styles.section}`}>
      <SectionLabel number="11" line>
        ניהול
      </SectionLabel>
      <h1 className={styles.title}>{isNew ? 'בחירת סיסמת מנהל' : 'כניסה לניהול'}</h1>
      <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
        {isNew && <p>עוד לא נבחרה סיסמת מנהל בדפדפן הזה. מהכניסה הבאה תצטרכו להקליד אותה.</p>}
        <FormField
          label="סיסמת מנהל"
          type="password"
          dir="ltr"
          autoComplete={isNew ? 'new-password' : 'current-password'}
          maxLength={128}
          value={values.password}
          onChange={(value) => update('password', value)}
          error={errors.password}
          hint={isNew && <PasswordStrength password={values.password} />}
        />
        {isNew && (
          <FormField
            label="אימות סיסמה"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            maxLength={128}
            value={values.confirm}
            onChange={(value) => update('confirm', value)}
            error={errors.confirm}
          />
        )}
        <Button type="submit">{isNew ? 'שמירה וכניסה ←' : 'כניסה ←'}</Button>
      </form>
    </section>
  )
}
