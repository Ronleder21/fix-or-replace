import Button from '../Button/Button.jsx'
import { formatPrice, getSearchUrl } from '../../data/appliances.js'
import styles from './PartCard.module.css'

// There is no shop in the site, so the button searches for the part on Google
export default function PartCard({ part, appliance }) {
  return (
    <article className={styles.card}>
      <div>
        <p className={styles.label}>
          <bdi>Spare part</bdi>
        </p>
        <h2 className={styles.title}>החלק שאולי תצטרכו</h2>
      </div>
      <div className={styles.part}>
        <p className={styles.name}>{part.name}</p>
        <p className={styles.note}>מחיר לדוגמה. לפני קנייה בודקים שהחלק מתאים לדגם.</p>
      </div>
      <div className={styles.buy}>
        <bdi className={styles.price}>{formatPrice(part.price)}</bdi>
        <Button href={getSearchUrl(part.name, appliance)} variant="ghost">
          חיפוש החלק ←
        </Button>
      </div>
    </article>
  )
}
