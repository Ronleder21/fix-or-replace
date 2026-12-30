import { useEffect, useRef } from 'react'
import Button from '../Button/Button.jsx'
import styles from './RequestSent.module.css'

// Replaces the form after it was filled in correctly
export default function RequestSent({ request, hasDiagnosis, isSaved, onEdit }) {
  const title = useRef(null)
  const rows = [
    { label: 'שם', value: request.name },
    { label: 'טלפון', value: request.phone },
    { label: 'עיר', value: request.city },
    { label: 'זמן נוח', value: request.time },
    { label: 'הערות', value: request.notes.trim() },
  ].filter((row) => row.value)

  // The form is gone, so the keyboard and the screen reader continue from here
  useEffect(() => {
    title.current.focus()
  }, [])

  return (
    <div className={styles.message}>
      <h1 ref={title} tabIndex={-1} className={styles.title}>
        הפנייה מוכנה.
      </h1>
      <p className={styles.text}>
        באתר המלא היא תישלח לטכנאי באזור שלכם. זו גרסת הדגמה, ולכן שום פרט לא נשלח
        {isSaved ? '. הפנייה נשמרה באזור האישי שלכם, בדפדפן הזה בלבד.' : ' ולא נשמר.'}
      </p>
      <dl className={styles.list}>
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              <bdi>{row.value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.actions}>
        {hasDiagnosis ? (
          <Button to="/diagnosis/result">חזרה לתוצאת האבחון</Button>
        ) : (
          <Button to="/">חזרה לדף הבית</Button>
        )}
        <Button variant="ghost" onClick={onEdit}>
          פנייה חדשה
        </Button>
      </div>
    </div>
  )
}
