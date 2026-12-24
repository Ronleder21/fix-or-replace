import { useOutletContext } from 'react-router-dom'
import ApplianceTypeSection from '../components/ApplianceTypeSection/ApplianceTypeSection.jsx'
import BrandModelSection from '../components/BrandModelSection/BrandModelSection.jsx'
import Button from '../components/Button/Button.jsx'
import IdentifiersSection from '../components/IdentifiersSection/IdentifiersSection.jsx'
import StickerPhotoSection from '../components/StickerPhotoSection/StickerPhotoSection.jsx'
import { demoModel, emptyAppliance } from '../data/appliances.js'
import { emptyFault } from '../data/symptoms.js'

// Wizard, step 1. The progress bar, summary and buttons come from WizardLayout.
export default function AppliancePage() {
  const { appliance, updateAppliance, updateFault } = useOutletContext()

  // The other answers belong to the previous appliance, so a new type clears them
  function selectType(type) {
    if (type === appliance.type) return
    updateAppliance({ ...emptyAppliance, type })
    updateFault(emptyFault)
  }

  function fillFromPhoto() {
    selectType(demoModel.type)
    updateAppliance(demoModel)
  }

  return (
    <>
      <ApplianceTypeSection
        type={appliance.type}
        otherName={appliance.otherName}
        onSelect={selectType}
        onOtherNameChange={(otherName) => updateAppliance({ otherName })}
      />
      <StickerPhotoSection onSelect={fillFromPhoto} />
      <BrandModelSection appliance={appliance} onChange={updateAppliance} />
      <IdentifiersSection appliance={appliance} onChange={updateAppliance} />
      {appliance.type && (
        <div>
          <Button to="/diagnosis/details" variant="text">
            לא מוצאים את הדגם? אפשר להמשיך גם בלי, ונאבחן לפי סוג המכשיר
          </Button>
        </div>
      )}
    </>
  )
}
