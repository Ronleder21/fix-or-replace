import Button from '../Button/Button.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import heroImage from '../../assets/images/landing-page-hero.png'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.wrapper}`}>
        <span className={styles.edgeLabel} aria-hidden="true">
          אבחון — N° 00
        </span>

        <div className={styles.grid}>
          <div className={styles.text}>
            <SectionLabel number="00" dir="ltr" line>
              Fix or Replace
            </SectionLabel>

            <div>
              <h1 className={styles.title}>
                <span className={styles.titleLine}>תקן.</span>{' '}
                <span className={styles.titleLine}>
                  או <span className={styles.underline}>תחליף</span>.
                </span>
              </h1>
              <p className={styles.lead}>
                תשובה אובייקטיבית תוך 30 שניות: לתקן לבד, להזמין טכנאי או לקנות חדש.
              </p>
            </div>

            <div className={styles.actions}>
              <Button to="/diagnosis/appliance">התחל אבחון חינם ←</Button>
              <Button to="/#how-it-works" variant="ghost">
                איך זה עובד
              </Button>
            </div>
          </div>

          <div className={styles.visual}>
            <img
              className={styles.image}
              src={heroImage}
              alt="טכנאי מחייך בשחור-לבן עם חגורת כלים וכפפות עבודה צהובות על רקע עיגול צהוב"
            />
            <div className={styles.readout}>
              <div>
                <p className={styles.readoutTitle}>ציון כדאיות ממוצע</p>
                <p className={styles.readoutCaption} dir="ltr">
                  Average score
                </p>
              </div>
              <span className={styles.readoutValue} dir="ltr">
                82%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
