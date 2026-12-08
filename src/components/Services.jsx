import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { whatWeDoServices } from '../data/whatWeDo'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import ResponsiveImage from './ui/ResponsiveImage'
import SectionHeading from './ui/SectionHeading'

const homeServices = whatWeDoServices.filter((service) =>
  [
    'rmm-automation',
    'msp-staffing',
    'ai-automation',
    'website-development',
    'crm',
    'edtech-solutions',
    'microsoft-365',
    'digital-marketing',
  ].includes(service.id),
)

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="What We Do"
          title="Technology services for business and growth"
          description="Managed IT, remote technical resources, AI automation, software solutions and education — explore the full catalogue under What We Do."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map((service, index) => (
            <AnimatedSection key={service.id} delay={staggerDelay(index)} className="h-full">
              <Link
                to={`/services/${service.id}`}
                className="card-surface group flex h-full flex-col overflow-hidden"
              >
                <ResponsiveImage
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  aspectRatio="aspect-[16/10]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-bright">
                    {service.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{service.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-bright">
                    Learn more
                    <ArrowRight size={12} className="transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/services" className="btn-secondary">
            View all services
          </Link>
          <Link to="/job-support" className="btn-primary">
            Job Support / Engineer Support
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
