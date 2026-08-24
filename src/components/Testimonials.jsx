import { Quote } from 'lucide-react'

import { testimonials } from '../data/content'

import AnimatedSection from './ui/AnimatedSection'

import SectionHeading from './ui/SectionHeading'



export default function Testimonials() {

  return (

    <section id="testimonials" className="section-pad bg-surface-raised/50">

      <div className="section-wrap">

        <SectionHeading

          eyebrow="Testimonials"

          title="Trusted by businesses and learners"

          description="Real feedback from clients and academy graduates who partnered with ZyntechAILabs."

        />



        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item, index) => (

            <AnimatedSection

              key={item.name}

              delay={index * 0.08}

              variant="scaleIn"

              className="card-surface flex h-full min-w-0 flex-col p-4 sm:p-6"

            >

              <Quote className="mb-2 text-accent-bright/70 sm:mb-3" size={22} />

              <p className="flex-1 text-sm leading-relaxed text-foreground-secondary">

                &ldquo;{item.quote}&rdquo;

              </p>

              <div className="mt-4 flex items-center gap-2.5 border-t border-glass-border pt-3 sm:mt-5 sm:gap-3 sm:pt-4">

                {item.image ? (

                  <img

                    src={item.image}

                    alt={item.imageAlt}

                    loading="lazy"

                    decoding="async"

                    className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-accent/30 sm:h-11 sm:w-11"

                  />

                ) : (

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet text-xs font-bold text-white sm:h-11 sm:w-11 sm:text-sm">

                    {item.initials}

                  </div>

                )}

                <div className="min-w-0">

                  <p className="truncate text-sm font-semibold text-foreground sm:text-base">

                    {item.name}

                  </p>

                  <p className="truncate text-[11px] text-muted sm:text-sm">

                    {item.role}, {item.company}

                  </p>

                </div>

              </div>

            </AnimatedSection>

          ))}

        </div>

      </div>

    </section>

  )

}


