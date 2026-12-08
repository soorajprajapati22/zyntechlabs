import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { contact, whatsappLink } from '../data/content'

const offerings = [
  'Remote Engineer Support',
  'Technical Job Support',
  'IT Operations Assistance',
  'Project-Based Technical Assistance',
  'Application and Software Support',
  'System Administration Support',
  'Network and Infrastructure Support',
  'Cloud and Microsoft 365 Support',
  'Automation and Scripting Assistance',
  'Technical Documentation and Handover',
  'Troubleshooting and Issue Resolution',
  'Technical Implementation Assistance',
]

const domains = [
  {
    title: 'IT Support',
    items: ['Service desk', 'Troubleshooting', 'System administration', 'Windows / Linux support'],
  },
  {
    title: 'NOC & Networking',
    items: ['Network monitoring', 'Diagnostics', 'Incident investigation', 'Infrastructure support'],
  },
  {
    title: 'Cloud & Microsoft 365',
    items: ['M365 administration', 'Cloud configuration', 'Teams / SharePoint', 'User support'],
  },
  {
    title: 'RMM & MSP Tools',
    items: ['Remote monitoring', 'Endpoint management', 'Patch workflows', 'Device health checks'],
  },
  {
    title: 'Programming & Software',
    items: ['Python', 'Java', 'Development support', 'Automation scripts'],
  },
  {
    title: 'Web Development',
    items: ['HTML / CSS / JavaScript', 'React', 'Web app support', 'Website troubleshooting'],
  },
  {
    title: 'AI & Automation',
    items: ['AI tools', 'Workflow automation', 'Scripting', 'AI integrations'],
  },
  {
    title: 'Cybersecurity',
    items: ['Endpoint support', 'Security configuration checks', 'Monitoring assistance'],
  },
  {
    title: 'Database & Applications',
    items: ['Application troubleshooting', 'Basic DB support', 'Configuration assistance'],
  },
  {
    title: 'DevOps & Cloud Ops',
    items: ['Deployment assistance', 'Git / CI-CD fundamentals', 'Environment configuration'],
  },
]

const steps = [
  {
    title: 'Requirement Discussion',
    text: 'You explain the technical requirement, project, task or challenge.',
  },
  {
    title: 'Resource Matching',
    text: 'We identify an appropriate technical resource based on skills and experience.',
  },
  {
    title: 'Remote Collaboration',
    text: 'Support is provided through approved remote tools, screen sharing and meetings.',
  },
  {
    title: 'Technical Assistance',
    text: 'The engineer assists with troubleshooting, implementation, configuration or project work as agreed.',
  },
  {
    title: 'Documentation & Handover',
    text: 'Work updates, documentation and handover information are shared as agreed.',
  },
]

const engagementModels = [
  'Hourly technical support',
  'Weekly support packages',
  'Monthly engineer support',
  'Project-based assistance',
  'Dedicated remote technical resources',
]

const supportTypes = [
  'Job Support',
  'Remote Engineer Support',
  'Project-Based Technical Assistance',
  'IT Operations Support',
  'Technical Troubleshooting',
  'Dedicated Engineer Requirement',
  'Other',
]

const engagementOptions = ['Hourly', 'Weekly', 'Monthly', 'Project-Based', 'To Be Discussed']

const domainOptions = domains.map((d) => d.title)

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  domain: '',
  supportType: '',
  experienceLevel: '',
  engagement: '',
  requirements: '',
  startDate: '',
}

export default function JobSupportPage() {
  const [form, setForm] = useState(initialForm)
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)

    const message = [
      'Job Support / Engineer Support enquiry',
      `Company: ${form.company || 'N/A'}`,
      `Domain: ${form.domain}`,
      `Support type: ${form.supportType}`,
      `Experience level: ${form.experienceLevel || 'N/A'}`,
      `Engagement: ${form.engagement}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Expected start: ${form.startDate || 'N/A'}`,
      '',
      form.requirements,
    ].join('\n')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to send enquiry')
      setSubmitted(true)
      setForm(initialForm)
    } catch (err) {
      setError(
        err.message ||
          `Could not send the form. Please WhatsApp us at ${contact.phone} or email ${contact.email}.`,
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <PageShell
      title="Job Support / Engineer Support"
      path="/job-support"
      eyebrow="Remote technical assistance"
      heroTitle="Expert Technical Support. Practical Guidance. Real-World Solutions."
      description="Zyntech AI Labs provides remote engineer support and technical job assistance to professionals and businesses for real-world technical tasks, troubleshooting, project activities, configuration, documentation and handovers."
      primaryCta={{ label: 'Request Job Support', href: '#job-support-form' }}
      secondaryCta={{ label: 'Discuss Your Requirements', href: '/contact' }}
    >
      <section>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">What We Offer</h2>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => (
            <div key={item} className="card-surface px-4 py-3 text-sm text-foreground">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Technical Domains</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain) => (
            <div key={domain.title} className="card-surface p-5">
              <h3 className="font-semibold text-foreground">{domain.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {domain.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">How It Works</h2>
        <ol className="mt-5 grid gap-3 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="card-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-bright">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-5 sm:p-7">
          <h2 className="text-lg font-bold text-foreground">Engagement Models</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {engagementModels.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Pricing and availability are confirmed after understanding your requirement.
          </p>
        </div>
        <div className="card-surface p-5 sm:p-7">
          <h2 className="text-lg font-bold text-foreground">Important positioning</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This is professional remote technical support — collaboration, troubleshooting and
            project-related assistance. It is not recruitment, job placement or guaranteed
            employment. Client authorisation, access permissions and security policies must be
            followed for any system work.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary mt-5 inline-flex"
          >
            WhatsApp {contact.phone}
          </a>
        </div>
      </section>

      <section id="job-support-form" className="mt-12 scroll-mt-24">
        <div className="card-surface p-5 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">Job Support Enquiry</h2>
          <p className="mt-2 text-sm text-muted">
            Tell us what you need. We will respond with next steps.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-5 text-sm text-foreground">
              Thank you. Your Job Support enquiry was sent. Our team will contact you soon.
              <button
                type="button"
                className="mt-3 block font-semibold text-accent-bright hover:underline"
                onClick={() => setSubmitted(false)}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { id: 'name', label: 'Full Name', required: true },
                { id: 'email', label: 'Email Address', type: 'email', required: true },
                { id: 'phone', label: 'WhatsApp / Contact Number', required: true },
                { id: 'company', label: 'Company Name (optional)' },
                { id: 'experienceLevel', label: 'Required Experience Level' },
                { id: 'startDate', label: 'Expected Start Date', type: 'date' },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type || 'text'}
                    required={field.required}
                    value={form[field.id]}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="domain" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Required Technical Domain
                </label>
                <select
                  id="domain"
                  name="domain"
                  required
                  value={form.domain}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50"
                >
                  <option value="">Select domain</option>
                  {domainOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="supportType" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Support Type
                </label>
                <select
                  id="supportType"
                  name="supportType"
                  required
                  value={form.supportType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50"
                >
                  <option value="">Select type</option>
                  {supportTypes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="engagement" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Preferred Engagement Model
                </label>
                <select
                  id="engagement"
                  name="engagement"
                  required
                  value={form.engagement}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50"
                >
                  <option value="">Select model</option>
                  {engagementOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="requirements" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Brief Description of Requirements
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  required
                  rows={5}
                  value={form.requirements}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                  placeholder="Describe the task, tools, timeline and access constraints…"
                />
              </div>

              {error ? (
                <p className="sm:col-span-2 text-sm text-red-500" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary" disabled={sending}>
                  {sending ? 'Sending…' : 'Request Job Support'}
                </button>
                <p className="mt-3 text-xs text-muted">
                  Or email{' '}
                  <a href={`mailto:${contact.email}`} className="text-accent-bright hover:underline">
                    {contact.email}
                  </a>{' '}
                  · Prefer MSP staffing instead?{' '}
                  <Link to="/services/msp-staffing" className="text-accent-bright hover:underline">
                    MSP Staffing
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  )
}
