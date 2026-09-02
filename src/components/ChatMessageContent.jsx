function linkClass(isUser) {
  return isUser
    ? 'font-semibold underline decoration-white/50 underline-offset-2 hover:decoration-white'
    : 'font-semibold text-accent-bright underline decoration-accent/40 underline-offset-2 hover:decoration-accent'
}

function linkifyPart(part, key, isUser) {
  if (/^https?:\/\/\S+$/i.test(part)) {
    const isWhatsApp = part.includes('wa.me') || part.includes('whatsapp')
    return (
      <a key={key} href={part} target="_blank" rel="noreferrer" className={linkClass(isUser)}>
        {isWhatsApp ? 'Open WhatsApp chat' : 'Open link'}
      </a>
    )
  }

  const phoneMatch = part.match(/(\+?\d[\d\s-]{8,}\d)/)
  if (phoneMatch) {
    const phone = phoneMatch[1]
    const tel = `tel:${phone.replace(/\s/g, '')}`
    const [before, after] = part.split(phone)
    return (
      <span key={key}>
        {before}
        <a href={tel} className={linkClass(isUser)}>
          {phone}
        </a>
        {after}
      </span>
    )
  }

  return <span key={key}>{part}</span>
}

export function ChatMessageContent({ text, isUser = false }) {
  const urlPattern = /(https?:\/\/\S+)/gi
  const segments = text.split(urlPattern)

  return (
    <>
      {segments.map((part, index) => linkifyPart(part, index, isUser))}
    </>
  )
}

export function isHandoffMessage(text) {
  return (
    text.includes("don't have a specific answer") ||
    text.includes('outside what I can help') ||
    text.includes('did not understand')
  )
}
