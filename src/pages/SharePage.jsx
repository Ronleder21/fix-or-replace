import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'לדף הבית', to: '/' },
]

export default function SharePage() {
  return <PagePlaceholder number="09" title="סיכום אבחון לשיתוף" links={links} />
}
