import { useState } from 'react'
import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import WizardProgress from '../WizardProgress/WizardProgress.jsx'
import WizardSummary from '../WizardSummary/WizardSummary.jsx'
import { applianceTypes, emptyAppliance, startAppliance } from '../../data/appliances.js'
import { wizardSteps } from './wizardSteps.js'
import styles from './WizardLayout.module.css'

// Frame for the three wizard steps. It holds the answers, so they are kept
// when moving between steps. Steps read them with useOutletContext().
export default function WizardLayout() {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const [appliance, setAppliance] = useState(() => {
    // The landing page cards open the wizard with a type, e.g. ?type=fridge
    const type = searchParams.get('type')
    const known = applianceTypes.some((item) => item.id === type)
    return known && type !== startAppliance.type ? { ...emptyAppliance, type } : startAppliance
  })

  const current = wizardSteps.findIndex((step) => step.path === pathname)
  const step = wizardSteps[current]
  const updateAppliance = (changes) => setAppliance((previous) => ({ ...previous, ...changes }))

  return (
    <>
      <WizardProgress steps={wizardSteps} current={current} />

      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <Outlet context={{ appliance, updateAppliance }} />
          </div>
          <div className={styles.side}>
            <WizardSummary appliance={appliance} step={current + 1} total={wizardSteps.length} />
          </div>
        </div>
      </div>

      <div className={styles.bar}>
        <div className={`container ${styles.actions}`}>
          <Button to={step.back.to} variant="ghost">
            → {step.back.label}
          </Button>
          <Button to={step.next.to}>{step.next.label} ←</Button>
        </div>
      </div>
    </>
  )
}
