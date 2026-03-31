import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Marquee, About, Services } from './components/Sections1'
import { StatsBand, Process, TrustedBy, Reviews } from './components/Sections2'
import { PhotoStrip, FAQ, CTA, Footer } from './components/Sections3'

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <StatsBand />
        <Process />
        <TrustedBy />
        <Reviews />
        <PhotoStrip />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}