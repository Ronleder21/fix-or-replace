import { Route, Routes } from 'react-router-dom'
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

// Static dummy user; real login comes with the backend
const demoUser = { name: 'נועה' }

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route element={<WizardLayout />}>
          <Route path="/diagnosis/appliance" element={<AppliancePage />} />
          <Route path="/diagnosis/details" element={<AgePricePage />} />
          <Route path="/diagnosis/symptoms" element={<SymptomsPage />} />
        </Route>
        <Route path="/diagnosis/result" element={<ResultPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/technician" element={<TechnicianPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/share/:token" element={<SharePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<Layout user={demoUser} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>
    </Routes>
  )
}
