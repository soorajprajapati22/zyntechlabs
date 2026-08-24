import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { hero } from '../data/content'

const orbitDots = [
  { color: 'bg-accent shadow-accent/50', duration: 12, radius: 'inset-2' },
  { color: 'bg-violet shadow-violet/50', duration: 16, radius: 'inset-6' },
  { color: 'bg-cyan shadow-cyan/50', duration: 10, radius: 'inset-10' },
]

const floatingTags = [
  { label: 'LLM', position: 'left-0 top-1/4', delay: 0 },
  { label: 'CRM', position: 'right-0 top-1/3', delay: 0.4 },
  { label: 'DevOps', position: 'bottom-1/4 left-2', delay: 0.8 },
]

function phraseSizeClass(phrase) {
  if (phrase.length <= 4) return 'text-6xl sm:text-7xl lg:text-8xl'
  if (phrase.length <= 10) return 'text-4xl sm:text-5xl lg:text-6xl'
  return 'text-2xl sm:text-3xl lg:text-[2rem]'
}

function HeroRotatingText({ phrases, reduceMotion }) {
  const [index, setIndex] = useState(0)
  const phrase = phrases[index] ?? phrases[0]

  useEffect(() => {
    if (reduceMotion || phrases.length <= 1) return undefined

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length)
    }, 2600)

    return () => window.clearInterval(id)
  }, [phrases, reduceMotion])

  return (
    <div
      className="relative flex min-h-[4.5rem] w-full items-center justify-center px-3 sm:min-h-[5.5rem] lg:min-h-[6.5rem]"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={phrase}
          className={`text-gradient absolute text-center font-black leading-none tracking-tight ${phraseSizeClass(phrase)}`}
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.92, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -24, scale: 0.92, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {phrase}
        </motion.span>
      </AnimatePresence>

      {!reduceMotion && (
        <motion.span
          className="absolute bottom-2 right-4 h-5 w-[3px] rounded-full bg-accent-bright sm:bottom-3 sm:right-5 sm:h-6 sm:w-1"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'steps(1)' }}
        />
      )}
    </div>
  )
}

export default function HeroAIVisual({ reduceMotion = false }) {
  const phrases = hero.rotatingPhrases

  return (
    <div className="relative mx-auto flex w-full max-w-sm items-center justify-center sm:max-w-md lg:max-w-lg">
      <div className="relative aspect-square w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[360px]">
        {!reduceMotion && (
          <motion.div
            className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-br from-accent/25 via-violet/15 to-cyan/20 blur-3xl"
            animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {!reduceMotion &&
          orbitDots.map((dot) => (
            <motion.div
              key={dot.duration}
              className={`absolute ${dot.radius} rounded-full`}
              animate={{ rotate: 360 }}
              transition={{ duration: dot.duration, repeat: Infinity, ease: 'linear' }}
            >
              <div
                className={`absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full shadow-lg ${dot.color}`}
              />
            </motion.div>
          ))}

        {!reduceMotion && (
          <>
            <motion.div
              className="absolute inset-3 rounded-full border border-dashed border-accent/35 sm:inset-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-7 rounded-full border border-violet/25 sm:inset-9"
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}

        <div className="absolute inset-0 flex items-center justify-center p-4">
          <motion.div
            className="card-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-glass-border shadow-2xl shadow-accent/15 sm:rounded-3xl"
            animate={reduceMotion ? {} : { scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {!reduceMotion && (
              <motion.div
                className="pointer-events-none absolute inset-x-4 h-px bg-gradient-to-r from-transparent via-cyan/80 to-transparent"
                animate={{ top: ['12%', '88%', '12%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            <HeroRotatingText phrases={phrases} reduceMotion={reduceMotion} />

            <p className="relative z-10 mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted sm:text-xs">
              ZyntechAILabs
            </p>
          </motion.div>
        </div>

        {!reduceMotion &&
          floatingTags.map((tag) => (
            <motion.span
              key={tag.label}
              className={`absolute ${tag.position} rounded-full border border-glass-border bg-glass px-2 py-0.5 text-[10px] font-semibold text-accent-bright backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-xs`}
              animate={{ y: [0, -6, 0], opacity: [0.7, 1, 0.7] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tag.delay,
              }}
            >
              {tag.label}
            </motion.span>
          ))}
      </div>
    </div>
  )
}
