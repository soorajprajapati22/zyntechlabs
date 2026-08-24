import { Link } from 'react-router-dom'

import { ChevronRight } from 'lucide-react'

import { aboutCards, brand, introImage, values } from '../data/content'

import AnimatedSection from './ui/AnimatedSection'

import ResponsiveImage from './ui/ResponsiveImage'

import SectionHeading from './ui/SectionHeading'



export default function Intro() {

  return (

    <section id="about" className="section-pad">

      <div className="section-wrap">

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <SectionHeading

            eyebrow="Who we are"

            title="An AI-powered technology ecosystem"

            description={brand.description}

            align="left"

          />



          <AnimatedSection delay={0.05} variant="slideRight">

            <ResponsiveImage

              src={introImage.src}

              alt={introImage.alt}

              aspectRatio="aspect-[16/10] sm:aspect-[5/3]"

              sizes="(max-width: 1024px) 100vw, 45vw"

              className="rounded-2xl border border-glass-border shadow-lg sm:rounded-3xl"

            />

          </AnimatedSection>

        </div>



        <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-2">

          {aboutCards.map((card, index) => (

            <AnimatedSection

              key={card.id}

              delay={index === 0 ? 0.05 : 0.1}

              variant={index === 0 ? 'slideLeft' : 'slideRight'}

            >

              <Link

                to={`/about/${card.id}`}

                className="card-surface group block w-full overflow-hidden text-left"

              >

                {card.image && (

                  <ResponsiveImage

                    src={card.image}

                    alt={card.imageAlt}

                    aspectRatio="aspect-[16/9]"

                    sizes="(max-width: 768px) 100vw, 50vw"

                    className="rounded-none border-0"

                  />

                )}

                <div className="p-4 sm:p-7">

                  <div className="flex items-start justify-between gap-2">

                    <h3

                      className={`text-base font-semibold sm:text-lg ${

                        card.accent === 'violet' ? 'text-violet' : 'text-accent-bright'

                      }`}

                    >

                      {card.title}

                    </h3>

                    <ChevronRight

                      size={16}

                      className="mt-0.5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent-bright"

                    />

                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary sm:mt-3">

                    {card.description}

                  </p>

                  <span className="link-more">Open details</span>

                </div>

              </Link>

            </AnimatedSection>

          ))}

        </div>



        <AnimatedSection className="mt-6 sm:mt-8" delay={0.12} variant="scaleIn">

          <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted sm:mb-4 sm:text-sm">

            Core values

          </p>

          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">

            {values.map((value) => (

              <Link

                key={value.id}

                to={`/values/${value.id}`}

                className="rounded-full border border-glass-border bg-glass px-3 py-1 text-xs text-foreground-secondary transition hover:border-accent/40 hover:text-foreground sm:px-4 sm:py-1.5 sm:text-sm"

              >

                {value.title}

              </Link>

            ))}

          </div>

        </AnimatedSection>

      </div>

    </section>

  )

}


