import AnimatedSection from './AnimatedSection'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <AnimatedSection
      className={`mb-6 flex w-full max-w-2xl flex-col gap-2 sm:mb-8 sm:gap-2.5 ${alignment}`}
      variant="fadeUp"
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </AnimatedSection>
  )
}
