import { techStack } from '../data/content'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Technology stack"
          title="Modern tools. Proven platforms."
          description="We build with the technologies that power intelligent products and reliable infrastructure."
        />

        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5">
          {techStack.map((tech, index) => (
            <AnimatedSection
              key={tech}
              delay={staggerDelay(index, 0.025, 0.2)}
              variant="scaleIn"
              className="rounded-lg border border-glass-border bg-gradient-to-b from-glass to-transparent px-2.5 py-1.5 text-[11px] font-medium text-foreground-secondary shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-foreground sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {tech}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
