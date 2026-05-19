import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LeaderSection from './components/LeaderSection'
import VikasCards from './components/VikasCards'
import NumbersSection from './components/NumbersSection'
import SocialPosts from './components/SocialPosts'
import YojanaList from './components/YojanaList'
import MobileMockup from './components/MobileMockup'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import WhatsAppFAB from './components/Footer'

export default function App() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <LeaderSection />
      <VikasCards />
      <NumbersSection />
      <SocialPosts />
      <YojanaList />
      <MobileMockup />
      <ContactSection />
      <Footer />
    </div>
  )
}