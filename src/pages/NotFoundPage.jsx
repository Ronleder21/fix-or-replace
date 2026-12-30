import EmptyMessage from '../components/EmptyMessage/EmptyMessage.jsx'

export default function NotFoundPage() {
  return (
    <EmptyMessage
      title="העמוד לא נמצא."
      text="ייתכן שהכתובת השתנתה או נכתבה לא נכון."
      buttonLabel="חזרה לדף הבית ←"
      buttonTo="/"
    />
  )
}
