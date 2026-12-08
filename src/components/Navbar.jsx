import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { mainNav } from '../data/navigation'
import BrandLogo from './BrandLogo'
import ThemeToggle from './ThemeToggle'

function linkClass({ isActive }) {
  return `rounded-lg px-2 py-1.5 text-[13px] font-medium transition xl:px-2.5 ${
    isActive
      ? 'bg-glass text-foreground'
      : 'text-foreground-secondary hover:bg-glass hover:text-foreground'
  }`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const dropdownRef = useRef(null)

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

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open || !onHome
          ? 'glass border-b border-glass-border shadow-lg shadow-nav-shadow'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-wrap flex h-14 items-center justify-between gap-3 sm:h-16">
        <Link to="/" className="group flex min-w-0 shrink-0 items-center" onClick={close}>
          <BrandLogo />
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {mainNav.map((item) => {
            if (item.type === 'dropdown') {
              return (
                <li key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[13px] font-medium transition xl:px-2.5 ${
                      pathname.startsWith('/services')
                        ? 'bg-glass text-foreground'
                        : 'text-foreground-secondary hover:bg-glass hover:text-foreground'
                    }`}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {item.label}
                    <ChevronDown size={14} className={`transition ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="absolute left-0 top-full z-50 mt-2 w-[22rem] overflow-hidden rounded-2xl border border-glass-border bg-surface/95 p-2 shadow-xl backdrop-blur-xl"
                      >
                        <Link
                          to="/services"
                          onClick={() => setServicesOpen(false)}
                          className="mb-1 block rounded-xl px-3 py-2 text-xs font-semibold text-accent-bright hover:bg-glass"
                        >
                          View all services
                        </Link>
                        <div className="max-h-[70vh] overflow-y-auto">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              to={child.href}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-xl px-3 py-2 text-sm text-foreground-secondary transition hover:bg-glass hover:text-foreground"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            }

            return (
              <li key={item.href}>
                <NavLink to={item.href} end={item.href === '/'} className={linkClass}>
                  {item.shortLabel || item.label}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Link to="/contact" className="btn-primary hidden !px-4 !py-2 text-xs lg:inline-flex">
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-1.5 text-foreground hover:bg-glass xl:hidden"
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
            className="max-h-[80vh] overflow-y-auto border-t border-glass-border bg-surface/95 backdrop-blur-xl xl:hidden"
          >
            <ul className="flex flex-col gap-0.5 px-3 py-3 sm:px-4">
              {mainNav.map((item) => {
                if (item.type === 'dropdown') {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-glass hover:text-foreground"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition ${mobileServicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <ul className="mb-2 ml-2 space-y-0.5 border-l border-glass-border pl-3">
                          <li>
                            <Link
                              to="/services"
                              onClick={close}
                              className="block rounded-lg px-3 py-2 text-sm font-semibold text-accent-bright"
                            >
                              View all services
                            </Link>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                to={child.href}
                                onClick={close}
                                className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-glass hover:text-foreground"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                }

                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={close}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-glass hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
              <li className="pt-1.5">
                <Link to="/contact" onClick={close} className="btn-primary w-full !py-2.5 text-xs">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
