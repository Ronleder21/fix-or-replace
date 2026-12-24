import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'התחל אבחון חינם', to: '/diagnosis/appliance' },
]

export default function LandingPage() {
  return <PagePlaceholder number="01" title="דף הבית" links={links} />
}
