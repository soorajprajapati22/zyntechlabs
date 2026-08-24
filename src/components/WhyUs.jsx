import { Link } from 'react-router-dom'
import {
  Cpu,
  Globe2,
  Headphones,
  Layers,
  Link2,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import { whyUs } from '../data/content'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

const icons = {
  Sparkles,
  Users,
  Link2,
  Wallet,
  Cpu,
  Layers,
  Headphones,
  Globe2,
}

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-surface-raised/50">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Why choose us"
          title="Your technology partner for growth and learning"
          description="We combine software engineering, infrastructure, and education so businesses and professionals thrive in the AI era."
        />

        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {whyUs.map((item, index) => {
            const Icon = icons[item.icon]
            return (
              <AnimatedSection
                key={item.id}
                delay={staggerDelay(index, 0.05)}
                variant="fadeUp"
              >
                <Link
                  to={`/why-us/${item.id}`}
                  className="block h-full min-w-0 rounded-xl border border-glass-border bg-surface-card/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-violet/40 sm:rounded-2xl sm:p-5"
                >
                  <div className="mb-2.5 text-violet sm:mb-3">
                    {Icon && <Icon size={20} strokeWidth={1.75} />}
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {item.description}
                  </p>
                  <span className="link-more">Open details</span>
                </Link>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
