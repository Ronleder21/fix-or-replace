import AuthLayout from '../components/AuthLayout/AuthLayout.jsx'
import AuthLinks from '../components/AuthLinks/AuthLinks.jsx'
import LoginForm from '../components/LoginForm/LoginForm.jsx'
import SocialButtons from '../components/SocialButtons/SocialButtons.jsx'

export default function LoginPage({ onLogIn }) {
  return (
    <AuthLayout>
      <LoginForm onLogIn={onLogIn} />
      <SocialButtons action="המשך עם" />
      <AuthLinks question="אין לכם חשבון?" label="הרשמה" to="/register" guest />
    </AuthLayout>
  )
}
