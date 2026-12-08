import { useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageShell from '../components/PageShell'
import { contact, whatsappLink } from '../data/content'

const enquiryTypes = [
  'IT Services',
  'Job Support / Engineer Support',
  'MSP Staffing & Technical Resources',
  'AI & Automation',
  'Website Development',
  'CRM / ERP / HRMS',
  'Technical Resources',
  'Training & Courses',
  'Institutional Collaboration',
  'Other',
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  enquiryType: '',
  subject: '',
  message: '',
}

export default function ContactPage() {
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
      `Enquiry type: ${form.enquiryType}`,
      `Subject: ${form.subject}`,
      `Phone: ${form.phone}`,
      `Company: ${form.company || 'N/A'}`,
      '',
      form.message,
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
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to send message')
      setSubmitted(true)
      setForm(initialForm)
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try WhatsApp or email.')
    } finally {
      setSending(false)
    }
  }

  const info = [
    { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/-/g, '')}` },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: whatsappLink, external: true },
    { icon: MapPin, label: 'Address', value: contact.address },
    { icon: Clock, label: 'Business hours', value: contact.hours },
  ]

  return (
    <PageShell
      title="Contact"
      path="/contact"
      eyebrow="Get in touch"
      heroTitle="Let’s discuss your project, support or training needs"
      description="Reach Zyntech AI Labs for IT services, Job Support, AI solutions, software projects or TechLaunch training."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          {info.map((item) => {
            const Icon = item.icon
            const body = (
              <>
                <Icon className="mt-0.5 shrink-0 text-accent-bright" size={16} />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-muted">{item.label}</p>
                  <p className="text-sm text-foreground">{item.value}</p>
                </div>
              </>
            )
            const className = 'card-surface flex items-start gap-3 p-4'
            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className={`${className} transition hover:border-accent/40`}
                >
                  {body}
                </a>
              )
            }
            return (
              <div key={item.label} className={className}>
                {body}
              </div>
            )
          })}
        </div>

        <div className="card-surface p-5 sm:p-7 lg:col-span-3">
          {submitted ? (
            <div className="py-10 text-center">
              <h2 className="text-xl font-semibold text-foreground">Message sent</h2>
              <p className="mt-2 text-sm text-muted">
                Thanks for reaching out. We usually reply within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 text-sm font-semibold text-accent-bright hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              {[
                { id: 'name', label: 'Full Name', required: true },
                { id: 'email', label: 'Email Address', type: 'email', required: true },
                { id: 'phone', label: 'Phone Number', required: true },
                { id: 'company', label: 'Company / Organization (optional)' },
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
                <label htmlFor="enquiryType" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Enquiry Type
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  required
                  value={form.enquiryType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50"
                >
                  <option value="">Select enquiry type</option>
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-foreground-secondary">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {error ? (
                <p className="sm:col-span-2 text-sm text-red-500" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary" disabled={sending}>
                  {sending ? 'Sending…' : 'Send message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  )
}
