import { useState } from 'react'
import VerdictBadge from '../VerdictBadge/VerdictBadge.jsx'
import { formatPrice } from '../../data/appliances.js'
import { checkQuote } from '../../data/diagnosis.js'
import styles from './QuoteCheckSection.module.css'

export default function QuoteCheckSection({ diagnosis }) {
  const { technician, newPrice } = diagnosis
  const max = Math.ceil((newPrice * 0.6) / 500) * 500
  const [quote, setQuote] = useState(Math.min((technician.min + technician.max) / 2, max))
  const { verdict, reason, saving } = checkQuote(quote, diagnosis)

  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>קיבלתם הצעת מחיר מטכנאי?</h2>
        <p className={styles.muted}>הזיזו את הסמן לסכום שקיבלתם ובדקו אם ההצעה משתלמת.</p>
      </header>

      <div className={styles.slider}>
        <div className={styles.row}>
          <label htmlFor="quote">סכום ההצעה:</label>
          <bdi className={styles.value}>{formatPrice(quote)}</bdi>
        </div>
        <input
          id="quote"
          type="range"
          min={0}
          max={max}
          step={25}
          value={quote}
          aria-valuetext={formatPrice(quote)}
          onChange={(event) => setQuote(Number(event.target.value))}
        />
        <div className={`${styles.row} ${styles.muted}`} aria-hidden="true">
          <bdi>{formatPrice(0)}</bdi>
          <bdi>{formatPrice(max)}</bdi>
        </div>
      </div>

      <div className={`${styles.row} ${styles.result}`} role="status">
        <div>
          <p className={styles.muted}>המלצה מעודכנת:</p>
          <p className={styles.reason}>
            {saving ? (
              <>
                תיקון עצמי יחסוך לכם בערך <bdi>{formatPrice(saving)}</bdi>
              </>
            ) : (
              reason
            )}
          </p>
        </div>
        <VerdictBadge verdict={verdict} />
      </div>
    </div>
  )
}
