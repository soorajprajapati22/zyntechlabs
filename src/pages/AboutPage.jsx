import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { brand, contact } from '../data/content'

const values = [
  {
    title: 'Innovation',
    text: 'We look for better ways to solve real technical and business problems.',
  },
  {
    title: 'Practical Learning',
    text: 'Training and delivery are grounded in hands-on work, not theory alone.',
  },
  {
    title: 'Transparency',
    text: 'Clear scope, honest timelines and open communication throughout the engagement.',
  },
  {
    title: 'Continuous Improvement',
    text: 'We refine processes, services and learning programs as technology and needs evolve.',
  },
  {
    title: 'Customer Focus',
    text: 'Requirements come first — solutions are shaped around how your team actually works.',
  },
  {
    title: 'Technology Accessibility',
    text: 'We help businesses and individuals adopt technology in a practical, usable way.',
  },
]

const approach = [
  {
    title: 'Understand the requirement',
    text: 'We begin by clarifying goals, constraints, systems and success criteria.',
  },
  {
    title: 'Identify the right technology',
    text: 'We recommend tools and approaches that fit the problem — not the other way around.',
  },
  {
    title: 'Design a practical solution',
    text: 'Plans stay realistic for your environment, skills and operational needs.',
  },
  {
    title: 'Implement and test',
    text: 'Work is delivered in clear steps with validation before wider rollout.',
  },
  {
    title: 'Provide ongoing support',
    text: 'Where needed, we continue with support, documentation and knowledge transfer.',
  },
]

const verticals = [
  {
    title: 'IT & Technology Services',
    href: '/services/rmm-automation',
    items: [
      'Managed IT services',
      'NOC and RMM',
      'Technical resources / MSP staffing',
      'Job Support and Remote Engineer Support',
      'IT consulting',
    ],
  },
  {
    title: 'AI, Software & Automation Solutions',
    href: '/services/ai-automation',
    items: [
      'AI automation',
      'Software and website development',
      'CRM, ERP and HRMS',
      'SaaS solutions',
      'Digital marketing support',
    ],
  },
  {
    title: 'Education & Career Development',
    href: '/techlaunch',
    items: [
      'Technical training',
      'AI education',
      'Practical projects',
      'Placement preparation',
      'Career development & institutional training',
    ],
  },
]

export default function AboutPage() {
  return (
    <PageShell
      title="About Us"
      path="/about"
      eyebrow="About Zyntech AI Labs"
      heroTitle="A technology company built around services, solutions and skills"
      description={brand.longDescription}
      heroDescription="Zyntech AI Labs is a technology-focused company working across IT services, AI solutions, software development, automation, technical resources and education — helping businesses improve operations and helping individuals build future-ready skills."
      primaryCta={{ label: 'Explore What We Do', href: '/services' }}
      secondaryCta={{ label: 'Contact Us', href: '/contact' }}
    >
      <section className="card-surface p-5 sm:p-8">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Company overview</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {brand.longDescription} Based in Mohali, Punjab, we support clients and learners through
          remote-friendly collaboration and structured delivery.
        </p>
        <p className="mt-3 text-sm text-muted">
          Address: {contact.address}
        </p>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-5 sm:p-7">
          <h2 className="text-xl font-bold text-foreground">Mission</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{brand.mission}</p>
        </section>
        <section className="card-surface p-5 sm:p-7">
          <h2 className="text-xl font-bold text-foreground">Vision</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{brand.vision}</p>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Core Values</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="card-surface p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Our Approach</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {approach.map((step, index) => (
            <li key={step.title} className="card-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-bright">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Our Business Verticals</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {verticals.map((vertical) => (
            <div key={vertical.title} className="card-surface flex flex-col p-5">
              <h3 className="font-semibold text-foreground">{vertical.title}</h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm text-muted">
                {vertical.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Link
                to={vertical.href}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-bright"
              >
                Explore
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Need remote engineer help? Visit{' '}
          <Link to="/job-support" className="font-semibold text-accent-bright hover:underline">
            Job Support / Engineer Support
          </Link>
          {' '}or{' '}
          <Link to="/contact" className="font-semibold text-accent-bright hover:underline">
            Contact us
          </Link>
          .
        </p>
      </section>
    </PageShell>
  )
}
