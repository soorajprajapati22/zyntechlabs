const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

/**
 * What We Do — 14 service categories (Job Support is a separate top-level page)
 */
export const whatWeDoServices = [
  {
    id: 'rmm-automation',
    title: 'RMM Automation & Management',
    category: 'IT Services',
    description:
      'Remote monitoring and management for business IT environments — endpoints, patches, alerts and infrastructure visibility.',
    details:
      'We help organisations monitor devices, manage endpoints, track system health, automate routine RMM workflows and improve IT visibility so issues are spotted and handled earlier.',
    highlights: [
      'Remote monitoring and endpoint management',
      'System health and patch management',
      'Device monitoring and alert management',
      'RMM automation and remote troubleshooting',
      'IT infrastructure visibility',
    ],
    image: unsplash('photo-1558494949-ef010cbdcc31', 800),
    imageAlt: 'Remote monitoring and IT management dashboard',
  },
  {
    id: 'managed-noc',
    title: 'Managed NOC & IT Operations',
    category: 'IT Services',
    description:
      'Network Operations Center support for infrastructure monitoring, incident escalation and routine IT operations.',
    details:
      'Our NOC-oriented support helps teams monitor networks and servers, investigate alerts, escalate incidents, maintain availability and keep day-to-day IT operations running smoothly.',
    highlights: [
      'Infrastructure, network and server monitoring',
      'Alert investigation and incident escalation',
      'System availability monitoring',
      'Routine IT operations and reporting',
      'Troubleshooting support',
    ],
    image: unsplash('photo-1544197150-b99a580bb7a8', 800),
    imageAlt: 'Network operations and infrastructure monitoring',
  },
  {
    id: 'msp-staffing',
    title: 'MSP Staffing & Technical Resources',
    category: 'IT Services',
    description:
      'Remote technical resources for MSPs and businesses — IT support engineers, NOC resources and project assistance.',
    details:
      'We provide technical resources that support client teams with operational tasks, troubleshooting, system administration, documentation and project requirements through remote coordination.',
    highlights: [
      'Remote IT support engineers and NOC resources',
      'System administration assistance',
      'Technical troubleshooting and operations support',
      'Project-based technical assistance',
      'Documentation and handover support',
    ],
    image: unsplash('photo-1522071820081-009f0129c71c', 800),
    imageAlt: 'Technical team collaborating on IT operations',
  },
  {
    id: 'backup-management',
    title: 'Backup Management & Recovery Support',
    category: 'IT Services',
    description:
      'Backup monitoring, health checks, reporting and recovery planning assistance for business systems.',
    details:
      'We assist with backup configuration, monitoring, health checks, reporting, recovery planning and restoration support. This covers backup management — not a guaranteed disaster recovery SLA unless separately agreed.',
    highlights: [
      'Backup monitoring and configuration assistance',
      'Backup health checks and reporting',
      'Recovery planning support',
      'Data restoration assistance',
      'Backup issue investigation',
    ],
    image: unsplash('photo-1563986768609-322da13575f3', 800),
    imageAlt: 'Data backup and recovery systems',
  },
  {
    id: 'microsoft-365',
    title: 'Microsoft 365 Managed IT',
    category: 'IT Services',
    description:
      'Microsoft 365 administration, licensing, Teams, SharePoint, OneDrive and security configuration support.',
    details:
      'We help businesses administer Microsoft 365 tenants — users and licenses, email, Teams, SharePoint, OneDrive, access controls and workflow automation around Microsoft tools.',
    highlights: [
      'Microsoft 365 administration',
      'User and license management',
      'Email, Teams, SharePoint and OneDrive support',
      'Security and access configuration',
      'Workflow automation',
    ],
    image: unsplash('photo-1611224923853-80b023f02d71', 800),
    imageAlt: 'Microsoft 365 collaboration and productivity tools',
  },
  {
    id: 'it-projects',
    title: 'IT Projects & Consulting',
    category: 'IT Services',
    description:
      'IT infrastructure projects, technical consulting, process improvement and technology implementation support.',
    details:
      'From infrastructure projects to process improvement and documentation, we help plan, coordinate and implement practical IT changes that fit your business.',
    highlights: [
      'IT infrastructure projects',
      'Technical consulting and process improvement',
      'System configuration and documentation',
      'Project coordination',
      'Technology implementation support',
    ],
    image: unsplash('photo-1460925895917-afdab827c52f', 800),
    imageAlt: 'IT project planning and consulting',
  },
  {
    id: 'website-development',
    title: 'Website Development & Maintenance',
    category: 'Digital Solutions',
    description:
      'Business websites, landing pages, web applications, redesigns, maintenance and hosting assistance.',
    details:
      'We build responsive business websites and web applications, redesign existing sites, improve performance, and support deployment and ongoing maintenance. This covers web — not native Android/iOS app development.',
    highlights: [
      'Business websites and landing pages',
      'Responsive web development',
      'Custom web applications',
      'Website redesign and maintenance',
      'Performance, deployment and hosting assistance',
    ],
    image: unsplash('photo-1547658719-da2b51169166', 800),
    imageAlt: 'Responsive website development',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Online Presence',
    category: 'Digital Solutions',
    description:
      'Social media, branding, SEO, content and online presence development to help businesses get found.',
    details:
      'We support digital branding, social media management, website content, SEO foundations, campaign support and business profile optimisation for a stronger online presence.',
    highlights: [
      'Social media management and digital branding',
      'Website content and SEO',
      'Online presence development',
      'Marketing campaign support',
      'Business profile optimisation',
    ],
    image: unsplash('photo-1553877522-43269d4ea984', 800),
    imageAlt: 'Digital marketing and online presence',
  },
  {
    id: 'ai-automation',
    title: 'AI & Workflow Automation',
    category: 'Digital Solutions',
    description:
      'Generative AI, chatbots, AI assistants, agents and business process automation for modern workflows.',
    details:
      'We design AI-powered chatbots, assistants and agents, plus workflow and document automation that reduce repetitive work and improve customer and internal operations.',
    highlights: [
      'Generative AI solutions and AI agents',
      'AI chatbots and assistants',
      'Workflow and business process automation',
      'Email and document processing',
      'Custom AI integrations',
    ],
    image: unsplash('photo-1620712943543-bcc4688e7485', 800),
    imageAlt: 'AI and workflow automation technology',
  },
  {
    id: 'crm',
    title: 'CRM Solutions',
    category: 'Business Software',
    description:
      'CRM implementation, lead and pipeline management, customer workflows and reporting dashboards.',
    details:
      'We help businesses implement and customise CRM systems for lead management, sales pipelines, customer communication automation and clear reporting.',
    highlights: [
      'CRM implementation and customisation',
      'Lead and sales pipeline management',
      'Customer communication automation',
      'Customer management workflows',
      'Reporting and dashboards',
    ],
    image: unsplash('photo-1551288049-bebda4e38f71', 800),
    imageAlt: 'CRM dashboard and customer management',
  },
  {
    id: 'erp',
    title: 'ERP Solutions',
    category: 'Business Software',
    description:
      'ERP-oriented business process, inventory, operations and finance workflow solutions with reporting.',
    details:
      'We support ERP-style solutions covering operations, inventory, finance-related workflows, business reporting and practical integrations tailored to your processes.',
    highlights: [
      'Business process and operations management',
      'Inventory management',
      'Finance-related workflows',
      'Business reporting',
      'ERP customisation and integration',
    ],
    image: unsplash('photo-1454165804606-c3d57bc86b40', 800),
    imageAlt: 'ERP and business operations management',
  },
  {
    id: 'hrms',
    title: 'HRMS Solutions',
    category: 'Business Software',
    description:
      'Employee, attendance, leave and recruitment workflows with HR automation and reporting.',
    details:
      'We deliver HRMS capabilities for employee records, attendance and leave, recruitment workflows, HR automation and reporting that reduce manual HR work.',
    highlights: [
      'Employee and attendance management',
      'Leave management',
      'Recruitment workflows',
      'Employee records and HR automation',
      'HR reporting',
    ],
    image: unsplash('photo-1521737711867-e3b97375f902', 800),
    imageAlt: 'HRMS and employee management systems',
  },
  {
    id: 'saas',
    title: 'SaaS Products & Solutions',
    category: 'Business Software',
    description:
      'Cloud SaaS product development, subscription platforms, custom business apps and product maintenance.',
    details:
      'We build and maintain cloud-based SaaS products and custom business applications — including subscription platforms, integrations and ongoing product support.',
    highlights: [
      'SaaS product development',
      'Cloud-based business solutions',
      'Subscription-based platforms',
      'Custom business applications',
      'Product maintenance and automation',
    ],
    image: unsplash('photo-1519389950473-47ba0277781c', 800),
    imageAlt: 'SaaS product development and cloud software',
  },
  {
    id: 'edtech-solutions',
    title: 'EdTech & Career Development Solutions',
    category: 'Education Services',
    description:
      'Online learning, institutional training, LMS-style solutions and industry-oriented skill programs for organisations.',
    details:
      'For institutions and organisations we deliver education-related technology services — training programs, learning environments and career-oriented collaborations. Individual learners should also explore TechLaunch.',
    highlights: [
      'Online learning and training programs',
      'Learning management solutions',
      'Course development support',
      'Practical learning environments',
      'Institutional training collaborations',
    ],
    image: unsplash('photo-1524178232363-1fb2b075b655', 800),
    imageAlt: 'EdTech and technical training solutions',
  },
]

export function getWhatWeDoService(id) {
  return whatWeDoServices.find((service) => service.id === id)
}
