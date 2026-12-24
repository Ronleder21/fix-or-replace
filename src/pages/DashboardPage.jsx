import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'פתיחת אבחון', to: '/diagnosis/result' },
  { label: 'שיתוף אבחון', to: '/share/demo' },
  { label: 'הגדרות', to: '/profile' },
]

export default function DashboardPage() {
  return <PagePlaceholder number="08" title="האזור האישי" links={links} />
}
