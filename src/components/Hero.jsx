import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { brand, hero } from '../data/content'
import { useIsCompact } from '../hooks/useMediaQuery'
import { scrollEase } from '../lib/motion'
import HeroAIVisual from './HeroAIVisual'

const buttonStyles = {
  primary: 'btn-primary w-full sm:w-auto',
  secondary: 'btn-secondary w-full sm:w-auto',
  ghost:
    'inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-accent-bright transition hover:bg-accent/10 sm:w-auto sm:px-6 sm:py-3',
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const compact = useIsCompact()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const parallaxDistance = reduceMotion ? 0 : compact ? 36 : 100
  const y = useTransform(scrollYProgress, [0, 1], [0, parallaxDistance])
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, reduceMotion ? 1 : compact ? 0.5 : 0.25],
  )

  const fade = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: compact ? 16 : 28 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: compact ? 0.45 : 0.65,
            delay: compact ? Math.min(delay, 0.15) : delay,
            ease: scrollEase,
          },
        }

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden glow-bg scroll-mt-16 pt-20 pb-10 sm:scroll-mt-20 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />

      {!reduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-16 top-20 h-40 w-40 rounded-full bg-accent/15 blur-3xl sm:h-72 sm:w-72"
            animate={{ y: [0, 18, 0], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -right-12 bottom-8 h-44 w-44 rounded-full bg-violet/15 blur-3xl sm:h-80 sm:w-80"
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      <motion.div style={{ y, opacity }} className="section-wrap relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
            <motion.div {...fade(0)}>
              <span className="eyebrow">{brand.tagline}</span>
            </motion.div>

            <motion.h1
              className="mt-4 text-[1.7rem] font-extrabold leading-tight tracking-tight text-foreground sm:mt-5 sm:text-5xl lg:text-6xl"
              {...fade(0.08)}
            >
              {hero.heading}{' '}
              <span className="text-gradient">{hero.headingSecondary}</span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg lg:mx-0"
              {...fade(0.14)}
            >
              {hero.subheading}
            </motion.p>

            <motion.div
              className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:justify-start"
              {...fade(0.2)}
            >
              {hero.ctas.map((cta) =>
                cta.href.startsWith('#') ? (
                  <a key={cta.label} href={cta.href} className={buttonStyles[cta.variant]}>
                    {cta.label}
                    {cta.variant === 'primary' && <ArrowRight size={15} />}
                  </a>
                ) : (
                  <Link key={cta.label} to={cta.href} className={buttonStyles[cta.variant]}>
                    {cta.label}
                    {cta.variant === 'primary' && <ArrowRight size={15} />}
                  </Link>
                ),
              )}
            </motion.div>
          </div>

          <motion.div
            className="flex justify-center lg:justify-end"
            {...fade(0.12)}
          >
            <HeroAIVisual reduceMotion={reduceMotion} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
