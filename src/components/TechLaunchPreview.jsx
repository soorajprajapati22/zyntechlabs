import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

export default function TechLaunchPreview() {
  return (
    <section id="techlaunch" className="section-pad bg-surface-raised/50">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="TechLaunch"
          title="Build skills. Work on projects. Prepare for your career."
          description="Practical technical training, AI learning, hands-on projects and career preparation — for students, freshers and working professionals."
        />
        <AnimatedSection className="mx-auto mt-8 max-w-3xl card-surface p-6 text-center sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-bright">
            <GraduationCap size={22} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Explore AI, programming, web, cloud, cybersecurity, IT support and career acceleration
            programs under TechLaunch — with live classes, projects and placement assistance (not a
            job guarantee).
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            <Link to="/techlaunch" className="btn-primary">
              Explore TechLaunch
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Request a demo
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
