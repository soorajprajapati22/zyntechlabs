import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { whatWeDoServices } from '../data/whatWeDo'

export default function ServicesIndexPage() {
  return (
    <PageShell
      title="What We Do"
      path="/services"
      eyebrow="Services"
      heroTitle="IT, AI, software and education services under one roof"
      description="Explore managed IT, automation, business software, digital solutions and education services from Zyntech AI Labs."
      primaryCta={{ label: 'Request Support', href: '/job-support' }}
      secondaryCta={{ label: 'Contact Us', href: '/contact' }}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whatWeDoServices.map((service) => (
          <Link
            key={service.id}
            to={`/services/${service.id}`}
            className="card-surface group flex flex-col p-5 transition hover:border-accent/40"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-bright">
              {service.category}
            </p>
            <h2 className="mt-2 text-base font-semibold text-foreground">{service.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-bright">
              View service
              <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Need remote engineer support? That is a separate offering —{' '}
        <Link to="/job-support" className="font-semibold text-accent-bright hover:underline">
          Job Support / Engineer Support
        </Link>
        .
      </p>
    </PageShell>
  )
}
