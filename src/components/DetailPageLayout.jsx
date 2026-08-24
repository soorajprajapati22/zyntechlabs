import { Link } from 'react-router-dom'

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

import AnimatedSection from './ui/AnimatedSection'

import ResponsiveImage from './ui/ResponsiveImage'



export default function DetailPageLayout({

  item,

  backTo,

  backLabel,

  allLabel,

  related = [],

  relatedBasePath,

  relatedLabel = 'Related',

  overviewTitle = 'Overview',

  highlightsTitle = 'Key details',

  icon = null,

}) {

  if (!item) return null



  return (

    <div className="pt-20 pb-10 sm:pt-28 sm:pb-20">

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">

        <AnimatedSection>

          <Link

            to={backTo}

            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-accent-bright"

          >

            <ArrowLeft size={16} />

            {backLabel}

          </Link>

        </AnimatedSection>



        {item.image && (

          <AnimatedSection delay={0.03} className="mt-5 sm:mt-8">

            <ResponsiveImage

              src={item.image}

              alt={item.imageAlt || item.title}

              aspectRatio="aspect-[21/9] sm:aspect-[2.5/1]"

              priority

              sizes="(max-width: 896px) 100vw, 896px"

              className="rounded-xl border border-glass-border shadow-lg sm:rounded-2xl"

            />

          </AnimatedSection>

        )}



        <AnimatedSection delay={0.05} className="mt-5 sm:mt-8">

          {item.category && <span className="eyebrow">{item.category}</span>}

          <div className="mt-3 flex items-start gap-3 sm:mt-4 sm:gap-4">

            {icon && (

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent-bright sm:h-14 sm:w-14 sm:rounded-2xl">

                {icon}

              </div>

            )}

            <div className="min-w-0">

              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">

                {item.title}

              </h1>

              {item.description && (

                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary sm:mt-3 sm:text-lg">

                  {item.description}

                </p>

              )}

              {item.outcome && (

                <p className="mt-3 text-sm font-semibold text-cyan">{item.outcome}</p>

              )}

            </div>

          </div>

        </AnimatedSection>



        <AnimatedSection delay={0.1} className="card-surface mt-6 p-4 sm:mt-10 sm:rounded-3xl sm:p-8">

          {item.details && (

            <>

              <h2 className="text-base font-semibold text-foreground sm:text-lg">{overviewTitle}</h2>

              <p className="mt-2 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">

                {item.details}

              </p>

            </>

          )}



          {item.highlights?.length > 0 && (

            <>

              <h2

                className={`text-base font-semibold text-foreground sm:text-lg ${

                  item.details ? 'mt-5 sm:mt-8' : ''

                }`}

              >

                {highlightsTitle}

              </h2>

              <ul className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">

                {item.highlights.map((point) => (

                  <li

                    key={point}

                    className="flex items-start gap-2.5 text-sm text-foreground-secondary sm:text-base"

                  >

                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-violet" />

                    <span>{point}</span>

                  </li>

                ))}

              </ul>

            </>

          )}



          {item.tags?.length > 0 && (

            <>

              <h2 className="mt-5 text-base font-semibold text-foreground sm:mt-8 sm:text-lg">

                Technologies used

              </h2>

              <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">

                {item.tags.map((tag) => (

                  <span

                    key={tag}

                    className="rounded-md border border-glass-border bg-glass px-2.5 py-1 text-xs font-medium text-foreground-secondary sm:px-3 sm:py-1.5 sm:text-sm"

                  >

                    {tag}

                  </span>

                ))}

              </div>

            </>

          )}



          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">

            <Link to="/#contact" className="btn-primary">

              Talk to us about this

              <ArrowRight size={15} />

            </Link>

            <Link to={backTo} className="btn-secondary">

              {allLabel || backLabel}

            </Link>

          </div>

        </AnimatedSection>



        {related.length > 0 && relatedBasePath && (

          <AnimatedSection delay={0.15} className="mt-10 sm:mt-14">

            <h2 className="mb-3 text-base font-semibold text-foreground sm:mb-5 sm:text-lg">

              {relatedLabel}

            </h2>

            <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">

              {related.map((entry) => (

                <Link

                  key={entry.id}

                  to={`${relatedBasePath}/${entry.id}`}

                  className="card-surface group overflow-hidden"

                >

                  {entry.image && (

                    <ResponsiveImage

                      src={entry.image}

                      alt={entry.imageAlt || entry.title}

                      aspectRatio="aspect-[16/9]"

                      sizes="(max-width: 640px) 100vw, 400px"

                      className="rounded-none border-0"

                    />

                  )}

                  <div className="p-3.5 sm:p-5">

                    <div className="flex items-start justify-between gap-2">

                      <p className="text-sm font-semibold text-foreground group-hover:text-accent-bright sm:text-base">

                        {entry.title}

                      </p>

                      <ArrowUpRight

                        size={16}

                        className="shrink-0 text-muted transition group-hover:text-accent-bright"

                      />

                    </div>

                    {entry.description && (

                      <p className="mt-1.5 line-clamp-2 text-xs text-muted sm:text-sm">

                        {entry.description}

                      </p>

                    )}

                    {entry.outcome && (

                      <p className="mt-2 text-[11px] font-semibold text-cyan sm:text-xs">

                        {entry.outcome}

                      </p>

                    )}

                  </div>

                </Link>

              ))}

            </div>

          </AnimatedSection>

        )}

      </div>

    </div>

  )

}


