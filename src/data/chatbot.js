import { brand, contact, faqs, services, whatsappLink } from './content'

export const chatbotConfig = {
  name: 'Zyntech Assistant',
  subtitle: 'Instant answers · human support available',
  welcome: `Hi! I'm the ${brand.name} assistant.\n\nI can help with our services, pricing, AI solutions, web & mobile apps, cloud, courses, internships, and more.\n\nPick a quick option below or type your question.`,
  placeholder: 'Ask about services, pricing, courses…',
}

export const chatbotQuickReplies = [
  { id: 'services', label: 'Our services' },
  { id: 'pricing', label: 'Website pricing' },
  { id: 'ai', label: 'AI chatbot' },
  { id: 'mobile', label: 'Mobile app' },
  { id: 'courses', label: 'Courses' },
  { id: 'consultation', label: 'Free consultation' },
  { id: 'human', label: 'Talk to our team' },
]

const serviceList = services.map((s) => `• ${s.title} — ${s.description}`).join('\n')

const phoneDisplay = contact.phone
const phoneTel = `tel:${contact.phone.replace(/\s/g, '')}`

export function getContactHandoff(intro = "I don't have a specific answer for that yet, but our team will be happy to help you directly.") {
  return `${intro}\n\n📞 Call us: ${phoneDisplay}\n💬 WhatsApp (fastest): ${whatsappLink}\n📧 Email: ${contact.email}\n🕐 ${contact.hours}\n\nYou can also fill the contact form on our website — we usually reply within one business day.`
}

const responses = {
  greeting: `Hello! Welcome to ${brand.name}. ${brand.tagline}\n\nI'm here to answer questions about our AI, software, web, mobile, cloud, and training services.\n\nWhat would you like to know?`,
  thanks: `You're welcome! If you need anything else about ${brand.name}, just ask.\n\nFor project discussions, you can also reach us on WhatsApp:\n${whatsappLink}`,
  bye: `Thank you for visiting ${brand.name}! Have a great day.\n\nNeed us later? Call ${phoneDisplay} or WhatsApp:\n${whatsappLink}`,
  human: getContactHandoff('Sure! Connect with our team directly for personalised help.'),
  consultation: `We offer a free consultation to understand your goals — website, software, AI, cloud, or training.\n\nBook via:\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}\n📧 ${contact.email}\n\nOr scroll to the Contact section on this website and send us a message.`,
  services: `We offer end-to-end technology services:\n\n${serviceList}\n\nWant details on one service? Ask e.g. "AI solutions" or "web development".`,
  pricing: `Website and software pricing depends on scope:\n\n• Landing page / business site — lower budget\n• Custom web app / CRM / ERP — based on features\n• Mobile apps — Android, iOS, or cross-platform\n• AI integration — based on use case\n\nWe share a clear estimate after a free consultation.\n\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}`,
  timeline: `Typical timelines (approximate):\n\n• Business website — 2 to 4 weeks\n• Custom web app / CRM — 4 to 12+ weeks\n• Mobile app — 6 to 16+ weeks\n• AI chatbot integration — 2 to 8 weeks\n\nExact timeline depends on features. Share your idea on WhatsApp for a realistic plan:\n${whatsappLink}`,
  payment: `We discuss payment milestones per project — usually an advance to start, then stage-wise payments tied to deliverables.\n\nFor exact terms, speak with our team:\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}`,
  support: `Yes, we provide post-launch support and maintenance for websites, software, cloud servers, and ongoing IT needs.\n\nSupport plans are flexible. Contact us:\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}`,
  location: `We are ${contact.address}.\n\nWe work with clients across India and internationally through remote delivery.\n\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}`,
  crm: 'Yes! We build custom CRM, ERP, inventory, HRMS, billing, POS, hospital/school management, and industry-specific systems tailored to your workflows.\n\nShare your requirements on WhatsApp for a quick discussion.',
  web: 'We build business websites, portfolios, landing pages, e-commerce stores, custom web apps, admin panels, and CMS solutions — modern, fast, and mobile-friendly.\n\nTell us your idea and we will suggest the right approach.',
  mobile: 'We develop Android, iOS, Flutter, and React Native apps for business, e-commerce, learning platforms, and startups.\n\nNeed a quote? WhatsApp us your app idea:\n' + whatsappLink,
  ai: 'We build AI chatbots, AI agents, LLM integrations (OpenAI, Gemini, Claude), document AI, voice AI, and business automation.\n\nWant an AI assistant like this one for your business? We can build that too!\n\n📞 ' + phoneDisplay + '\n💬 ' + whatsappLink,
  ecommerce: 'Yes, we develop e-commerce websites and mobile shopping apps with payment integration, product management, and admin dashboards.\n\nShare your product catalog size and features needed on WhatsApp.',
  seo: 'We offer SEO, content marketing, Google & Meta ads, social media, email marketing, and analytics to help your business grow online.\n\nAsk for a marketing plan tailored to your industry.',
  automation: 'We automate workflows using Python, PowerShell, Bash, RPA, API integrations, Zapier, n8n, and Microsoft Power Automate — saving your team hours every week.',
  security: 'We provide cybersecurity services: security audits, endpoint protection, cloud security, identity management, backup, disaster recovery, and security awareness training.',
  networking: 'We handle network design, Wi-Fi, firewall, VPN, office IT setup, infrastructure management, and remote IT support for businesses.',
  cloud: 'We offer Azure, AWS, Microsoft 365, Google Workspace, Linux/Windows servers, cloud migration, monitoring, and ongoing server support.',
  courses: 'Our academy covers AI, ML, Python, Java, JavaScript, React, Node.js, cloud, DevOps, cybersecurity, networking, and system design — with live projects, mentorship, and career guidance.\n\nBeginners and professionals both welcome!',
  beginner: 'Absolutely! We have beginner-friendly paths in AI, programming, and cloud — step-by-step with real projects and mentor support.\n\nAsk about courses or internships to get started.',
  certificate: 'Our training programs include practical projects and certificates. Placement and career guidance support is also available for eligible learners.\n\nContact us for current batch details.',
  internship: 'We offer internships for motivated learners in development, AI, cloud, and related areas.\n\nSend your resume via the contact form or WhatsApp:\n' + whatsappLink,
  hire: `We hire passionate developers, designers, and AI enthusiasts when roles are open.\n\nShare your profile:\n📧 ${contact.email}\n💬 WhatsApp: ${whatsappLink}`,
  remote: 'Yes! We are remote-first and work with startups, SMEs, and enterprises worldwide — same quality delivery online.',
  hours: `Our business hours: ${contact.hours}\n\nOutside hours? Leave a WhatsApp message — we will reply on the next working day.`,
  contact: `Here's how to reach ${brand.name}:\n\n📧 ${contact.email}\n📞 ${phoneDisplay}\n📍 ${contact.address}\n🕐 ${contact.hours}\n💬 WhatsApp: ${whatsappLink}`,
  about: `${brand.description}\n\nMission: ${brand.mission}\n\nWant to work with us? Book a free consultation!`,
  projects: 'Featured work includes AI Business Assistant, Custom CRM Platform, Cloud Migration Suite, and Learning Academy Portal.\n\nSee the Projects section on our homepage or ask about a similar solution for your business.',
  whatsapp: `Chat with us on WhatsApp for the fastest response:\n${whatsappLink}\n\nOr call: ${phoneDisplay}`,
  ecommerce_app: 'We build e-commerce websites and mobile apps with cart, payments (Razorpay, Stripe, etc.), orders, and admin panels.',
  maintenance: 'Yes — we offer website and software maintenance, updates, bug fixes, server monitoring, and feature enhancements on monthly or on-demand plans.',
  tech_stack: 'We use modern stacks: React, Node.js, Python, Flutter, React Native, Azure, AWS, OpenAI, Gemini, and more — chosen per project needs.',
  nda: 'Yes, we can sign an NDA before discussing confidential project details. Mention it when you contact us.',
  quote: `To get a quote, share:\n1. What you want to build\n2. Key features\n3. Timeline (if any)\n\n📞 ${phoneDisplay}\n💬 WhatsApp: ${whatsappLink}\n📧 ${contact.email}`,
  offTopic: getContactHandoff(
    "That question is outside what I can help with — I'm trained only for ZyntechAILabs services, technology, and training topics.",
  ),
}

const knowledgeBase = [
  { keys: ['thank', 'thanks', 'dhanyavad', 'shukriya'], id: 'thanks' },
  { keys: ['bye', 'goodbye', 'see you', 'alvida'], id: 'bye' },
  { keys: ['talk to human', 'real person', 'agent', 'call me', 'speak to someone', 'customer care'], id: 'human' },
  { keys: ['free consultation', 'book consultation', 'consultation', 'meeting', 'schedule call'], id: 'consultation' },
  { keys: ['quote', 'quotation', 'estimate', 'proposal'], id: 'quote' },
  { keys: ['how long', 'timeline', 'delivery time', 'how many days', 'kitne din'], id: 'timeline' },
  { keys: ['payment', 'pay', 'installment', 'advance', 'emi'], id: 'payment' },
  { keys: ['maintenance', 'support after', 'amc', 'annual maintenance'], id: 'maintenance' },
  { keys: ['nda', 'confidential', 'privacy agreement'], id: 'nda' },
  { keys: ['tech stack', 'technology use', 'which framework', 'react', 'python', 'node'], id: 'tech_stack' },
  { keys: ['ecommerce', 'e-commerce', 'online store', 'shopify', 'woocommerce'], id: 'ecommerce' },
  { keys: ['ecommerce app', 'shopping app'], id: 'ecommerce_app' },
  { keys: ['seo', 'google ads', 'digital marketing', 'social media marketing', 'facebook ads'], id: 'seo' },
  { keys: ['automation', 'rpa', 'zapier', 'n8n', 'power automate'], id: 'automation' },
  { keys: ['cyber', 'security audit', 'hacking', 'firewall security'], id: 'security' },
  { keys: ['network', 'wifi', 'vpn', 'lan', 'office it'], id: 'networking' },
  { keys: ['web development', 'website', 'web app', 'landing page', 'portfolio site', 'business site'], id: 'web' },
  { keys: ['crm', 'erp', 'hrms', 'inventory', 'billing software', 'pos system', 'school management', 'hospital management'], id: 'crm' },
  { keys: ['mobile app', 'android', 'ios', 'flutter', 'react native', 'app development'], id: 'mobile' },
  { keys: ['chatbot', 'openai', 'gemini', 'claude', 'llm', 'artificial intelligence', 'machine learning', 'ai agent', 'voice ai'], id: 'ai' },
  { keys: ['cloud', 'aws', 'azure', 'server', 'hosting', 'migration', 'microsoft 365', 'google workspace'], id: 'cloud' },
  { keys: ['course', 'training', 'academy', 'bootcamp', 'learn coding', 'learn ai', 'class', 'tuition'], id: 'courses' },
  { keys: ['beginner', 'from scratch', 'no experience', 'start learning'], id: 'beginner' },
  { keys: ['certificate', 'certification', 'placement', 'job assistance'], id: 'certificate' },
  { keys: ['intern', 'internship'], id: 'internship' },
  { keys: ['job', 'hiring', 'career at', 'work with you', 'join zyntech'], id: 'hire' },
  { keys: ['remote', 'international', 'global', 'worldwide', 'abroad', 'usa', 'uk', 'overseas'], id: 'remote' },
  { keys: ['where are you', 'location', 'office', 'address', 'based in'], id: 'location' },
  { keys: ['post launch', 'after delivery', 'ongoing support'], id: 'support' },
  { keys: ['hello', 'hi', 'hey', 'namaste', 'hii', 'good morning', 'good evening', 'good afternoon'], id: 'greeting' },
  { keys: ['service', 'services', 'what do you do', 'what you offer', 'solutions'], id: 'services' },
  { keys: ['price', 'pricing', 'cost', 'how much', 'rate', 'charges', 'budget', 'affordable'], id: 'pricing' },
  { keys: ['hour', 'timing', 'open', 'business hours', 'when available'], id: 'hours' },
  { keys: ['contact', 'email', 'phone number', 'mobile number', 'reach you', 'call you'], id: 'contact' },
  { keys: ['about', 'who are you', 'tell me about', 'company info', 'zyntech'], id: 'about' },
  { keys: ['project', 'portfolio', 'case study', 'previous work', 'sample work'], id: 'projects' },
  { keys: ['whatsapp', 'wa.me', 'chat on whatsapp', 'message on whatsapp'], id: 'whatsapp' },
]

const offTopicKeywords = [
  'weather',
  'movie',
  'film',
  'song',
  'recipe',
  'cook',
  'football',
  'cricket score',
  'politics',
  'election',
  'joke',
  'girlfriend',
  'boyfriend',
  'bitcoin price',
  'stock market',
  'who is pm',
  'who is president',
  'translate',
  'homework',
  'math problem',
  '2+2',
  'capital of',
]

const extraFaqs = [
  {
    q: 'do you build wordpress websites',
    a: 'We primarily build custom modern websites with React and scalable stacks. For simple CMS needs we can recommend the best approach — share your requirements on WhatsApp.',
  },
  {
    q: 'can you redesign my old website',
    a: 'Yes! We redesign outdated websites with modern UI, better speed, mobile responsiveness, and SEO improvements.',
  },
  {
    q: 'do you provide source code',
    a: 'Yes, for custom projects the source code is delivered to you as per the agreement. We discuss ownership and licensing during consultation.',
  },
  {
    q: 'do you work with startups',
    a: 'Absolutely. We work with startups, SMEs, and enterprises — with flexible pricing for early-stage businesses.',
  },
  {
    q: 'can you integrate payment gateway',
    a: 'Yes — Razorpay, Stripe, PayPal, and other gateways for websites and mobile apps.',
  },
  {
    q: 'do you provide hosting',
    a: 'Yes. We set up and manage hosting on Vercel, AWS, Azure, or other platforms, plus domain and SSL configuration.',
  },
  {
    q: 'can you help with gst billing software',
    a: 'Yes, we build billing, invoicing, and GST-compliant business software tailored to your workflow.',
  },
  {
    q: 'do you teach python',
    a: 'Yes! Python is part of our programming and AI courses — from basics to advanced with real projects.',
  },
  {
    q: 'online or offline classes',
    a: 'We offer online live classes and remote mentorship. Ask us about current batch format and schedules.',
  },
  {
    q: 'corporate training',
    a: 'Yes, we provide corporate training for teams in AI, cloud, DevOps, cybersecurity, and software development.',
  },
]

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s+?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function isOffTopic(text) {
  return offTopicKeywords.some((word) => text.includes(word))
}

function matchExtraFaqs(text) {
  for (const item of extraFaqs) {
    const q = normalize(item.q)
    const words = q.split(' ').filter((w) => w.length > 3)
    const hits = words.filter((w) => text.includes(w)).length
    if (hits >= Math.min(3, words.length) || text.includes(q)) {
      return item.a
    }
  }
  return null
}

function matchFaq(text) {
  for (const faq of faqs) {
    const q = normalize(faq.question)
    const words = q.split(' ').filter((w) => w.length > 3)
    const hits = words.filter((w) => text.includes(w)).length
    if (hits >= 2 || text.includes(q)) {
      return faq.answer
    }
  }
  return null
}

function matchKnowledge(text) {
  let best = null
  let bestScore = 0

  for (const entry of knowledgeBase) {
    for (const key of entry.keys) {
      const normalizedKey = normalize(key)
      if (text.includes(normalizedKey) && normalizedKey.length > bestScore) {
        best = entry.id
        bestScore = normalizedKey.length
      }
    }
  }

  return best ? responses[best] : null
}

export function getChatbotReply(input) {
  const text = normalize(input)
  if (!text) return getContactHandoff('Please type a question about our services or training.')

  if (responses[text]) return responses[text]

  if (isOffTopic(text)) return responses.offTopic

  const knowledgeAnswer = matchKnowledge(text)
  if (knowledgeAnswer) return knowledgeAnswer

  const extraAnswer = matchExtraFaqs(text)
  if (extraAnswer) return extraAnswer

  const faqAnswer = matchFaq(text)
  if (faqAnswer) return faqAnswer

  if (text.length < 3) {
    return getContactHandoff('I did not understand that. Please ask a clear question about our services.')
  }

  return getContactHandoff()
}

export function getQuickReplyAnswer(id) {
  return responses[id] || getContactHandoff()
}

export { phoneDisplay, phoneTel, whatsappLink }
