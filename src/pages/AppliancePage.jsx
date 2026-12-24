import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'המשך לגיל ומחיר', to: '/diagnosis/details' },
  { label: 'ביטול', to: '/' },
]

export default function AppliancePage() {
  return <PagePlaceholder number="03" title="אשף אבחון: המכשיר שלך" links={links} />
}
