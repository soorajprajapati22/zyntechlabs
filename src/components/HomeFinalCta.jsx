import { Link } from 'react-router-dom'
import AnimatedSection from './ui/AnimatedSection'

const actions = [
  { label: 'Discuss a Project', href: '/contact' },
  { label: 'Request Technical Support', href: '/job-support' },
  { label: 'Explore Training', href: '/techlaunch' },
  { label: 'Contact Us', href: '/contact', primary: true },
]

export default function HomeFinalCta() {
  return (
    <section className="section-pad">
      <div className="section-wrap">
        <AnimatedSection className="card-surface overflow-hidden bg-gradient-to-br from-accent/10 via-violet/10 to-transparent p-6 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Ready to talk about your next step?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Whether you need IT services, remote engineer support, AI automation, software delivery
            or technical training — we are here to help.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:flex-wrap">
            {actions.map((action) => (
              <Link
                key={action.label}
                to={action.href}
                className={action.primary ? 'btn-primary' : 'btn-secondary'}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
