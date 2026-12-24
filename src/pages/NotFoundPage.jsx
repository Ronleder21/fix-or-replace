import PagePlaceholder from '../components/PagePlaceholder/PagePlaceholder.jsx'

const links = [
  { label: 'לדף הבית', to: '/' },
]

export default function NotFoundPage() {
  return <PagePlaceholder number="404" title="העמוד לא נמצא" links={links} />
}
