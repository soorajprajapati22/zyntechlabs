import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'
import AnimatedSection from './ui/AnimatedSection'
import ResponsiveImage from './ui/ResponsiveImage'
import SectionHeading from './ui/SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Projects showcase"
          title="Selected work across AI, software and learning"
          description="Project status is labelled clearly. We do not invent client names or unverified results."
        />

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.06} variant="scaleIn">
              <Link
                to={`/projects/${project.id}`}
                className="card-surface group relative flex h-full flex-col overflow-hidden"
              >
                {project.image ? (
                  <ResponsiveImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectRatio="aspect-video"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-none border-0 transition duration-500 group-hover:scale-[1.02]"
                  />
                ) : null}
                <div className="relative flex flex-1 flex-col p-4 sm:p-6">
                  <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3">
                    <h3 className="text-base font-semibold text-foreground sm:text-xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="mt-0.5 shrink-0 text-muted transition group-hover:text-accent-bright"
                    />
                  </div>
                  <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted sm:line-clamp-none sm:text-base">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                    <span className="rounded-full border border-glass-border px-2 py-0.5 text-[10px] font-semibold text-accent-bright sm:text-xs">
                      {project.status || 'Demo'}
                    </span>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-glass-border bg-glass px-2 py-0.5 text-[10px] font-medium text-foreground-secondary sm:px-2.5 sm:py-1 sm:text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="link-more">View Project</span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/projects" className="btn-secondary">
            View all projects
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
