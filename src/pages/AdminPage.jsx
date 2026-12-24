import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'לדף הבית', to: '/' },
]

export default function AdminPage() {
  return <PagePlaceholder number="11" title="ניהול תוכן (בונוס)" links={links} />
}
