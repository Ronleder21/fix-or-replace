import { useOutletContext } from 'react-router-dom'
import AgeSection from '../components/AgeSection/AgeSection.jsx'
import PriceSection from '../components/PriceSection/PriceSection.jsx'
import WarrantySection from '../components/WarrantySection/WarrantySection.jsx'

// Wizard, step 2. Not in the Stitch export; built in the same style.
export default function AgePricePage() {
  const { appliance, updateAppliance } = useOutletContext()

  return (
    <>
      <AgeSection appliance={appliance} onChange={updateAppliance} />
      <PriceSection appliance={appliance} onChange={updateAppliance} />
      <WarrantySection warranty={appliance.warranty} onChange={updateAppliance} />
    </>
  )
}
