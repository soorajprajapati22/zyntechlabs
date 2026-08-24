import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { stats } from '../data/content'
import { useIsCompact } from '../hooks/useMediaQuery'
import { scrollEase, scrollViewport, staggerDelay } from '../lib/motion'

function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!active) return
    if (reduceMotion) {
      setValue(target)
      return
    }

    let frame
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration, reduceMotion])

  return value
}

function StatItem({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, scrollViewport)
  const value = useCountUp(item.value, inView)
  const reduceMotion = useReducedMotion()
  const compact = useIsCompact()

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: compact ? 18 : 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={scrollViewport}
      transition={{
        delay: staggerDelay(index, compact ? 0.04 : 0.07),
        duration: compact ? 0.4 : 0.5,
        ease: scrollEase,
      }}
      className="card-surface min-w-0 px-2 py-3 text-center sm:px-3 sm:py-4 md:px-4 md:py-5"
    >
      <p className="text-lg font-extrabold tracking-tight text-foreground sm:text-2xl md:text-3xl lg:text-4xl">
        {value}
        <span className="text-accent-bright">{item.suffix}</span>
      </p>
      <p className="mt-0.5 text-[10px] font-medium leading-snug text-muted sm:mt-1 sm:text-xs md:text-sm">
        {item.label}
      </p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section className="relative -mt-4 pb-2 sm:-mt-8 sm:pb-4">
      <div className="section-wrap grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
        {stats.map((item, index) => (
          <StatItem key={item.label} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
