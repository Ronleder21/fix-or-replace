import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'לאזור האישי', to: '/dashboard' },
]

export default function ProfilePage() {
  return <PagePlaceholder number="10" title="פרופיל והגדרות" links={links} />
}
