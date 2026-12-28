import Button from '../components/Button/Button.jsx'
import EmptyMessage from '../components/EmptyMessage/EmptyMessage.jsx'
import GuideHeader from '../components/GuideHeader/GuideHeader.jsx'
import GuideStep from '../components/GuideStep/GuideStep.jsx'
import ManualsList from '../components/ManualsList/ManualsList.jsx'
import PartCard from '../components/PartCard/PartCard.jsx'
import SafetyStrip from '../components/SafetyStrip/SafetyStrip.jsx'
import TechnicianCard from '../components/TechnicianCard/TechnicianCard.jsx'
import { emptyAppliance } from '../data/appliances.js'
import { getDiagnosis } from '../data/diagnosis.js'
import { getGuide } from '../data/guides.js'
import { getSavedAnswers } from '../data/savedAnswers.js'
import { emptyFault, hasFaultInfo } from '../data/symptoms.js'
import styles from './GuidePage.module.css'

// Shown when the page is opened from the menu, before any diagnosis
const exampleAnswers = {
  appliance: { ...emptyAppliance, type: 'washer' },
  fault: { ...emptyFault, symptoms: ['noDrain'] },
}

export default function GuidePage() {
  const saved = getSavedAnswers()
  const hasDiagnosis = Boolean(saved?.appliance.type) && hasFaultInfo(saved.fault)
  const answers = hasDiagnosis ? saved : exampleAnswers
  const { appliance } = answers
  const { module, diy } = getDiagnosis(answers)

  // Electricity, heat and unknown faults have no home repair
  if (!diy) {
    return (
      <EmptyMessage
        title="כאן צריך טכנאי."
        text="לתקלה שבחרתם אין מדריך לתיקון עצמי, ולא כדאי לפתוח את המכשיר לבד."
        buttonLabel="הזמנת טכנאי ←"
        buttonTo="/technician"
      />
    )
  }

  const guide = getGuide(module, appliance.type)

  return (
    <>
      <GuideHeader guide={guide} appliance={appliance} cost={diy}>
        {!hasDiagnosis && (
          <p className={styles.note}>
            זה מדריך לדוגמה. את המדריך שמתאים לתקלה שלכם מקבלים בסוף האבחון.
          </p>
        )}
      </GuideHeader>
      <SafetyStrip>{guide.safety}</SafetyStrip>

      <div className="container">
        <div className={styles.grid}>
          <ol className={styles.steps}>
            {guide.steps.map((step, index) => (
              <GuideStep key={step.title} number={index + 1} type={appliance.type} {...step} />
            ))}
          </ol>
          <aside className={styles.side}>
            <PartCard part={guide.part} appliance={appliance} />
            {hasDiagnosis && <ManualsList appliance={appliance} />}
            <TechnicianCard />
          </aside>
        </div>
      </div>

      <div className={styles.bar}>
        <div className={`container ${styles.actions}`}>
          {hasDiagnosis ? (
            <>
              <Button to="/diagnosis/result" variant="ghost">
                → חזרה לתוצאת האבחון
              </Button>
              <Button to="/dashboard">סיימתי, התקלה נפתרה ✓</Button>
            </>
          ) : (
            <Button to="/diagnosis/appliance">התחל אבחון ←</Button>
          )}
        </div>
      </div>
    </>
  )
}
