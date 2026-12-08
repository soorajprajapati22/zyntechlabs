import PageShell from '../components/PageShell'
import { contact } from '../data/content'

const categories = [
  {
    title: 'Windows Administration',
    items: ['Windows system checks', 'User and system administration', 'System maintenance', 'Configuration automation'],
  },
  {
    title: 'Patch Management & Updates',
    items: ['Windows update checks', 'Patch status reporting', 'Update-related automation', 'Maintenance workflows'],
  },
  {
    title: 'Security & Endpoint Management',
    items: ['Antivirus status checks', 'Endpoint health checks', 'Security configuration checks', 'Basic security reporting'],
  },
  {
    title: 'Network Diagnostics',
    items: ['Connectivity checks', 'DNS troubleshooting', 'Network information collection', 'Network diagnostics'],
  },
  {
    title: 'RMM & IT Automation',
    items: ['Monitoring scripts', 'Device health checks', 'Automated reporting', 'IT operations workflows'],
  },
  {
    title: 'Backup & System Health',
    items: ['Backup status checks', 'Log collection', 'Disk space monitoring', 'System health reporting'],
  },
]

const languages = ['PowerShell', 'Windows Batch', 'Bash']

export default function ScriptsPage() {
  return (
    <PageShell
      title="Scripts"
      path="/scripts"
      eyebrow="Technical library"
      heroTitle="Scripts & automation portfolio"
      description="A technical portfolio of administration, monitoring and automation scripts developed by Zyntech AI Labs. Only reviewed, tested scripts are published — never with customer credentials or private infrastructure details."
      primaryCta={{ label: 'Request Custom Scripts', href: '/contact' }}
      secondaryCta={{ label: 'IT Automation Services', href: '/services/rmm-automation' }}
    >
      <section className="card-surface p-5 sm:p-7">
        <h2 className="text-lg font-bold text-foreground">Supported Languages</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {languages.map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-glass-border bg-glass px-3 py-1 text-sm font-medium text-foreground"
            >
              {lang}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Script Categories</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div key={category.title} className="card-surface p-5">
              <h3 className="font-semibold text-foreground">{category.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {category.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 card-surface p-5 sm:p-7">
        <h2 className="text-lg font-bold text-foreground">Publishing standards</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li>• Only tested scripts are published</li>
          <li>• No customer credentials, private IPs or confidential hostnames</li>
          <li>• Administrator permissions and safety notes are documented where needed</li>
          <li>• Scripts that modify systems include clear warnings</li>
          <li>• Download / copy options appear only after internal review</li>
        </ul>
        <p className="mt-4 text-sm text-muted">
          Need a custom automation script for your environment? Email{' '}
          <a href={`mailto:${contact.email}`} className="font-semibold text-accent-bright hover:underline">
            {contact.email}
          </a>
          .
        </p>
      </section>
    </PageShell>
  )
}
