import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import { formatPrice } from '../../data/appliances.js'
import styles from './CostComparison.module.css'

const formatRange = ({ min, max }) => `${formatPrice(min)}–${max.toLocaleString('en-US')}`

export default function CostComparison({ ref, diagnosis }) {
  const { diy, technician, newPrice, verdict } = diagnosis
  const costs = [
    {
      id: 'fix',
      name: 'תיקון עצמי',
      tag: 'חלק בלבד',
      price: diy ? formatRange(diy) : 'לא מומלץ',
      share: diy ? diy.max / newPrice : 0,
      note: diy ? diy.note : 'התקלה הזאת דורשת טכנאי מוסמך',
    },
    {
      id: 'technician',
      name: 'טכנאי',
      tag: 'ביקור + חלק',
      price: formatRange(technician),
      share: technician.max / newPrice,
      note: technician.note,
    },
    {
      id: 'replace',
      name: 'מכשיר חדש',
      tag: 'דגם מקביל',
      price: formatPrice(newPrice),
      share: 1,
      note: 'מחיר ממוצע למכשיר מאותו סוג',
    },
  ]

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <SectionLabel number="01">השוואת עלויות</SectionLabel>
          <span className={styles.muted}>מחירים לדוגמה</span>
        </div>
        <h2 className="visually-hidden">השוואת עלויות</h2>

        <ul className={styles.grid}>
          {costs.map((cost) => (
            <li key={cost.id} className={`${styles.cost} ${cost.id === verdict ? styles.recommended : ''}`}>
              <div className={styles.top}>
                <h3 className={styles.name}>{cost.name}</h3>
                <span className={styles.tag}>{cost.id === verdict ? 'מומלץ' : cost.tag}</span>
              </div>
              <p className={styles.price}>
                <bdi>{cost.price}</bdi>
              </p>
              <div className={styles.bar} aria-hidden="true">
                <div style={{ width: `${Math.min(cost.share, 1) * 100}%` }} />
              </div>
              <p className={styles.muted}>{cost.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
