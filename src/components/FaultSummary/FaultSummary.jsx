import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import Button from '../Button/Button.jsx'
import { getSymptoms } from '../../data/symptoms.js'
import styles from './FaultSummary.module.css'

// What the technician will get from the diagnosis. Without one it offers to start it.
export default function FaultSummary({ answers }) {
  if (!answers) {
    return (
      <article className={styles.card}>
        <h2 className={styles.title}>עוד אין אבחון</h2>
        <p>אפשר לשלוח פנייה גם בלי אבחון. עם אבחון הטכנאי יגיע מוכן יותר, ואתם תדעו מה המחיר ההוגן.</p>
        <div>
          <Button to="/diagnosis/appliance" variant="ghost">
            התחל אבחון ←
          </Button>
        </div>
      </article>
    )
  }

  const { appliance, fault } = answers
  const { type, otherName, brand, series, modelNumber, year } = appliance
  const symptoms = getSymptoms(type).filter((item) => fault.symptoms.includes(item.id))
  const rows = [
    { label: 'תקלה', value: symptoms.map((item) => item.name).join(', ') },
    { label: 'קוד שגיאה', value: fault.errorCode.trim() },
    { label: 'תיאור', value: fault.description.trim() },
  ].filter((row) => row.value)

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>פרטי התקלה</h2>
      <div>
        <ApplianceDetails appliance={{ type, otherName, brand, series, modelNumber, year }} />
        {rows.map((row) => (
          <p key={row.label} className={styles.row}>
            {row.label}: <bdi className={styles.value}>{row.value}</bdi>
          </p>
        ))}
      </div>
      <div>
        <Button to="/diagnosis/symptoms" state={{ keepAnswers: true }} variant="text">
          לשינוי הפרטים
        </Button>
      </div>
    </article>
  )
}
