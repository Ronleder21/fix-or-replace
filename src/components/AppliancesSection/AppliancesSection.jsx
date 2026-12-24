import ApplianceCard from '../ApplianceCard/ApplianceCard.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import styles from './AppliancesSection.module.css'

const appliances = [
  { name: 'מכונת כביסה', icon: 'washer' },
  { name: 'מקרר', icon: 'fridge' },
  { name: 'מדיח כלים', icon: 'dishwasher' },
  { name: 'מזגן', icon: 'airConditioner' },
  { name: 'תנור', icon: 'oven' },
  { name: 'מייבש', icon: 'dryer' },
]

export default function AppliancesSection() {
  return (
    <section id="appliances" className={styles.section}>
      <div className="container">
        <div className={styles.heading}>
          <h2>
            <SectionLabel number="02">בחרו מכשיר לאבחון</SectionLabel>
          </h2>
          <p className={styles.note}>אבחון מותאם לדגם ולגיל המכשיר</p>
        </div>
        <div className={styles.grid}>
          {appliances.map((appliance, index) => (
            <ApplianceCard
              key={appliance.icon}
              number={`0${index + 1}`}
              name={appliance.name}
              icon={appliance.icon}
              to={`/diagnosis/appliance?type=${appliance.icon}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
