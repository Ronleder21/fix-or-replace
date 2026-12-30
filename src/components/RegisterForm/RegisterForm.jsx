import Button from '../Button/Button.jsx'
import Checkbox from '../Checkbox/Checkbox.jsx'
import FormField from '../FormField/FormField.jsx'
import PasswordStrength from '../PasswordStrength/PasswordStrength.jsx'
import { emptyRegistration, getRegistrationErrors } from '../../data/auth.js'
import { useForm } from '../useForm.js'
import styles from './RegisterForm.module.css'

// onRegister gets the details, and returns false when the email already has an account
export default function RegisterForm({ onRegister }) {
  const { form, values, errors, update, handleSubmit } = useForm(
    emptyRegistration,
    getRegistrationErrors,
    async (details) => {
      if (!(await onRegister(details))) return { email: 'כבר יש חשבון עם האימייל הזה.' }
    },
  )

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <FormField
        label="שם מלא"
        placeholder="לדוגמה: דניאל כהן"
        autoComplete="name"
        maxLength={60}
        value={values.name}
        onChange={(value) => update('name', value)}
        error={errors.name}
      />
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
      />
      <FormField
        label="סיסמה"
        type="password"
        dir="ltr"
        autoComplete="new-password"
        maxLength={128}
        value={values.password}
        onChange={(value) => update('password', value)}
        error={errors.password}
        hint={<PasswordStrength password={values.password} />}
      />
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
      <Checkbox
        label="קראתי ואני מסכים/ה לתנאי השימוש ולמדיניות הפרטיות"
        checked={values.terms}
        onChange={(value) => update('terms', value)}
        error={errors.terms}
      />
      <Button type="submit">יצירת חשבון ←</Button>
    </form>
  )
}
