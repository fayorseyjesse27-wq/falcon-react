import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import StatStrip from './components/StatStrip.jsx'
import Sectors from './components/Sectors.jsx'
import RequestConsole from './components/RequestConsole.jsx'
import Showcase from './components/Showcase.jsx'
import WhyFalcon from './components/WhyFalcon.jsx'
import Guarantee from './components/Guarantee.jsx'
import Testimonials from './components/Testimonials.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="font-body">
      <Nav />
      <Hero />
      <StatStrip />
      <Sectors />
      <Showcase />
      <RequestConsole />
      <WhyFalcon />
      <Guarantee />
      <Testimonials />
      <FinalCta />
      <Footer />
    </div>
  )
}
