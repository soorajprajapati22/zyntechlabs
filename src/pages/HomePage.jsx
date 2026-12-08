import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import FocusAreas from '../components/FocusAreas'
import Intro from '../components/Intro'
import Services from '../components/Services'
import TechnologyInnovation from '../components/TechnologyInnovation'
import Projects from '../components/Projects'
import TechLaunchPreview from '../components/TechLaunchPreview'
import WhyUs from '../components/WhyUs'
import HomeFinalCta from '../components/HomeFinalCta'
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
      <FocusAreas />
      <Intro />
      <Services />
      <TechnologyInnovation />
      <Projects />
      <TechLaunchPreview />
      <WhyUs />
      <HomeFinalCta />
    </>
  )
}
