import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'חזרה לתוצאה', to: '/diagnosis/result' },
]

export default function TechnicianPage() {
  return <PagePlaceholder number="07" title="פנייה לטכנאי" links={links} />
}
