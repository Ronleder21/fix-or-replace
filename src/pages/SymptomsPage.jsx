import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'קבל המלצה', to: '/diagnosis/result' },
  { label: 'חזרה', to: '/diagnosis/details' },
]

export default function SymptomsPage() {
  return <PagePlaceholder number="04b" title="אשף אבחון: סימפטומים" links={links} />
}
