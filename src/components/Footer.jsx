import { Link } from 'react-router-dom'
import { brand, navLinks } from '../data/content'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-glass-border bg-surface py-8 sm:py-12">
      <div className="section-wrap flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex">
            <BrandLogo className="h-10 w-auto max-w-[14rem] object-contain sm:h-11 sm:max-w-[16rem]" />
          </Link>
          <p className="mt-2 text-xs font-medium text-accent-bright sm:mt-3 sm:text-sm">
            {brand.tagline}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">
            AI-powered technology ecosystem for business transformation and hands-on education.
          </p>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted sm:mb-3 sm:text-sm">
            Quick links
          </p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5 sm:gap-x-4 sm:gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={`/${link.href}`}
                  className="text-xs text-muted transition hover:text-foreground sm:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section-wrap mt-6 border-t border-glass-border pt-4 text-center text-[11px] text-muted sm:mt-10 sm:pt-6 sm:text-sm">
        <p>
          © {year} {brand.name}. All rights reserved. · {brand.domain}
        </p>
      </div>
    </footer>
  )
}
