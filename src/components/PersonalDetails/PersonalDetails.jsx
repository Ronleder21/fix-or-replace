import { useState } from 'react'
import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import { getDetailsErrors } from '../../data/auth.js'
import { cities } from '../../data/technicianRequest.js'
import { useForm } from '../useForm.js'
import styles from './PersonalDetails.module.css'

// The details of the logged in user. Calls onSave with the new ones.
export default function PersonalDetails({ user, onSave }) {
  const [saved, setSaved] = useState(false)
  const start = { name: user.name, phone: user.phone, city: user.city }
  const { form, values, errors, update, handleSubmit } = useForm(start, getDetailsErrors, (details) => {
    onSave(details)
    setSaved(true)
  })

  function change(field, value) {
    setSaved(false)
    update(field, value)
  }

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.email}>
        <p className={styles.label}>אימייל</p>
        <p>
          <bdi>{user.email}</bdi>
        </p>
      </div>
      <FormField
        label="שם מלא"
        autoComplete="name"
        maxLength={60}
        value={values.name}
        onChange={(value) => change('name', value)}
        error={errors.name}
      />
      <div className={styles.row}>
        <FormField
          label="טלפון (לא חובה)"
          placeholder="050-000-0000"
          type="tel"
          dir="ltr"
          autoComplete="tel"
          maxLength={15}
          value={values.phone}
          onChange={(value) => change('phone', value)}
          error={errors.phone}
        />
        <FormField
          label="עיר (לא חובה)"
          placeholder="בחרו עיר"
          options={cities}
          value={values.city}
          onChange={(value) => change('city', value)}
        />
      </div>
      <div className={styles.save}>
        <Button type="submit" variant="secondary">שמירה</Button>
        <p className={styles.message} role="status">
          {saved && 'הפרטים נשמרו בדפדפן הזה.'}
        </p>
      </div>
    </form>
  )
}
