import { useOutletContext } from 'react-router-dom'
import ApplianceTypeSection from '../components/ApplianceTypeSection/ApplianceTypeSection.jsx'
import BrandModelSection from '../components/BrandModelSection/BrandModelSection.jsx'
import Button from '../components/Button/Button.jsx'
import IdentifiersSection from '../components/IdentifiersSection/IdentifiersSection.jsx'
import PhotoUpload from '../components/PhotoUpload/PhotoUpload.jsx'
import SectionLabel from '../components/SectionLabel/SectionLabel.jsx'
import { demoAppliance, emptyAppliance } from '../data/appliances.js'
import styles from './AppliancePage.module.css'

// Wizard, step 1. The progress bar, summary and buttons come from WizardLayout.
export default function AppliancePage() {
  const { appliance, updateAppliance } = useOutletContext()

  // Brand and model belong to the previous appliance, so a new type clears them
  function selectType(type) {
    if (type !== appliance.type) updateAppliance({ ...emptyAppliance, type })
  }

  return (
    <div className={styles.sections}>
      <ApplianceTypeSection
        type={appliance.type}
        otherName={appliance.otherName}
        onSelect={selectType}
        onOtherNameChange={(otherName) => updateAppliance({ otherName })}
      />

      <section className={styles.photo}>
        <SectionLabel number="01.2" line>
          זיהוי מהיר בצילום
        </SectionLabel>
        {/* Demo only: any photo fills in the same example appliance */}
        <PhotoUpload
          title="צלמו את מדבקת הדגם"
          text="נזהה את היצרן, הדגם והמק״ט אוטומטית"
          result="זוהה לדוגמה: Bosch Serie 6 · WAN28280IL · FD 9905"
          onSelect={() => updateAppliance(demoAppliance)}
        />
      </section>

      <BrandModelSection appliance={appliance} onChange={updateAppliance} />
      <IdentifiersSection appliance={appliance} onChange={updateAppliance} />

      <div>
        <Button to="/diagnosis/details" variant="text">
          לא מוצאים את הדגם? אפשר להמשיך גם בלי, ונאבחן לפי סוג המכשיר
        </Button>
      </div>
    </div>
  )
}
