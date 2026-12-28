import { formatPriceRange } from '../../data/appliances.js'
import styles from './FairPricePanel.module.css'

export default function FairPricePanel({ price }) {
  return (
    <article className={styles.panel}>
      <div className={styles.top}>
        <span dir="ltr">Fair price</span>
        <span className={styles.status}>מחיר לדוגמה</span>
      </div>
      <div>
        <h2 className={styles.title}>מחיר הוגן לתיקון</h2>
        <p className={styles.price}>
          <bdi>{formatPriceRange(price)}</bdi>
        </p>
      </div>
      <p className={styles.note}>קיבלתם הצעה גבוהה יותר? כדאי לבקש הצעה נוספת.</p>
    </article>
  )
}
