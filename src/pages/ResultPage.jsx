import { useEffect, useRef } from 'react'
import CauseList from '../components/CauseList/CauseList.jsx'
import CostComparison from '../components/CostComparison/CostComparison.jsx'
import EmptyMessage from '../components/EmptyMessage/EmptyMessage.jsx'
import PhotoBanner from '../components/PhotoBanner/PhotoBanner.jsx'
import QuoteCheckSection from '../components/QuoteCheckSection/QuoteCheckSection.jsx'
import Ticker from '../components/Ticker/Ticker.jsx'
import VerdictSection from '../components/VerdictSection/VerdictSection.jsx'
import { getDiagnosis } from '../data/diagnosis.js'
import { isComplete, keepDiagnosis } from '../data/history.js'
import { getSavedAnswers } from '../data/savedAnswers.js'
import { getSharePath } from '../data/shareLink.js'
import bannerImage from '../assets/images/result-page-1.jpg'
import styles from './ResultPage.module.css'

// Reads the answers that the wizard saved, as { id, appliance, fault }.
// For a logged in user the diagnosis is added to the personal area.
export default function ResultPage({ user }) {
  const answers = getSavedAnswers()
  const costs = useRef(null)

  useEffect(() => {
    if (user) keepDiagnosis(user.email)
  }, [user])

  if (!isComplete(answers)) {
    return (
      <EmptyMessage
        title="עוד אין תוצאה."
        text="ממלאים שלושה שלבים קצרים, ומקבלים כאן המלצה."
        buttonLabel="התחל אבחון ←"
        buttonTo="/diagnosis/appliance"
      />
    )
  }

  const diagnosis = getDiagnosis(answers)

  return (
    <>
      <VerdictSection
        appliance={answers.appliance}
        diagnosis={diagnosis}
        sharePath={getSharePath(answers)}
        onShowCosts={() => costs.current.scrollIntoView({ behavior: 'smooth' })}
      />
      <Ticker />
      <CostComparison ref={costs} diagnosis={diagnosis} />
      <section className={styles.analysis}>
        <div className={`container ${styles.columns}`}>
          <CauseList causes={diagnosis.causes} />
          <QuoteCheckSection diagnosis={diagnosis} />
        </div>
      </section>
      <PhotoBanner
        label="N° 03 — Pro network"
        title="צריכים בכל זאת טכנאי?"
        text="נחבר אתכם לבעל מקצוע באזור, במחיר הוגן."
        buttonLabel="מצאו טכנאי ←"
        buttonTo="/technician"
        buttonVariant="inverse"
        image={bannerImage}
        imageAlt="טכנאי כורע ליד מדיח כלים פתוח עם לוח רישום וחגורת כלים צהובה"
      />
    </>
  )
}
