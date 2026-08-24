import { useEffect } from 'react'
import { brand } from '../data/content'

const SITE_URL = `https://${brand.domain}`
const DEFAULT_TITLE = `${brand.name} | AI Software, Web Apps & Technology Education`
const DEFAULT_DESCRIPTION = brand.description

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image,
  type = 'website',
  noindex = false,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${brand.name}`
      : DEFAULT_TITLE
    const url = `${SITE_URL}${path === '/' ? '' : path}`
    const ogImage =
      image ||
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=630&q=80&auto=format&fit=crop'

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertLink('canonical', url)

    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:site_name', brand.name)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)
  }, [title, description, path, image, type, noindex])

  return null
}
