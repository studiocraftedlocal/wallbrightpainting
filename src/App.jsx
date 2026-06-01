import {
  brand,
  faq,
  isRenderable,
  testimonials,
} from './config/business'
import About from './components/About'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import WhyChooseUs from './components/WhyChooseUs'

function App() {
  const colorVariables = {
    '--brand-primary': brand.colors.primary,
    '--brand-primary-dark': brand.colors.primaryDark,
    '--brand-ink': brand.colors.ink,
    '--brand-muted': brand.colors.muted,
    '--brand-white': brand.colors.white,
    '--brand-background': brand.colors.background,
    '--brand-surface': brand.colors.surface,
    '--brand-soft-blue': brand.colors.softBlue,
    '--brand-border': brand.colors.border,
    '--brand-accent': brand.colors.accent,
    '--color-primary': brand.colors.primary,
    '--color-primary-dark': brand.colors.primaryDark,
    '--color-ink': brand.colors.ink,
    '--color-muted': brand.colors.muted,
    '--color-white': brand.colors.white,
    '--color-bg': brand.colors.background,
    '--color-surface': brand.colors.surface,
    '--color-soft-blue': brand.colors.softBlue,
    '--color-border': brand.colors.border,
    '--color-accent': brand.colors.accent,
  }

  return (
    <div style={colorVariables}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        {isRenderable(testimonials.items) && <Testimonials />}
        <Contact />
        {isRenderable(faq.items) && <Faq />}
      </main>
      <Footer />
    </div>
  )
}

export default App
