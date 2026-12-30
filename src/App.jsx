import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import WizardLayout from './components/WizardLayout/WizardLayout.jsx'
import AdminPage from './pages/AdminPage.jsx'
import AgePricePage from './pages/AgePricePage.jsx'
import AppliancePage from './pages/AppliancePage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ResultPage from './pages/ResultPage.jsx'
import SharePage from './pages/SharePage.jsx'
import SymptomsPage from './pages/SymptomsPage.jsx'
import TechnicianPage from './pages/TechnicianPage.jsx'
import { createAccount, deleteAccount, getCurrentUser, logIn, logOut, updateAccount } from './data/accounts.js'
import { deleteHistory, keepDiagnosis } from './data/history.js'
import { saveAnswers } from './data/savedAnswers.js'

export default function App() {
  const [user, setUser] = useState(getCurrentUser)

  // A diagnosis that was made before logging in is added to the personal area
  function startAs(newUser) {
    keepDiagnosis(newUser.email)
    setUser(newUser)
  }

  // Both return whether it worked, so the form can show an error
  async function handleLogIn(details) {
    const found = await logIn(details)
    if (found) startAs(found)
    return Boolean(found)
  }

  async function handleRegister(details) {
    const created = await createAccount(details)
    if (created) startAs(created)
    return Boolean(created)
  }

  function handleLogOut() {
    logOut()
    saveAnswers(null)
    setUser(null)
  }

  function handleDelete() {
    deleteHistory(user.email)
    deleteAccount(user.email)
    saveAnswers(null)
    setUser(null)
  }

  // Login and register are for guests, the personal pages are for logged in users
  const guestOnly = (page) => (user ? <Navigate to="/dashboard" replace /> : page)
  const userOnly = (page) => (user ? page : <Navigate to="/login" replace />)

  return (
    <Routes>
      <Route element={<Layout user={user} />}>
        <Route path="/" element={<LandingPage />} />
        <Route element={<WizardLayout user={user} />}>
          <Route path="/diagnosis/appliance" element={<AppliancePage />} />
          <Route path="/diagnosis/details" element={<AgePricePage />} />
          <Route path="/diagnosis/symptoms" element={<SymptomsPage />} />
        </Route>
        <Route path="/diagnosis/result" element={<ResultPage user={user} />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/technician" element={<TechnicianPage user={user} />} />
        <Route path="/login" element={guestOnly(<LoginPage onLogIn={handleLogIn} />)} />
        <Route path="/register" element={guestOnly(<RegisterPage onRegister={handleRegister} />)} />
        <Route path="/share/:token" element={<SharePage />} />
        <Route path="/dashboard" element={userOnly(<DashboardPage user={user} />)} />
        <Route
          path="/profile"
          element={userOnly(
            <ProfilePage
              user={user}
              onSave={(details) => setUser(updateAccount(user.email, details))}
              onLogOut={handleLogOut}
              onDelete={handleDelete}
            />,
          )}
        />
        <Route path="/admin/:sectionId?" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
