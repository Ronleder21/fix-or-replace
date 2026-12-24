import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'התחברות', to: '/dashboard' },
  { label: 'הרשמה', to: '/register' },
  { label: 'המשך כאורח', to: '/diagnosis/appliance' },
]

export default function LoginPage() {
  return <PagePlaceholder number="02a" title="התחברות" links={links} />
}
