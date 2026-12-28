import { useEffect, useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import Checkbox from '../Checkbox/Checkbox.jsx'
import Chip from '../Chip/Chip.jsx'
import FormField from '../FormField/FormField.jsx'
import { cities, emptyRequest, getRequestErrors, visitTimes } from '../../data/technicianRequest.js'
import styles from './TechnicianForm.module.css'

// Calls onSend with the answers when everything is filled in
export default function TechnicianForm({ hasDiagnosis, onSend }) {
  const form = useRef(null)
  const [request, setRequest] = useState(emptyRequest)
  const [errors, setErrors] = useState({})
  const [attempts, setAttempts] = useState(0)

  // After a failed attempt, go to the first field that has to be fixed
  useEffect(() => {
    if (attempts > 0) form.current.querySelector('[aria-invalid]')?.focus()
  }, [attempts])

  function update(field, value) {
    setRequest((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = getRequestErrors(request)
    if (Object.keys(found).length === 0) {
      onSend(request)
      return
    }
    setErrors(found)
    setAttempts((previous) => previous + 1)
  }

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <FormField
        label="שם מלא"
        placeholder="לדוגמה: דניאל כהן"
        autoComplete="name"
        maxLength={60}
        value={request.name}
        onChange={(value) => update('name', value)}
        error={errors.name}
      />
      <div className={styles.row}>
        <FormField
          label="טלפון"
          placeholder="050-000-0000"
          type="tel"
          dir="ltr"
          autoComplete="tel"
          maxLength={15}
          value={request.phone}
          onChange={(value) => update('phone', value)}
          error={errors.phone}
        />
        <FormField
          label="עיר"
          placeholder="בחרו עיר"
          options={cities}
          value={request.city}
          onChange={(value) => update('city', value)}
          error={errors.city}
        />
      </div>

      <div className={styles.times} role="group" aria-label="מתי נוח לכם?">
        <p className={styles.label}>מתי נוח לכם? (לא חובה)</p>
        <div className={styles.chips}>
          {visitTimes.map((time) => (
            <Chip
              key={time}
              selected={request.time === time}
              onClick={() => update('time', request.time === time ? '' : time)}
            >
              {time}
            </Chip>
          ))}
        </div>
      </div>

      <FormField
        label="הערות לטכנאי (לא חובה)"
        placeholder="קומה, חניה, או פרטים נוספים על התקלה"
        multiline
        maxLength={300}
        value={request.notes}
        onChange={(value) => update('notes', value)}
      />
      <Checkbox
        label={hasDiagnosis ? 'אני מאשר/ת להעביר את הפרטים ואת האבחון לטכנאי' : 'אני מאשר/ת להעביר את הפרטים לטכנאי'}
        checked={request.consent}
        onChange={(value) => update('consent', value)}
        error={errors.consent}
      />

      <div className={styles.send}>
        <Button type="submit">שליחת פנייה ←</Button>
        <p className={styles.next}>
          לאחר השליחה, טכנאי באזור שלכם יעבור על הפרטים ויחזור אליכם תוך 24 שעות כדי לתאם מועד. לא
          תחויבו בתשלום עד שתאשרו את הצעת המחיר.
        </p>
      </div>
    </form>
  )
}
