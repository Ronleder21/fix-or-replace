import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import Button from '../Button/Button.jsx'
import ScorePanel from '../ScorePanel/ScorePanel.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import styles from './VerdictSection.module.css'

const titles = { fix: 'לתקן לבד.', technician: 'להזמין טכנאי.', replace: 'להחליף.' }

function getExplanation({ verdict, share }) {
  if (verdict === 'fix') return `תיקון עצמי יעלה בערך ${share}% ממחיר מכשיר חדש.`
  if (verdict === 'technician') return `תיקון אצל טכנאי יעלה בערך ${share}% ממחיר מכשיר חדש.`
  return `התיקון יעלה בערך ${share}% ממחיר מכשיר חדש, וביחס לגיל המכשיר הוא כבר לא משתלם.`
}

export default function VerdictSection({ appliance, diagnosis, onShowCosts }) {
  const { verdict, summary, warning, inWarranty } = diagnosis

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <div className={styles.details}>
              <SectionLabel number="05" line>
                תוצאת אבחון
              </SectionLabel>
              <ApplianceDetails appliance={appliance} />
              <div>
                <Button to="/diagnosis/symptoms" state={{ keepAnswers: true }} variant="text">
                  → חזרה לשינוי התשובות
                </Button>
              </div>
            </div>

            <div className={styles.verdict}>
              <h1 className={styles.title}>
                <span>{titles[verdict]}</span>
              </h1>
              <p className={styles.text}>
                {summary} {getExplanation(diagnosis)}
              </p>
              {warning && <p className={styles.note}>{warning}</p>}
              {inWarranty && (
                <p className={styles.note}>המכשיר באחריות, אז כדאי לפנות קודם ליצרן או לחנות.</p>
              )}
            </div>

            <div className={styles.actions}>
              {verdict === 'fix' && (
                <>
                  <Button to="/guide">למדריך התיקון ←</Button>
                  <Button to="/technician" variant="secondary">
                    הזמנת טכנאי
                  </Button>
                </>
              )}
              {verdict === 'technician' && <Button to="/technician">הזמנת טכנאי ←</Button>}
              {verdict === 'replace' && (
                <>
                  <Button onClick={onShowCosts}>להשוואת העלויות ↓</Button>
                  <Button to="/technician" variant="secondary">
                    חוות דעת של טכנאי
                  </Button>
                </>
              )}
              <Button to="/share/demo" variant="ghost">
                שיתוף / PDF
              </Button>
            </div>
          </div>

          <div className={styles.side}>
            <ScorePanel
              score={diagnosis.score}
              verdict={verdict}
              errorCode={diagnosis.errorCode}
              module={diagnosis.module}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
