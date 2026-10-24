import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Projects from './components/Projects'
import PlotExplorer from './components/PlotExplorer'
import Owners from './components/Owners'
import Journey from './components/Journey'
import Services from './components/Services'
import Trust from './components/Trust'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FAB from './components/FAB'

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <PlotExplorer />
        <Owners />
        <Journey />
        <Services />
        <Trust />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FAB />
    </div>
  )
}
