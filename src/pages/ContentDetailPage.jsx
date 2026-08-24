import { Navigate, useParams } from 'react-router-dom'
import {
  Brain,
  Cloud,
  Cpu,
  Globe,
  Globe2,
  GraduationCap,
  Headphones,
  Layers,
  LayoutDashboard,
  Link2,
  Megaphone,
  Network,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Wallet,
  Workflow,
  Eye,
} from 'lucide-react'
import { aboutCards, projects, services, values, whyUs } from '../data/content'
import DetailPageLayout from '../components/DetailPageLayout'
import Seo from '../components/Seo'

const serviceIcons = {
  Brain,
  LayoutDashboard,
  Globe,
  Smartphone,
  Cloud,
  Network,
  Workflow,
  Shield,
  Megaphone,
  GraduationCap,
}

const whyUsIcons = {
  Sparkles,
  Users,
  Link2,
  Wallet,
  Cpu,
  Layers,
  Headphones,
  Globe2,
}

const aboutIcons = {
  mission: Target,
  vision: Eye,
}

const catalogs = {
  about: {
    items: aboutCards,
    backTo: '/#about',
    backLabel: 'Back to who we are',
    allLabel: 'Who we are',
    relatedLabel: 'More about us',
    relatedBasePath: '/about',
    overviewTitle: 'In detail',
    highlightsTitle: 'What this means',
    fallback: '/#about',
  },
  values: {
    items: values,
    backTo: '/#about',
    backLabel: 'Back to core values',
    allLabel: 'All core values',
    relatedLabel: 'Other core values',
    relatedBasePath: '/values',
    overviewTitle: 'In detail',
    highlightsTitle: 'How we live this value',
    fallback: '/#about',
  },
  'why-us': {
    items: whyUs,
    backTo: '/#why-us',
    backLabel: 'Back to why choose us',
    allLabel: 'Why choose us',
    relatedLabel: 'More reasons',
    relatedBasePath: '/why-us',
    overviewTitle: 'In detail',
    highlightsTitle: 'Why it matters',
    fallback: '/#why-us',
  },
  services: {
    items: services,
    backTo: '/#services',
    backLabel: 'Back to services',
    allLabel: 'All services',
    relatedLabel: 'More services',
    relatedBasePath: '/services',
    overviewTitle: 'Overview',
    highlightsTitle: 'What we deliver',
    fallback: '/#services',
  },
  projects: {
    items: projects,
    backTo: '/#projects',
    backLabel: 'Back to featured work',
    allLabel: 'All projects',
    relatedLabel: 'More featured work',
    relatedBasePath: '/projects',
    overviewTitle: 'Project details',
    highlightsTitle: 'Key highlights',
    fallback: '/#projects',
  },
}

function resolveIcon(type, item) {
  if (type === 'services') {
    const Icon = serviceIcons[item.icon]
    return Icon ? <Icon size={22} strokeWidth={1.75} /> : null
  }
  if (type === 'why-us') {
    const Icon = whyUsIcons[item.icon]
    return Icon ? <Icon size={22} strokeWidth={1.75} /> : null
  }
  if (type === 'about') {
    const Icon = aboutIcons[item.id] || Target
    return <Icon size={22} strokeWidth={1.75} />
  }
  return null
}

export default function ContentDetailPage({ type: typeProp }) {
  const { id, type: typeParam } = useParams()
  const type = typeProp || typeParam
  const catalog = catalogs[type]

  if (!catalog) {
    return <Navigate to="/" replace />
  }

  const item = catalog.items.find((entry) => entry.id === id)

  if (!item) {
    return <Navigate to={catalog.fallback} replace />
  }

  const related = catalog.items.filter((entry) => entry.id !== item.id).slice(0, 4)
  const pageDescription =
    item.description || item.summary || item.overview || brandFallbackDescription(item)

  return (
    <>
      <Seo
        title={item.title}
        description={pageDescription}
        path={`/${type}/${item.id}`}
        image={item.image}
      />
      <DetailPageLayout
        item={item}
        backTo={catalog.backTo}
        backLabel={catalog.backLabel}
        allLabel={catalog.allLabel}
        related={related}
        relatedBasePath={catalog.relatedBasePath}
        relatedLabel={catalog.relatedLabel}
        overviewTitle={catalog.overviewTitle}
        highlightsTitle={catalog.highlightsTitle}
        icon={resolveIcon(type, item)}
      />
    </>
  )
}

function brandFallbackDescription(item) {
  return `${item.title} — ZyntechAILabs AI software, development services, and technology education.`
}
