/** Exact main navigation order from website requirements */
export const whatWeDoLinks = [
  { label: 'RMM Automation & Management', href: '/services/rmm-automation' },
  { label: 'Managed NOC & IT Operations', href: '/services/managed-noc' },
  { label: 'MSP Staffing & Technical Resources', href: '/services/msp-staffing' },
  { label: 'Backup Management & Recovery Support', href: '/services/backup-management' },
  { label: 'Microsoft 365 Managed IT', href: '/services/microsoft-365' },
  { label: 'IT Projects & Consulting', href: '/services/it-projects' },
  { label: 'Website Development & Maintenance', href: '/services/website-development' },
  { label: 'Digital Marketing & Online Presence', href: '/services/digital-marketing' },
  { label: 'AI & Workflow Automation', href: '/services/ai-automation' },
  { label: 'CRM Solutions', href: '/services/crm' },
  { label: 'ERP Solutions', href: '/services/erp' },
  { label: 'HRMS Solutions', href: '/services/hrms' },
  { label: 'SaaS Products & Solutions', href: '/services/saas' },
  { label: 'EdTech & Career Development Solutions', href: '/services/edtech-solutions' },
]

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'What We Do', href: '/services', type: 'dropdown', children: whatWeDoLinks },
  { label: 'Job Support / Engineer Support', href: '/job-support', shortLabel: 'Job Support' },
  { label: 'TechLaunch', href: '/techlaunch', shortLabel: 'TechLaunch' },
  { label: 'Projects', href: '/projects' },
  { label: 'Scripts', href: '/scripts' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
]

export const footerQuickLinks = mainNav.filter((item) => item.type !== 'dropdown')
