import styles from './Ticker.module.css'

const text = '// לתקן לבד // להזמין טכנאי // להחליף לחדש //'
const repeats = Array.from({ length: 8 }, (_, index) => index)

// Two identical halves; the animation moves by one half, so the loop has no jump
export default function Ticker() {
  return (
    <div className={styles.ticker}>
      <p className="visually-hidden">לתקן לבד, להזמין טכנאי או להחליף לחדש</p>
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className={styles.half}>
            {repeats.map((index) => (
              <span key={index}>{text}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
