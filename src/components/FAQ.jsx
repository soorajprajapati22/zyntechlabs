import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/content'
import { staggerDelay } from '../lib/motion'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

function FaqItem({ item, open, onToggle, index }) {
  return (
    <AnimatedSection delay={staggerDelay(index, 0.04)} variant="fadeUp">
      <div className="card-surface overflow-hidden">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left sm:gap-4 sm:px-5 sm:py-4"
          aria-expanded={open}
        >
          <span className="text-sm font-medium text-foreground sm:text-base">{item.question}</span>
          <ChevronDown
            size={16}
            className={`shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="border-t border-glass-border px-3.5 py-3 text-sm leading-relaxed text-muted sm:px-5 sm:py-4">
                {item.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-pad">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions"
          description="Quick answers about our services, training, and how we work with clients worldwide."
        />

        <div className="flex flex-col gap-2 sm:gap-3">
          {faqs.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
