import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { brand, introImage } from '../data/content'
import { companyIntro } from '../data/homeContent'
import AnimatedSection from './ui/AnimatedSection'
import ResponsiveImage from './ui/ResponsiveImage'
import SectionHeading from './ui/SectionHeading'

export default function Intro() {
  return (
    <section id="about" className="section-pad">
      <div className="section-wrap">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading
              eyebrow={companyIntro.eyebrow}
              title={companyIntro.title}
              description={companyIntro.description}
              align="left"
            />
            <AnimatedSection delay={0.08} className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link to="/about" className="btn-primary">
                About Zyntech AI Labs
                <ArrowRight size={15} />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore What We Do
              </Link>
            </AnimatedSection>
            <p className="mt-4 text-xs text-muted sm:text-sm">
              {brand.tagline} — IT services, AI solutions and technical education under one brand.
            </p>
          </div>

          <AnimatedSection delay={0.05} variant="slideRight">
            <ResponsiveImage
              src={introImage.src}
              alt={introImage.alt}
              aspectRatio="aspect-[16/10] sm:aspect-[5/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="rounded-2xl border border-glass-border shadow-lg sm:rounded-3xl"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
