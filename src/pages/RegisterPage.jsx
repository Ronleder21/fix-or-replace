import AuthLayout from '../components/AuthLayout/AuthLayout.jsx'
import AuthLinks from '../components/AuthLinks/AuthLinks.jsx'
import RegisterForm from '../components/RegisterForm/RegisterForm.jsx'
import SocialButtons from '../components/SocialButtons/SocialButtons.jsx'

export default function RegisterPage({ onRegister }) {
  return (
    <AuthLayout>
      <RegisterForm onRegister={onRegister} />
      <SocialButtons action="הרשמה עם" />
      <AuthLinks question="כבר יש לכם חשבון?" label="התחברות" to="/login" />
    </AuthLayout>
  )
}
