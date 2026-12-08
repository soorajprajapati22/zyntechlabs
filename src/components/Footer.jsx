import { Link } from 'react-router-dom'
import { brand, contact } from '../data/content'
import { footerQuickLinks, whatWeDoLinks } from '../data/navigation'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-glass-border bg-surface py-10 sm:py-14">
      <div className="section-wrap grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex">
            <BrandLogo className="h-10 w-auto max-w-[14rem] object-contain sm:h-11 sm:max-w-[16rem]" />
          </Link>
          <p className="mt-3 text-xs font-medium text-accent-bright sm:text-sm">{brand.tagline}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
            Technology-driven IT services, AI automation, software solutions and practical technical
            education.
          </p>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Quick links
          </p>
          <ul className="space-y-2">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm text-muted transition hover:text-foreground">
                  {link.shortLabel || link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
            What We Do
          </p>
          <ul className="space-y-2">
            {whatWeDoLinks.slice(0, 8).map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm text-muted transition hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="text-sm font-semibold text-accent-bright hover:underline">
                View all services
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a href={`tel:${contact.phone.replace(/-/g, '')}`} className="hover:text-foreground">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-foreground">
                {contact.email}
              </a>
            </li>
            <li className="leading-relaxed">{contact.address}</li>
          </ul>
        </div>
      </div>

      <div className="section-wrap mt-8 flex flex-col gap-3 border-t border-glass-border pt-5 text-center text-[11px] text-muted sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-sm">
        <p>
          © {year} {brand.name}. All rights reserved. · {brand.domain}
        </p>
        <div className="flex justify-center gap-4">
          <span className="cursor-default">Privacy Policy</span>
          <span className="cursor-default">Terms & Conditions</span>
        </div>
      </div>
    </footer>
  )
}
