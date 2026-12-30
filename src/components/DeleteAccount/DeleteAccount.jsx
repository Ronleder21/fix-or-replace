import { useState } from 'react'
import Button from '../Button/Button.jsx'
import styles from './DeleteAccount.module.css'

// Deleting cannot be undone, so it takes a second click
export default function DeleteAccount({ onDelete }) {
  const [asking, setAsking] = useState(false)

  return (
    <div className={styles.section}>
      <p>
        מחיקת החשבון תסיר לצמיתות את הפרטים, האבחונים, המכשירים והפניות שלכם. אי אפשר לבטל את
        הפעולה.
      </p>
      {asking ? (
        <div className={styles.actions} role="group" aria-label="אישור מחיקת החשבון">
          <Button variant="danger" onClick={onDelete}>
            כן, למחוק לצמיתות
          </Button>
          <Button variant="ghost" autoFocus onClick={() => setAsking(false)}>
            ביטול
          </Button>
        </div>
      ) : (
        <Button variant="danger" onClick={() => setAsking(true)}>
          מחיקת חשבון
        </Button>
      )}
    </div>
  )
}
