import logo from '../assets/zyntech-logo.png'
import { brand } from '../data/content'

export default function BrandLogo({ className = 'h-9 w-auto max-w-[11rem] sm:h-10 sm:max-w-[13rem]' }) {
  return (
    <img
      src={logo}
      alt={`${brand.name} — ${brand.tagline}`}
      className={`rounded-xl object-contain ${className}`}
      width={220}
      height={80}
      decoding="async"
    />
  )
}
