import { technologyFocus } from '../data/homeContent'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

export default function TechnologyInnovation() {
  return (
    <section id="technology" className="section-pad bg-surface-raised/40">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Technology & Innovation"
          title="Built around the technologies that matter today"
          description="We focus on practical adoption of AI, automation, cloud and software — alongside reliable IT operations and remote support."
        />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {technologyFocus.map((item, index) => (
            <AnimatedSection key={item.title} delay={staggerDelay(index, 0.04)}>
              <div className="card-surface h-full p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-foreground sm:text-base">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
