/** Viewport settings that fire reliably on phone, tablet, and desktop */
export const scrollViewport = {
  once: true,
  amount: 0.08,
  // Expand root so items animate as they approach the screen (mobile-friendly)
  margin: '0px 0px -8% 0px',
}

export const scrollEase = [0.22, 1, 0.36, 1]

/** Cap stagger so long grids still animate quickly on small screens */
export function staggerDelay(index, step = 0.06, max = 0.28) {
  return Math.min(index * step, max)
}

export function getVariants(compact) {
  const y = compact ? 28 : 48
  const x = compact ? 20 : 40
  const scale = compact ? 0.96 : 0.94

  return {
    fadeUp: {
      hidden: { opacity: 0, y },
      visible: { opacity: 1, y: 0 },
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    scaleIn: {
      hidden: { opacity: 0, y: compact ? 20 : 32, scale },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    // On compact screens use vertical motion so overflow-x never clips
    slideLeft: compact
      ? {
          hidden: { opacity: 0, y },
          visible: { opacity: 1, y: 0 },
        }
      : {
          hidden: { opacity: 0, x: -x },
          visible: { opacity: 1, x: 0 },
        },
    slideRight: compact
      ? {
          hidden: { opacity: 0, y },
          visible: { opacity: 1, y: 0 },
        }
      : {
          hidden: { opacity: 0, x },
          visible: { opacity: 1, x: 0 },
        },
  }
}
