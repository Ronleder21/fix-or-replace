import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'יצירת חשבון', to: '/dashboard' },
  { label: 'התחברות', to: '/login' },
]

export default function RegisterPage() {
  return <PagePlaceholder number="02b" title="הרשמה" links={links} />
}
