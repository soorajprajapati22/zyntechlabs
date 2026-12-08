import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from './ui/AnimatedSection'

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}) {
  return (
    <section className="relative overflow-hidden glow-bg border-b border-glass-border pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="section-wrap relative z-10 max-w-3xl">
        <AnimatedSection>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
          ) : null}
          {(primaryCta || secondaryCta) && (
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              {primaryCta ? (
                primaryCta.href.startsWith('#') ? (
                  <a href={primaryCta.href} className="btn-primary">
                    {primaryCta.label}
                    <ArrowRight size={15} />
                  </a>
                ) : (
                  <Link to={primaryCta.href} className="btn-primary">
                    {primaryCta.label}
                    <ArrowRight size={15} />
                  </Link>
                )
              ) : null}
              {secondaryCta ? (
                <Link to={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  )
}
