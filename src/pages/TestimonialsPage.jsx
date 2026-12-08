import PageShell from '../components/PageShell'
import { testimonials } from '../data/content'
import ResponsiveImage from '../components/ui/ResponsiveImage'

export default function TestimonialsPage() {
  return (
    <PageShell
      title="Testimonials"
      path="/testimonials"
      eyebrow="Feedback"
      heroTitle="What clients and learners say"
      description="Selected feedback from people who worked with Zyntech AI Labs. We only publish testimonials we have permission to share."
      primaryCta={{ label: 'Start a Conversation', href: '/contact' }}
      secondaryCta={{ label: 'View Projects', href: '/projects' }}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="card-surface flex flex-col p-5">
            <p className="flex-1 text-sm leading-relaxed text-muted">“{item.quote}”</p>
            <div className="mt-5 flex items-center gap-3">
              {item.image ? (
                <ResponsiveImage
                  src={item.image}
                  alt={item.imageAlt || item.name}
                  aspectRatio="aspect-square"
                  className="h-11 w-11 overflow-hidden rounded-full"
                  sizes="44px"
                />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent-bright">
                  {item.initials}
                </span>
              )}
              <div>
                <p className="text-sm font-semibold text-foreground">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
