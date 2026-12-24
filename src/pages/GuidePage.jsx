import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'סיימתי, התקלה נפתרה', to: '/dashboard' },
  { label: 'מצאו טכנאי', to: '/technician' },
  { label: 'חזרה לתוצאה', to: '/diagnosis/result' },
]

export default function GuidePage() {
  return <PagePlaceholder number="06" title="מדריך תיקון עצמי" links={links} />
}
