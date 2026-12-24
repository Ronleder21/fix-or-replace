import { useState } from 'react'
import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import WizardProgress from '../WizardProgress/WizardProgress.jsx'
import WizardSummary from '../WizardSummary/WizardSummary.jsx'
import { applianceTypes, emptyAppliance } from '../../data/appliances.js'
import { emptyFault, hasFaultInfo } from '../../data/symptoms.js'
import { wizardSteps } from './wizardSteps.js'
import styles from './WizardLayout.module.css'

// The wizard opens empty. Only the landing page cards choose a type, e.g. ?type=fridge
function getStartAnswers(type) {
  const isKnown = applianceTypes.some((item) => item.id === type)
  return { appliance: { ...emptyAppliance, type: isKnown ? type : '' }, fault: emptyFault }
}

// What still has to be answered before leaving the step, or '' when it can continue
function getMissingMessage(step, appliance, fault) {
  if (step === 1 && !appliance.type) return 'בחרו את סוג המכשיר כדי להמשיך.'
  if (step === 3 && !appliance.type) return 'חסר סוג המכשיר. חזרו לשלב 01 ובחרו אותו.'
  if (step === 3 && !hasFaultInfo(fault)) return 'בחרו סימפטום אחד לפחות, או תארו את התקלה במילים.'
  return ''
}

// Frame for the three wizard steps. It holds the answers, so they are kept
// when moving between steps. Steps read them with useOutletContext().
export default function WizardLayout() {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const [{ appliance, fault }, setAnswers] = useState(() => getStartAnswers(searchParams.get('type')))
  const [showError, setShowError] = useState(false)

  const updateAppliance = (changes) => {
    setShowError(false)
    setAnswers((previous) => ({ ...previous, appliance: { ...previous.appliance, ...changes } }))
  }
  const updateFault = (changes) => {
    setShowError(false)
    setAnswers((previous) => ({ ...previous, fault: { ...previous.fault, ...changes } }))
  }

  const current = wizardSteps.findIndex((step) => step.path === pathname)
  const step = wizardSteps[current]
  const missingMessage = getMissingMessage(current + 1, appliance, fault)

  return (
    <>
      <WizardProgress steps={wizardSteps} current={current} />

      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <Outlet context={{ appliance, updateAppliance, fault, updateFault }} />
          </div>
          <div className={styles.side}>
            <WizardSummary appliance={appliance} step={current + 1} total={wizardSteps.length} />
          </div>
        </div>
      </div>

      <div className={styles.bar}>
        <div className={`container ${styles.actions}`}>
          <Button to={step.back.to} variant="ghost" onClick={() => setShowError(false)}>
            → {step.back.label}
          </Button>
          {missingMessage ? (
            <div className={styles.next}>
              {showError && (
                <p className={styles.error} role="alert">
                  {missingMessage}
                </p>
              )}
              <Button onClick={() => setShowError(true)}>{step.next.label} ←</Button>
            </div>
          ) : (
            <Button to={step.next.to}>{step.next.label} ←</Button>
          )}
        </div>
      </div>
    </>
  )
}
