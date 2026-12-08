import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import ResponsiveImage from '../components/ui/ResponsiveImage'
import { projects } from '../data/content'

const categories = [
  'AI & Generative AI Projects',
  'AI Automation Projects',
  'Web Development Projects',
  'CRM & Business Solutions',
  'Software Development',
  'IT Automation Projects',
  'Internal Research & Prototypes',
]

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      path="/projects"
      eyebrow="Portfolio"
      heroTitle="Projects that show what we can build"
      description="Selected work across AI, automation, web and business solutions. Prototypes and demos are labelled clearly — we do not invent client results."
      primaryCta={{ label: 'Discuss a Project', href: '/contact' }}
      secondaryCta={{ label: 'View Services', href: '/services' }}
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-glass-border bg-glass px-3 py-1 text-[11px] font-medium text-muted"
          >
            {category}
          </span>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="card-surface overflow-hidden">
            {project.image ? (
              <ResponsiveImage
                src={project.image}
                alt={project.imageAlt || project.title}
                aspectRatio="aspect-[16/10]"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            ) : null}
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-bright">
                  {project.category || 'Featured work'}
                </p>
                <span className="rounded-full border border-glass-border px-2 py-0.5 text-[10px] font-medium text-muted">
                  {project.status || 'Demo'}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold text-foreground">{project.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              {project.tags?.length ? (
                <p className="mt-3 text-xs text-muted">Tech: {project.tags.join(' · ')}</p>
              ) : null}
              <Link
                to={`/projects/${project.id}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-bright"
              >
                View Project <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
