import { focusAreas } from '../data/content'
import AnimatedSection from './ui/AnimatedSection'

export default function FocusAreas() {
  return (
    <section className="relative -mt-2 pb-2 sm:-mt-4 sm:pb-4">
      <div className="section-wrap">
        <AnimatedSection>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {focusAreas.map((item) => (
              <span
                key={item.label}
                className="rounded-full border border-glass-border bg-glass px-3 py-1.5 text-[11px] font-medium text-foreground-secondary sm:px-4 sm:py-2 sm:text-sm"
              >
                {item.label}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
