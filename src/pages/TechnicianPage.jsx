import { useState } from 'react'
import FairPricePanel from '../components/FairPricePanel/FairPricePanel.jsx'
import FaultSummary from '../components/FaultSummary/FaultSummary.jsx'
import RequestSent from '../components/RequestSent/RequestSent.jsx'
import SectionLabel from '../components/SectionLabel/SectionLabel.jsx'
import TechnicianForm from '../components/TechnicianForm/TechnicianForm.jsx'
import { getDiagnosis } from '../data/diagnosis.js'
import { getSavedAnswers } from '../data/savedAnswers.js'
import { hasFaultInfo } from '../data/symptoms.js'
import technicianImage from '../assets/images/technician-page-1.jpg'
import styles from './TechnicianPage.module.css'

export default function TechnicianPage() {
  const [sentRequest, setSentRequest] = useState(null)
  const saved = getSavedAnswers()
  const hasDiagnosis = Boolean(saved?.appliance.type) && hasFaultInfo(saved.fault)

  return (
    <div className="container">
      <div className={styles.grid}>
        <section className={styles.main}>
          <SectionLabel number="07" line>
            הזמנת טכנאי
          </SectionLabel>
          {sentRequest ? (
            <RequestSent request={sentRequest} hasDiagnosis={hasDiagnosis} onEdit={() => setSentRequest(null)} />
          ) : (
            <>
              <h1 className={styles.title}>נחבר אתכם לטכנאי אמין.</h1>
              <TechnicianForm hasDiagnosis={hasDiagnosis} onSend={setSentRequest} />
            </>
          )}
        </section>

        <aside className={styles.side}>
          {hasDiagnosis && <FairPricePanel price={getDiagnosis(saved).technician} />}
          <FaultSummary answers={hasDiagnosis ? saved : null} />
          <img
            className={styles.image}
            src={technicianImage}
            alt="טכנאי עם חגורת כלים צהובה עומד ליד מכונת כביסה"
          />
        </aside>
      </div>
    </div>
  )
}
