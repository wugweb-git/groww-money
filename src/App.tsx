import { Routes, Route } from 'react-router'
import { useLenis } from '@/hooks/useLenis'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import HeroSection from '@/sections/HeroSection'
import PartnersMarquee from '@/sections/PartnersMarquee'
import AboutSection from '@/sections/AboutSection'
import ExpertiseSection from '@/sections/ExpertiseSection'
import MarketIntelligenceSection from '@/sections/MarketIntelligenceSection'
import PerformanceSection from '@/sections/PerformanceSection'
import TrustBandSection from '@/sections/TrustBandSection'
import FAQSection from '@/sections/FAQSection'
import CTABannerSection from '@/sections/CTABannerSection'

function Home() {
  useLenis();

  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <PartnersMarquee />
        <AboutSection />
        <ExpertiseSection />
        <MarketIntelligenceSection />
        <PerformanceSection />
        <TrustBandSection />
        <FAQSection />
        <CTABannerSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}
