import { Navbar } from './components/nav/Navbar'
import { Footer } from './components/footer/Footer'
import { Hero } from './sections/Hero'
import { Collection } from './sections/Collection'
import { Features } from './sections/Features'
import { Display } from './sections/Display'
import { Performance } from './sections/Performance'
import { Craftsmanship } from './sections/Craftsmanship'
import { Technology } from './sections/Technology'
import { Comparison } from './sections/Comparison'
import { Customizer } from './sections/Customizer'
import { Purchase } from './sections/Purchase'
import { About } from './sections/About'
import { Contact } from './sections/Contact'

export function VeritasApp() {
  return (
    <main className="relative min-h-screen bg-obsidian text-ivory antialiased">
      <Navbar />
      <Hero />
      <Collection />
      <Features />
      <Display />
      <Performance />
      <Craftsmanship />
      <Technology />
      <Comparison />
      <Customizer />
      <Purchase />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
