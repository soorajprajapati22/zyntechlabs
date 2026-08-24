import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { brand, navLinks } from '../data/content'
import ThemeToggle from './ThemeToggle'

function sectionPath(hash) {
  return `/${hash}`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open || !onHome
          ? 'glass border-b border-glass-border shadow-lg shadow-nav-shadow'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-wrap flex h-14 items-center justify-between sm:h-16">
        <Link to="/" className="group flex min-w-0 items-center gap-2" onClick={close}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-violet text-xs font-bold text-white shadow-md shadow-accent/25 sm:h-9 sm:w-9 sm:rounded-xl sm:text-sm">
            Z
          </span>
          <span className="truncate text-sm font-bold tracking-tight text-foreground sm:text-base">
            <span className="sm:hidden">Zyntech</span>
            <span className="hidden sm:inline">{brand.name}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={sectionPath(link.href)}
                className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground-secondary transition hover:bg-glass hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Link to="/#contact" className="btn-primary hidden !px-4 !py-2 text-xs lg:inline-flex">
            Book Consultation
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-1.5 text-foreground hover:bg-glass lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-glass-border bg-surface/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-0.5 px-3 py-3 sm:px-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={sectionPath(link.href)}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-glass hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1.5">
                <Link
                  to="/#contact"
                  onClick={close}
                  className="btn-primary w-full !py-2.5 text-xs"
                >
                  Book Consultation
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
