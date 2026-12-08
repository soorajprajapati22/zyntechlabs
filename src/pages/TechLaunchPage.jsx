import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

const audiences = [
  'School students',
  'College students',
  'B.Tech, BCA, B.Sc and MCA students',
  'Graduates from technical and non-technical backgrounds',
  'Freshers and job seekers',
  'Working professionals',
  'Individuals looking to transition into IT',
]

const categories = [
  {
    title: 'Artificial Intelligence & Generative AI',
    items: ['Intro to AI', 'Generative AI tools', 'Prompt Engineering', 'AI agents', 'Practical AI projects'],
  },
  {
    title: 'Programming & Software Development',
    items: ['C / C++', 'Python', 'Java', 'DSA', 'OOP', 'Software fundamentals'],
  },
  {
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Backend fundamentals', 'Databases'],
  },
  {
    title: 'Data Science & Machine Learning',
    items: ['Python for Data Science', 'Pandas / NumPy', 'Visualization', 'ML fundamentals'],
  },
  {
    title: 'Cybersecurity & Networking',
    items: ['Networking fundamentals', 'Security concepts', 'Troubleshooting labs', 'System administration'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Cloud fundamentals', 'Deployment', 'Git', 'CI/CD concepts'],
  },
  {
    title: 'IT Support, NOC & Automation',
    items: ['IT support', 'Windows / Linux', 'NOC operations', 'PowerShell / Bash scripting'],
  },
]

const methodology = [
  'Live online classes',
  'Instructor-led sessions',
  'Practical demonstrations',
  'Hands-on exercises',
  'Assignments and assessments',
  'Real-world projects',
  'Mentorship and doubt resolution',
]

const career = [
  'Resume building',
  'LinkedIn profile improvement',
  'GitHub and portfolio development',
  'Interview preparation',
  'Technical interview practice',
  'Communication skills',
  'Career and job search guidance',
  'Placement assistance (not a job guarantee)',
]

export default function TechLaunchPage() {
  return (
    <PageShell
      title="TechLaunch – Learning, Skills & Career Acceleration"
      path="/techlaunch"
      eyebrow="TechLaunch"
      heroTitle="Build Skills. Work on Projects. Prepare for Your Career."
      description="TechLaunch is Zyntech AI Labs’ practical learning and career development initiative focused on technical skills, projects and industry readiness."
      primaryCta={{ label: 'Explore Training', href: '/contact' }}
      secondaryCta={{ label: 'Request a Demo', href: '/contact' }}
    >
      <section>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Who Can Join?</h2>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <div key={item} className="card-surface px-4 py-3 text-sm text-foreground">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Training Categories</h2>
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

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-5 sm:p-7">
          <h2 className="text-lg font-bold text-foreground">Learning Methodology</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {methodology.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="card-surface p-5 sm:p-7">
          <h2 className="text-lg font-bold text-foreground">Placement & Career Preparation</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {career.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Placement assistance does not guarantee employment.
          </p>
        </div>
      </section>

      <section className="mt-12 card-surface p-5 sm:p-7">
        <h2 className="text-lg font-bold text-foreground">Institutional Training</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Colleges, universities and institutions can collaborate with us for technical workshops,
          AI seminars, industry-oriented training, placement preparation, skill development and
          internship-oriented initiatives.
        </p>
        <p className="mt-4 text-sm text-muted">
          For organisation-facing EdTech services, see{' '}
          <Link to="/services/edtech-solutions" className="font-semibold text-accent-bright hover:underline">
            EdTech & Career Development Solutions
          </Link>
          .
        </p>
      </section>
    </PageShell>
  )
}
