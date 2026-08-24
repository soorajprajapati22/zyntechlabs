import { motion, useReducedMotion } from 'framer-motion'
import { useIsCompact } from '../../hooks/useMediaQuery'
import { getVariants, scrollEase, scrollViewport } from '../../lib/motion'

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  as = 'div',
  variant = 'fadeUp',
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const compact = useIsCompact()
  const Component = motion[as] || motion.div
  const variants = getVariants(compact)
  // Shorter delays on phone/tablet so grids don't feel stuck
  const resolvedDelay = compact ? Math.min(delay, 0.22) : delay

  if (reduceMotion) {
    const Tag = as === 'div' ? 'div' : as
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    )
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={scrollViewport}
      variants={variants[variant] || variants.fadeUp}
      transition={{
        duration: compact ? 0.5 : 0.65,
        ease: scrollEase,
        delay: resolvedDelay,
      }}
      style={{ willChange: 'transform, opacity' }}
      {...props}
    >
      {children}
    </Component>
  )
}
