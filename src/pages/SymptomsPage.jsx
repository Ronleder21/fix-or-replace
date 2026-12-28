import { useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import DescriptionSection from '../components/DescriptionSection/DescriptionSection.jsx'
import PhotosSection from '../components/PhotosSection/PhotosSection.jsx'
import SymptomsSection from '../components/SymptomsSection/SymptomsSection.jsx'

// Wizard, step 3
export default function SymptomsPage() {
  const { appliance, fault, updateFault } = useOutletContext()
  const descriptionInput = useRef(null)

  return (
    <>
      <SymptomsSection
        type={appliance.type}
        fault={fault}
        onChange={updateFault}
        onNotFound={() => descriptionInput.current.focus()}
      />
      <DescriptionSection
        description={fault.description}
        onChange={updateFault}
        inputRef={descriptionInput}
      />
      <PhotosSection photos={fault.photos} onChange={updateFault} />
    </>
  )
}
