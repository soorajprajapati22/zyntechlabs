import { Link } from 'react-router-dom'

import {

  Brain,

  Cloud,

  Globe,

  GraduationCap,

  LayoutDashboard,

  Megaphone,

  Network,

  Shield,

  Smartphone,

  Workflow,

} from 'lucide-react'

import { services } from '../data/content'

import { staggerDelay } from '../lib/motion'

import AnimatedSection from './ui/AnimatedSection'

import ResponsiveImage from './ui/ResponsiveImage'

import SectionHeading from './ui/SectionHeading'



const icons = {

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



export default function Services() {

  return (

    <section id="services" className="section-pad bg-surface-raised/50">

      <div className="section-wrap">

        <SectionHeading

          eyebrow="What we do"

          title="Full-stack technology services"

          description="From AI and custom software to cloud, security, marketing, and hands-on education—one trusted partner."

        />



        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

          {services.map((service, index) => {

            const Icon = icons[service.icon]

            return (

              <AnimatedSection

                key={service.id}

                delay={staggerDelay(index, 0.04)}

                variant="scaleIn"

              >

                <Link

                  to={`/services/${service.id}`}

                  className="card-surface group flex h-full min-w-0 flex-col overflow-hidden"

                >

                  {service.image && (

                    <ResponsiveImage

                      src={service.image}

                      alt={service.imageAlt}

                      aspectRatio="aspect-[16/10]"

                      sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"

                      className="rounded-none border-0"

                    />

                  )}

                  <div className="flex flex-1 flex-col p-4 sm:p-5">

                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-violet/20 text-accent-bright sm:mb-4 sm:h-11 sm:w-11 sm:rounded-xl">

                      {Icon && <Icon size={20} strokeWidth={1.75} />}

                    </div>

                    <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">

                      {service.title}

                    </h3>

                    <p className="mt-1.5 line-clamp-3 flex-1 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">

                      {service.description}

                    </p>

                    <span className="link-more">Open details</span>

                  </div>

                </Link>

              </AnimatedSection>

            )

          })}

        </div>

      </div>

    </section>

  )

}


