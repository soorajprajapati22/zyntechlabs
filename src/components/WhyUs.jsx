import {
  Briefcase,
  Cpu,
  Headphones,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'
import { whyChooseUs } from '../data/homeContent'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

const icons = {
  Cpu,
  Wrench,
  Briefcase,
  Headset: Headphones,
  Sparkles,
  Users,
}

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-surface-raised/50">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Why Choose Zyntech AI Labs"
          title="Genuine strengths we bring to every engagement"
          description="We highlight practical capabilities — not unsupported statistics, certifications or invented client claims."
        />

        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[item.icon]
            return (
              <AnimatedSection key={item.id} delay={staggerDelay(index, 0.05)} variant="fadeUp">
                <div className="h-full min-w-0 rounded-xl border border-glass-border bg-surface-card/60 p-4 sm:rounded-2xl sm:p-5">
                  <div className="mb-2.5 text-violet sm:mb-3">
                    {Icon ? <Icon size={20} strokeWidth={1.75} /> : null}
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
