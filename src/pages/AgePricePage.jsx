import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'המשך לסימפטומים', to: '/diagnosis/symptoms' },
  { label: 'חזרה', to: '/diagnosis/appliance' },
]

export default function AgePricePage() {
  return <PagePlaceholder number="04a" title="אשף אבחון: גיל ומחיר" links={links} />
}
