import { useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { contact, whatsappLink } from '../data/content'
import AnimatedSection from './ui/AnimatedSection'
import SectionHeading from './ui/SectionHeading'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setSubmitted(true)
      setForm(initialForm)
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const infoItems = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us',
      href: whatsappLink,
      external: true,
    },
    { icon: MapPin, label: 'Location', value: contact.address },
    { icon: Clock, label: 'Business hours', value: contact.hours },
  ]

  return (
    <section id="contact" className="section-pad bg-surface-raised/50">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something intelligent"
          description="Start a project, explore courses, or book a free consultation. We respond within one business day."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-8">
          <AnimatedSection
            className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 lg:col-span-2 lg:grid-cols-1 lg:gap-3"
            variant="slideLeft"
          >
            {infoItems.map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <Icon className="mt-0.5 shrink-0 text-accent-bright" size={16} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted sm:text-sm">{item.label}</p>
                    <p className="truncate text-sm text-foreground">{item.value}</p>
                  </div>
                </>
              )

              const className =
                'card-surface flex min-w-0 items-start gap-2.5 p-3 transition hover:border-accent/40 sm:gap-3 sm:p-4'

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className={className}
                  >
                    {content}
                  </a>
                )
              }

              return (
                <div key={item.label} className={className}>
                  {content}
                </div>
              )
            })}
          </AnimatedSection>

          <AnimatedSection
            delay={0.08}
            variant="slideRight"
            className="card-surface min-w-0 p-4 sm:p-7 lg:col-span-3"
          >
            {submitted ? (
              <div className="flex min-h-52 flex-col items-center justify-center text-center sm:min-h-64">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent-bright">
                  <Send size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">Message received</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Thanks for reaching out. We will get back to you within one business day.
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
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-xs font-medium text-foreground-secondary sm:mb-1.5 sm:text-sm"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20 sm:px-4 sm:py-3"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-xs font-medium text-foreground-secondary sm:mb-1.5 sm:text-sm"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20 sm:px-4 sm:py-3"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block text-xs font-medium text-foreground-secondary sm:mb-1.5 sm:text-sm"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full resize-y rounded-xl border border-glass-border bg-input px-3.5 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20 sm:px-4 sm:py-3"
                    placeholder="Tell us about your project or learning goals..."
                  />
                </div>
                {error ? (
                  <p className="text-sm text-red-500" role="alert">
                    {error}
                  </p>
                ) : null}
                <button type="submit" className="btn-primary w-full sm:w-auto" disabled={sending}>
                  {sending ? 'Sending…' : 'Send message'}
                  <Send size={15} />
                </button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
