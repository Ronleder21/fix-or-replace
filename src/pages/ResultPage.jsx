import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'למדריך התיקון', to: '/guide' },
  { label: 'הזמנת טכנאי', to: '/technician' },
  { label: 'שיתוף', to: '/share/demo' },
]

export default function ResultPage() {
  return <PagePlaceholder number="05" title="תוצאת אבחון" links={links} />
}
