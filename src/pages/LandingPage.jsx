import HeroSection from '../components/HeroSection/HeroSection.jsx'
import Ticker from '../components/Ticker/Ticker.jsx'
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection.jsx'
import AppliancesSection from '../components/AppliancesSection/AppliancesSection.jsx'
import StatsSection from '../components/StatsSection/StatsSection.jsx'
import PhotoBanner from '../components/PhotoBanner/PhotoBanner.jsx'
import bannerImage from '../assets/images/landing-page-1.jpg'

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <Ticker />
      <HowItWorksSection />
      <AppliancesSection />
      <StatsSection />
      <PhotoBanner
        id="technicians"
        label="N° 03 — Diagnose first"
        title="לפני שמזמינים טכנאי — בודקים כאן."
        buttonLabel="התחל אבחון ←"
        buttonTo="/diagnosis/appliance"
        secondLabel="פנייה ישירה לטכנאי ←"
        secondTo="/technician"
        image={bannerImage}
        imageAlt="טכנאי עובד עם מברג על מכשיר חשמל פתוח במטבח, בשחור-לבן עם חגורת כלים וכפפות עבודה צהובות"
      />
    </>
  )
}
