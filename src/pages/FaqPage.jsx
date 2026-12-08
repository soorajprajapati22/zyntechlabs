import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import PageShell from '../components/PageShell'
import { Link } from 'react-router-dom'

const faqGroups = [
  {
    title: 'General Company Questions',
    items: [
      {
        q: 'What is Zyntech AI Labs?',
        a: 'Zyntech AI Labs is a technology company working across managed IT services, remote engineer support, AI automation, software solutions and practical technical education.',
      },
      {
        q: 'What services does the company provide?',
        a: 'We provide IT operations services (RMM, NOC, MSP staffing, Microsoft 365, backups), Job Support / Engineer Support, AI & automation, websites, CRM/ERP/HRMS/SaaS, digital marketing, and TechLaunch training.',
      },
      {
        q: 'How can a business get started?',
        a: 'Contact us via the Contact page, WhatsApp, or Job Support enquiry form. We discuss requirements first, then propose a practical next step.',
      },
    ],
  },
  {
    title: 'IT Services',
    items: [
      {
        q: 'What is managed IT support?',
        a: 'Ongoing technical support for business systems — monitoring, operations assistance, Microsoft 365 administration, backups and related IT tasks.',
      },
      {
        q: 'What is RMM?',
        a: 'Remote Monitoring and Management — tools and processes to monitor endpoints, apply patches, track health and respond to alerts remotely.',
      },
      {
        q: 'What is NOC support?',
        a: 'Network Operations Center style support focused on infrastructure monitoring, alert investigation, escalation and operational reporting.',
      },
      {
        q: 'Does Zyntech provide remote technical resources?',
        a: 'Yes. Through MSP Staffing and Job Support / Engineer Support we can provide remote technical resources matched to required skills.',
      },
    ],
  },
  {
    title: 'Job Support & Technical Resources',
    items: [
      {
        q: 'What is Job Support at Zyntech AI Labs?',
        a: 'Professional remote technical assistance for tasks, troubleshooting, project work, configuration and knowledge transfer — not job placement or guaranteed employment.',
      },
      {
        q: 'How does remote engineer support work?',
        a: 'We discuss requirements, match a suitable resource, collaborate remotely, assist as agreed, then share documentation and handover updates.',
      },
      {
        q: 'Is support available hourly or monthly?',
        a: 'Yes. Engagement models include hourly, weekly, monthly, project-based and dedicated remote resources after scoping.',
      },
    ],
  },
  {
    title: 'Software & AI Solutions',
    items: [
      {
        q: 'Does Zyntech develop business websites?',
        a: 'Yes — responsive business websites, landing pages, web apps, redesigns and maintenance.',
      },
      {
        q: 'Can Zyntech build custom CRM or ERP solutions?',
        a: 'Yes. We implement and customise CRM, ERP and HRMS workflows for sales, operations and HR needs.',
      },
      {
        q: 'Does Zyntech provide AI automation?',
        a: 'Yes — generative AI, chatbots, assistants, agents and workflow automation tailored to business processes.',
      },
    ],
  },
  {
    title: 'Training & Education',
    items: [
      {
        q: 'Who can join TechLaunch?',
        a: 'Students, graduates, freshers, job seekers, working professionals and career switchers interested in practical IT skills.',
      },
      {
        q: 'Are courses conducted online?',
        a: 'Yes. TechLaunch focuses on live online classes, practical projects and mentorship.',
      },
      {
        q: 'Is placement assistance available?',
        a: 'Yes — resume, interview and career guidance support. Placement assistance does not guarantee a job.',
      },
    ],
  },
  {
    title: 'Projects & Scripts',
    items: [
      {
        q: 'Can visitors view project demonstrations?',
        a: 'Selected projects are listed on the Projects page with clear status labels such as Demo, Prototype or Delivered.',
      },
      {
        q: 'Are scripts available for download?',
        a: 'Scripts are published only after review. Contact us for custom automation or access to approved script materials.',
      },
    ],
  },
]

function FaqItem({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-glass-border last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-foreground">{item.q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open ? <p className="pb-4 text-sm leading-relaxed text-muted">{item.a}</p> : null}
    </div>
  )
}

export default function FaqPage() {
  return (
    <PageShell
      title="FAQ"
      path="/faq"
      eyebrow="Help centre"
      heroTitle="Frequently asked questions"
      description="Answers about Zyntech AI Labs services, Job Support, TechLaunch, projects and how to get started."
      primaryCta={{ label: 'Contact Us', href: '/contact' }}
      secondaryCta={{ label: 'Job Support', href: '/job-support' }}
    >
      <div className="space-y-8">
        {faqGroups.map((group) => (
          <section key={group.title} className="card-surface px-5 sm:px-7">
            <h2 className="pt-5 text-lg font-bold text-foreground">{group.title}</h2>
            <div className="mt-2">
              {group.items.map((item) => (
                <FaqItem key={item.q} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Still have a question? Visit our{' '}
        <Link to="/contact" className="font-semibold text-accent-bright hover:underline">
          Contact page
        </Link>
        .
      </p>
    </PageShell>
  )
}
