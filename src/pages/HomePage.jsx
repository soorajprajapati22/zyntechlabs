import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Intro from '../components/Intro'
import Services from '../components/Services'
import Projects from '../components/Projects'
import WhyUs from '../components/WhyUs'
import TechStack from '../components/TechStack'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Seo from '../components/Seo'
import { brand } from '../data/content'

export default function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [hash])

  return (
    <>
      <Seo description={brand.description} path="/" />
      <Hero />
      <Stats />
      <Intro />
      <Services />
      <Projects />
      <WhyUs />
      <TechStack />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
