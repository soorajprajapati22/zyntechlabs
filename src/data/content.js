export const brand = {
  name: 'ZyntechAILabs',
  domain: 'zyntechlabs.com',
  tagline: 'Innovate. Automate. Elevate.',
  description:
    'ZyntechAILabs is an AI-first technology company helping businesses automate, grow, and scale through intelligent software solutions while empowering students and professionals with industry-ready technology education.',
  longDescription:
    'At ZyntechAILabs, we believe technology should solve real-world problems. We are a full-service AI and technology company focused on creating intelligent software, automating business operations, developing modern web and mobile applications, and delivering enterprise-grade IT solutions. Alongside our development services, we are building one of the most practical technology learning platforms where students, developers, and professionals can master AI, programming, cloud computing, automation, cybersecurity, and software development through real-world projects.',
  mission:
    'To simplify technology through innovation while making advanced technical education accessible to everyone.',
  vision:
    'To become one of the world\'s leading AI-driven technology companies that transforms businesses and empowers millions through education.',
}

const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const aboutCards = [
  {
    id: 'mission',
    title: 'Mission',
    category: 'Who we are',
    accent: 'accent',
    image: unsplash('photo-1522071820081-009f0129c71c'),
    imageAlt: 'Team collaborating on technology projects',
    description:
      'To simplify technology through innovation while making advanced technical education accessible to everyone.',
    details:
      'We exist to remove complexity from technology. Whether you are launching a product, modernizing operations, or starting a tech career, we turn advanced tools into practical outcomes you can use every day.',
    highlights: [
      'Innovation that solves real business problems',
      'Accessible education for students and professionals',
      'Practical, project-driven delivery',
      'Technology that is simple to adopt and scale',
    ],
  },
  {
    id: 'vision',
    title: 'Vision',
    category: 'Who we are',
    accent: 'violet',
    image: unsplash('photo-1451187580459-43490279c0fa'),
    imageAlt: 'Global digital technology and innovation concept',
    description:
      "To become one of the world's leading AI-driven technology companies that transforms businesses and empowers millions through education.",
    details:
      'We are building an AI-powered technology ecosystem—software, infrastructure, automation, and learning under one roof—so organizations and people can thrive in the AI era.',
    highlights: [
      'Global AI-driven technology leadership',
      'Business transformation at every scale',
      'Education that empowers millions of learners',
      'A single trusted partner for growth and skills',
    ],
  },
]

export const values = [
  {
    id: 'innovation',
    title: 'Innovation',
    category: 'Core value',
    description: 'We push ideas into products that create measurable impact.',
    details:
      'Innovation at ZyntechAILabs means shipping intelligent solutions—not buzzwords. We experiment with AI, modern stacks, and automation to deliver outcomes clients can measure.',
    highlights: [
      'AI-first product thinking',
      'Rapid prototyping and iteration',
      'Creative problem solving for real workflows',
    ],
  },
  {
    id: 'trust',
    title: 'Trust',
    category: 'Core value',
    description: 'Clear communication and reliable delivery you can depend on.',
    details:
      'Trust is built through transparency, secure practices, and keeping commitments. Clients and learners know what to expect at every step.',
    highlights: [
      'Honest timelines and pricing',
      'Secure handling of data and systems',
      'Long-term partnership mindset',
    ],
  },
  {
    id: 'quality',
    title: 'Quality',
    category: 'Core value',
    description: 'Enterprise-grade standards in every line of work we ship.',
    details:
      'From code reviews to infrastructure and training materials, we hold a high bar so solutions stay maintainable, secure, and production-ready.',
    highlights: [
      'Clean, maintainable engineering',
      'Testing and performance focus',
      'Polished user experiences',
    ],
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    category: 'Core value',
    description: 'We grow with technology—and help others do the same.',
    details:
      'Technology moves fast. We invest in learning, mentorship, and hands-on practice so our team and our students stay industry-ready.',
    highlights: [
      'Up-to-date tools and methods',
      'Mentorship and knowledge sharing',
      'Real-world project learning',
    ],
  },
  {
    id: 'customer-success',
    title: 'Customer Success',
    category: 'Core value',
    description: 'Your outcomes define our success.',
    details:
      'We measure success by client results—faster operations, better products, stronger teams—and by learners who land roles and build careers.',
    highlights: [
      'Outcome-focused delivery',
      'Support after launch',
      'Career guidance for students',
    ],
  },
  {
    id: 'integrity',
    title: 'Integrity',
    category: 'Core value',
    description: 'We do the right thing even when it is harder.',
    details:
      'Integrity guides how we advise, price, and deliver. We recommend what is best for your goals, not what is easiest to sell.',
    highlights: [
      'Ethical recommendations',
      'Transparent processes',
      'Respect for people and data',
    ],
  },
  {
    id: 'automation-first',
    title: 'Automation First',
    category: 'Core value',
    description: 'If it can be automated intelligently, we automate it.',
    details:
      'We design workflows, scripts, and AI agents that remove repetitive work so teams focus on high-value decisions and creativity.',
    highlights: [
      'Process automation and RPA',
      'AI agents and integrations',
      'Scalable operational efficiency',
    ],
  },
]

export const hero = {
  heading: 'Build Smarter Businesses with AI.',
  headingSecondary: "Learn Tomorrow's Technology Today.",
  image: unsplash('photo-1677442136019-21780ecad995', 1200),
  imageAlt: 'Artificial intelligence and modern software development',
  subheading:
    'We design intelligent software, automate businesses, develop modern applications, and train the next generation of technology professionals.',
  ctas: [
    { label: 'Start Your Project', href: '#contact', variant: 'primary' },
    { label: 'Explore Courses', href: '#services', variant: 'secondary' },
    { label: 'Book Free Consultation', href: '#contact', variant: 'ghost' },
  ],
  rotatingPhrases: [
    'AI',
    'Automate',
    'Innovate',
    'Build Software',
    'Web & Mobile',
    'Cloud',
    'Cybersecurity',
    'Learn Tech',
    'Scale Up',
  ],
}

export const stats = [
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 500, suffix: '+', label: 'Students Trained' },
  { value: 50, suffix: '+', label: 'Business Clients' },
  { value: 20, suffix: '+', label: 'Technologies' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
]

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Stack', href: '#tech-stack' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    id: 'ai',
    title: 'AI Solutions',
    category: 'What we do',
    description:
      'Custom AI applications, chatbots, agents, LLM integrations, document AI, voice AI, and consulting.',
    details:
      'We design and integrate intelligent systems that automate work, assist customers, and unlock insights—using leading models and custom pipelines tailored to your business.',
    highlights: [
      'Custom AI applications and AI agents',
      'AI chatbots for support and operations',
      'LLM integration: OpenAI, Google Gemini, Claude',
      'Document AI, Voice AI, and image generation',
      'AI consulting and strategy',
    ],
    icon: 'Brain',
    image: unsplash('photo-1620712943543-bcc4688e7485', 600),
    imageAlt: 'Artificial intelligence and machine learning technology',
  },
  {
    id: 'software',
    title: 'Software & CRM',
    category: 'What we do',
    description:
      'CRM, ERP, inventory, HRMS, billing, POS, hospital and school management, and custom dashboards.',
    details:
      'We build business management software that fits your workflows—from sales pipelines to industry-specific systems—so teams work from one reliable platform.',
    highlights: [
      'CRM and ERP systems',
      'Inventory, HRMS, billing, and POS',
      'Hospital, school, and restaurant management',
      'Custom dashboards and business software',
    ],
    icon: 'LayoutDashboard',
    image: unsplash('photo-1460925895917-afdab827c52f', 600),
    imageAlt: 'Business analytics dashboard on laptop',
  },
  {
    id: 'web',
    title: 'Web Development',
    category: 'What we do',
    description:
      'Business sites, portfolios, landing pages, e-commerce, custom web apps, admin panels, and CMS.',
    details:
      'Modern, fast, and conversion-focused websites and web applications—built for brands, products, and internal tools.',
    highlights: [
      'Business, portfolio, and corporate websites',
      'Landing pages and e-commerce',
      'Custom web applications and admin panels',
      'CMS development',
    ],
    icon: 'Globe',
    image: unsplash('photo-1547658719-da2b51169166', 600),
    imageAlt: 'Web development and responsive website design',
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    category: 'What we do',
    description:
      'Android, iOS, Flutter, and React Native apps for business, e-commerce, and learning.',
    details:
      'Cross-platform and native mobile experiences that feel fast, reliable, and ready for real users in production.',
    highlights: [
      'Android and iOS apps',
      'Flutter and React Native',
      'Business, e-commerce, and learning apps',
    ],
    icon: 'Smartphone',
    image: unsplash('photo-1512941937669-90a1b58e7e9c', 600),
    imageAlt: 'Mobile application development on smartphone',
  },
  {
    id: 'cloud',
    title: 'Cloud & Servers',
    category: 'What we do',
    description:
      'Azure, AWS, Microsoft 365, Google Workspace, Linux/Windows servers, migration, and monitoring.',
    details:
      'We plan, migrate, and manage cloud and server environments so your infrastructure stays secure, available, and cost-efficient.',
    highlights: [
      'Azure and AWS cloud solutions',
      'Microsoft 365 and Google Workspace',
      'Linux and Windows servers',
      'Cloud migration, monitoring, and email migration',
    ],
    icon: 'Cloud',
    image: unsplash('photo-1544197150-b99a580bb7a8', 600),
    imageAlt: 'Cloud computing and server infrastructure',
  },
  {
    id: 'networking',
    title: 'Networking & IT',
    category: 'What we do',
    description:
      'Network design, firewalls, VPN, Wi-Fi, office setup, security, and remote IT support.',
    details:
      'Reliable office and remote infrastructure—designed, secured, and supported so your team stays connected.',
    highlights: [
      'Network design and Wi-Fi deployment',
      'Firewall and VPN solutions',
      'Office network setup and security',
      'Infrastructure management and remote IT support',
    ],
    icon: 'Network',
    image: unsplash('photo-1558494949-ef010cbdcc31', 600),
    imageAlt: 'Network infrastructure and IT systems',
  },
  {
    id: 'automation',
    title: 'Automation',
    category: 'What we do',
    description:
      'PowerShell, Python, Bash, RPA, API integrations, Power Automate, Zapier, and n8n workflows.',
    details:
      'We automate repetitive processes across tools and teams—scripts, RPA, and no-code/low-code workflows that save hours every week.',
    highlights: [
      'PowerShell, Python, and Bash automation',
      'Business process automation and RPA',
      'API integrations',
      'Microsoft Power Automate, Zapier, and n8n',
    ],
    icon: 'Workflow',
    image: unsplash('photo-1485827404703-89b55fcc595e', 600),
    imageAlt: 'Business process automation and robotics',
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    category: 'What we do',
    description:
      'Security audits, endpoint protection, cloud security, identity management, and disaster recovery.',
    details:
      'Protect systems, identities, and data with practical security programs—from audits to backups and awareness training.',
    highlights: [
      'Security audits and endpoint protection',
      'Cloud security and identity management',
      'Backup and disaster recovery',
      'Security awareness training',
    ],
    icon: 'Shield',
    image: unsplash('photo-1563986768609-322da13575f3', 600),
    imageAlt: 'Cybersecurity and data protection',
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    category: 'What we do',
    description:
      'SEO, social media, Google & Meta ads, email marketing, content strategy, and analytics.',
    details:
      'Growth-focused marketing that connects your brand to the right audience with measurable campaigns and clear analytics.',
    highlights: [
      'SEO and content marketing',
      'Social media and brand strategy',
      'Google Ads, Facebook Ads, Instagram marketing',
      'Email marketing, performance marketing, and analytics',
    ],
    icon: 'Megaphone',
    image: unsplash('photo-1553877522-43269d4ea984', 600),
    imageAlt: 'Digital marketing and social media strategy',
  },
  {
    id: 'education',
    title: 'Technology Education',
    category: 'What we do',
    description:
      'AI, programming, cloud, DevOps, cybersecurity, bootcamps, mentorship, and career guidance.',
    details:
      'Hands-on learning paths for students and professionals—real projects, mentorship, certificates, and placement support.',
    highlights: [
      'AI, ML, Python, Java, C/C++, JavaScript, React, Node.js',
      'Cloud, DevOps, cybersecurity, networking, system design',
      'Live bootcamps, corporate training, and interview prep',
      'Career mentorship and placement assistance',
    ],
    icon: 'GraduationCap',
    image: unsplash('photo-1524178232363-1fb2b075b655', 600),
    imageAlt: 'Technology education and classroom learning',
  },
]

export const projects = [
  {
    id: 'ai-assistant',
    title: 'AI Business Assistant',
    category: 'Featured work',
    description:
      'Intelligent chatbot with LLM integration that automates customer support and internal workflows.',
    details:
      'A production-ready assistant that answers customer questions, routes tickets, and helps internal teams find information faster—powered by modern LLMs and secure integrations.',
    highlights: [
      'LLM-powered conversations and routing',
      'Customer support automation',
      'Internal knowledge and workflow assistance',
      'Analytics on response quality and volume',
    ],
    tags: ['OpenAI', 'Python', 'React'],
    outcome: '70% faster response times',
    image: unsplash('photo-1555949963-aa79dcee981c', 800),
    imageAlt: 'AI chatbot and conversational interface',
  },
  {
    id: 'crm',
    title: 'Custom CRM Platform',
    category: 'Featured work',
    description:
      'End-to-end CRM with dashboards, pipeline tracking, and automated follow-ups for sales teams.',
    details:
      'A tailored CRM built around how your sales team actually works—pipelines, contacts, tasks, and automated follow-ups with live dashboards.',
    highlights: [
      'Pipeline and deal tracking',
      'Role-based dashboards',
      'Automated follow-ups and reminders',
      'Reporting for leadership visibility',
    ],
    tags: ['Node.js', 'React', 'PostgreSQL'],
    outcome: '3x sales visibility',
    image: unsplash('photo-1551288049-bebda4e38f71', 800),
    imageAlt: 'CRM dashboard with sales analytics',
  },
  {
    id: 'cloud-migration',
    title: 'Cloud Migration Suite',
    category: 'Featured work',
    description:
      'Secure migration of on-premise infrastructure to Azure with monitoring and identity management.',
    details:
      'A structured migration program covering assessment, cutover, identity, monitoring, and post-migration optimization on Azure.',
    highlights: [
      'On-premise to Azure migration',
      'Identity and access management',
      'Monitoring and operational readiness',
      'Cost and security optimization',
    ],
    tags: ['Azure', 'Linux', 'Security'],
    outcome: '40% lower ops cost',
    image: unsplash('photo-1451187580459-43490279c0fa', 800),
    imageAlt: 'Cloud migration and enterprise infrastructure',
  },
  {
    id: 'academy',
    title: 'Learning Academy Portal',
    category: 'Featured work',
    description:
      'Project-based learning platform with courses, certificates, and career mentorship for students.',
    details:
      'An academy experience with learning paths, projects, certificates, and mentorship—designed to turn beginners into job-ready professionals.',
    highlights: [
      'Courses and learning paths',
      'Student projects and certificates',
      'Career mentorship and guidance',
      'Placement-oriented curriculum',
    ],
    tags: ['React', 'MongoDB', 'AWS'],
    outcome: '500+ students trained',
    image: unsplash('photo-1522202176988-66273c2fd55f', 800),
    imageAlt: 'Online learning platform and student collaboration',
  },
]

export const whyUs = [
  {
    id: 'ai-first',
    title: 'AI-First Company',
    category: 'Why choose us',
    description: 'Every solution is designed with intelligence and automation at its core.',
    details:
      'We do not bolt AI on as an afterthought. From product design to delivery, we look for intelligent automation that compounds value over time.',
    highlights: [
      'AI embedded in products and processes',
      'Automation-first recommendations',
      'Modern model and tooling expertise',
    ],
    icon: 'Sparkles',
  },
  {
    id: 'industry-professionals',
    title: 'Industry Professionals',
    category: 'Why choose us',
    description: 'Built and taught by practitioners with real-world delivery experience.',
    details:
      'Our team ships production systems and teaches from that experience—so clients and students get practical guidance, not theory alone.',
    highlights: [
      'Practitioners, not only trainers',
      'Real delivery experience',
      'Mentorship grounded in industry work',
    ],
    icon: 'Users',
  },
  {
    id: 'end-to-end',
    title: 'End-to-End Partner',
    category: 'Why choose us',
    description: 'From strategy and development to cloud, security, and support.',
    details:
      'One partner across the full lifecycle—strategy, build, infrastructure, security, marketing, and ongoing support.',
    highlights: [
      'Strategy through launch',
      'Cloud, networking, and security included',
      'Ongoing support options',
    ],
    icon: 'Link2',
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    category: 'Why choose us',
    description: 'Enterprise-quality work without enterprise-only budgets.',
    details:
      'We keep delivery lean and transparent so startups and growing businesses get high-quality outcomes at fair pricing.',
    highlights: [
      'Clear estimates and scope',
      'Flexible engagement models',
      'Value without unnecessary overhead',
    ],
    icon: 'Wallet',
  },
  {
    id: 'modern-tech-stack',
    title: 'Modern Tech Stack',
    category: 'Why choose us',
    description: 'React, Python, cloud, and leading AI models—built for today.',
    details:
      'We use proven modern technologies—React, Python, cloud platforms, and leading AI models—so your product stays maintainable and future-ready.',
    highlights: [
      'Contemporary frameworks and languages',
      'Cloud-native practices',
      'Leading AI model integrations',
    ],
    icon: 'Cpu',
  },
  {
    id: 'training-development',
    title: 'Training + Development',
    category: 'Why choose us',
    description: 'Software delivery and technology education under one roof.',
    details:
      'Hire us to build, to train your team, or both. Development and education reinforce each other for lasting capability.',
    highlights: [
      'Build products and upskill teams',
      'Bootcamps and corporate training',
      'Shared standards across delivery and learning',
    ],
    icon: 'Layers',
  },
  {
    id: 'lifetime-support',
    title: 'Lifetime Support',
    category: 'Why choose us',
    description: 'Flexible support options that scale with your business needs.',
    details:
      'After launch, we stay available with support plans that match your growth—from fixes and monitoring to continuous improvement.',
    highlights: [
      'Post-launch support plans',
      'Monitoring and maintenance',
      'Scales with your needs',
    ],
    icon: 'Headphones',
  },
  {
    id: 'global-remote',
    title: 'Global Remote Services',
    category: 'Why choose us',
    description: 'We work internationally with remote-first delivery.',
    details:
      'Location is not a barrier. We collaborate remotely with clients and learners worldwide using clear communication and modern tooling.',
    highlights: [
      'International remote delivery',
      'Async-friendly collaboration',
      'Timezone-aware communication',
    ],
    icon: 'Globe2',
  },
]

export const techStack = [
  'AI',
  'Python',
  'React',
  'Node.js',
  'Java',
  'C++',
  'Flutter',
  'Azure',
  'AWS',
  'Docker',
  'Linux',
  'Microsoft 365',
  'OpenAI',
  'Gemini',
  'Claude',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
  'PowerShell',
  'GitHub',
]

export const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Operations Director',
    company: 'MediCare Plus',
    quote:
      'ZyntechAILabs automated our patient intake workflows with AI. Response times dropped dramatically and our team can focus on care.',
    initials: 'PS',
    image: unsplash('photo-1573496359142-b8d87734a5a2', 200),
    imageAlt: 'Priya Sharma, Operations Director',
  },
  {
    name: 'James Okonkwo',
    role: 'Founder',
    company: 'RetailFlow',
    quote:
      'They built our custom CRM and e-commerce stack end to end. Clear communication, modern tech, and results we can measure.',
    initials: 'JO',
    image: unsplash('photo-1472099645785-5658abf4ff4e', 200),
    imageAlt: 'James Okonkwo, Founder',
  },
  {
    name: 'Ananya Patel',
    role: 'Career Switcher',
    company: 'Academy Graduate',
    quote:
      'The hands-on AI and full-stack training prepared me for real interviews. Mentorship and projects made all the difference.',
    initials: 'AP',
    image: unsplash('photo-1580489944761-15a19d654956', 200),
    imageAlt: 'Ananya Patel, Academy Graduate',
  },
]

export const introImage = {
  src: unsplash('photo-1519389950473-47ba0277781c', 1000),
  alt: 'ZyntechAILabs team collaborating on AI software, cloud, and digital products',
}

export const faqs = [
  {
    question: 'How much does a website cost?',
    answer:
      'Pricing depends on scope—landing pages, business sites, and custom web apps vary. Book a free consultation and we will share a clear estimate for your goals.',
  },
  {
    question: 'Can you build custom CRM software?',
    answer:
      'Yes. We design and develop custom CRM, ERP, inventory, HRMS, billing, and industry-specific management systems tailored to your workflows.',
  },
  {
    question: 'Do you develop mobile applications?',
    answer:
      'We build Android, iOS, Flutter, and React Native apps for business, e-commerce, and learning use cases.',
  },
  {
    question: 'Do you provide AI integration?',
    answer:
      'Absolutely. We integrate OpenAI, Google Gemini, Claude, and custom AI agents, chatbots, document AI, and voice AI into your products.',
  },
  {
    question: 'Can I learn AI from scratch?',
    answer:
      'Yes. Our academy offers beginner-friendly paths in AI, programming, cloud, and automation with real projects, mentorship, and career guidance.',
  },
  {
    question: 'Do you offer internships?',
    answer:
      'We offer internship opportunities for motivated learners. Reach out through the contact form and we will share current openings.',
  },
  {
    question: 'Do you provide server support?',
    answer:
      'We provide cloud and server solutions including Azure, AWS, Linux/Windows servers, monitoring, migration, and ongoing support.',
  },
  {
    question: 'Do you work internationally?',
    answer:
      'Yes. We deliver global remote services for startups, enterprises, and learners worldwide.',
  },
]

export const contact = {
  email: 'hello@zyntechlabs.com',
  phone: '+91 78761 21416',
  whatsappNumber: '917876121416',
  whatsappMessage:
    "Hi ZyntechAILabs! I'm interested in your AI, software development, web/mobile apps, cloud, automation, and training services. Please share more details.",
  address: 'Remote-first · Serving clients worldwide',
  hours: 'Mon–Fri, 9:00 AM – 6:00 PM',
}

export const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`
