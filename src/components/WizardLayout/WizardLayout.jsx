import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigationType, useSearchParams } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import SavedAppliancePicker from '../SavedAppliancePicker/SavedAppliancePicker.jsx'
import WizardProgress from '../WizardProgress/WizardProgress.jsx'
import WizardSummary from '../WizardSummary/WizardSummary.jsx'
import { applianceTypes, emptyAppliance } from '../../data/appliances.js'
import { getHistory } from '../../data/history.js'
import { getSavedAnswers, saveAnswers } from '../../data/savedAnswers.js'
import { emptyFault, hasFaultInfo } from '../../data/symptoms.js'
import { wizardSteps } from './wizardSteps.js'
import styles from './WizardLayout.module.css'

// A new diagnosis opens empty. Only the landing page cards choose a type, e.g. ?type=fridge
function getStartAnswers(type) {
  const isKnown = applianceTypes.some((item) => item.id === type)
  // The id tells a new diagnosis from a change in the same one
  return { id: Date.now(), appliance: { ...emptyAppliance, type: isKnown ? type : '' }, fault: emptyFault }
}

// What still has to be answered before leaving the step, or '' when it can continue
function getMissingMessage(step, appliance, fault) {
  if (step === 1 && !appliance.type) return 'בחרו את סוג המכשיר כדי להמשיך.'
  if (step === 3 && !appliance.type) return 'חסר סוג המכשיר. חזרו לשלב 01 ובחרו אותו.'
  if (step === 3 && !hasFaultInfo(fault)) return 'בחרו סימפטום אחד לפחות, או תארו את התקלה במילים.'
  return ''
}

// Frame for the three wizard steps. It holds the answers and saves every change,
// so the result page can read them and the user can come back to them. Steps read them with useOutletContext().
export default function WizardLayout({ user }) {
  const { pathname, state: linkState } = useLocation()
  const navigationType = useNavigationType()
  const [searchParams] = useSearchParams()
  const [answers, setAnswers] = useState(() => {
    // 'POP' is the browser's back / forward arrows or a refresh. The result page
    // asks to keep the answers too. Any other way in starts a new diagnosis.
    const isReturning = navigationType === 'POP' || linkState?.keepAnswers
    return (isReturning && getSavedAnswers()) || getStartAnswers(searchParams.get('type'))
  })
  const { appliance, fault } = answers
  const [showError, setShowError] = useState(false)

  useEffect(() => saveAnswers(answers), [answers])

  const updateAppliance = (changes) => {
    setShowError(false)
    setAnswers((previous) => ({ ...previous, appliance: { ...previous.appliance, ...changes } }))
  }
  const updateFault = (changes) => {
    setShowError(false)
    setAnswers((previous) => ({ ...previous, fault: { ...previous.fault, ...changes } }))
  }

  // A saved appliance replaces all the details, and the fault of the previous one is cleared
  function selectSaved({ id: _savedId, ...saved }) {
    updateAppliance(saved)
    updateFault(emptyFault)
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
            {current === 0 && (
              <div className={styles.picker}>
                <SavedAppliancePicker
                  appliances={user ? getHistory(user.email).appliances : null}
                  current={appliance}
                  onSelect={selectSaved}
                />
              </div>
            )}
            <div className={styles.summary}>
              <WizardSummary appliance={appliance} step={current + 1} total={wizardSteps.length} />
            </div>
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
