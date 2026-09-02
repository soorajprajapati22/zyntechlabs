import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import {
  chatbotConfig,
  chatbotQuickReplies,
  getChatbotReply,
  getQuickReplyAnswer,
  whatsappLink,
} from '../data/chatbot'
import { brand } from '../data/content'
import { ChatMessageContent, isHandoffMessage } from './ChatMessageContent'

function createMessage(role, text) {
  return { id: crypto.randomUUID(), role, text, time: new Date() }
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => [
    createMessage('bot', chatbotConfig.welcome),
  ])
  const [typing, setTyping] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, open, typing])

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  const reply = (text, delay = 450) => {
    setTyping(true)
    window.setTimeout(() => {
      setMessages((prev) => [...prev, createMessage('bot', text)])
      setTyping(false)
    }, delay)
  }

  const sendUserMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, createMessage('user', trimmed)])
    setInput('')
    reply(getChatbotReply(trimmed))
  }

  const handleQuickReply = (id, label) => {
    setMessages((prev) => [...prev, createMessage('user', label)])
    reply(getQuickReplyAnswer(id))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendUserMessage(input)
  }

  const showQuickReplies =
    !typing &&
    messages.length <= 3 &&
    messages[messages.length - 1]?.role === 'bot'

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 left-4 z-50 flex w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border border-glass-border bg-surface/95 shadow-2xl shadow-nav-shadow backdrop-blur-xl sm:bottom-24 sm:left-6"
            role="dialog"
            aria-label={`${chatbotConfig.name} chat`}
          >
            <header className="flex items-center justify-between gap-3 border-b border-glass-border bg-gradient-to-r from-accent/15 to-violet/15 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-violet text-white shadow-md shadow-accent/25">
                  <Bot size={18} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {chatbotConfig.name}
                  </p>
                  <p className="truncate text-[11px] text-muted">{chatbotConfig.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted transition hover:bg-glass hover:text-foreground"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </header>

            <div
              ref={listRef}
              className="flex max-h-[min(50vh,22rem)] flex-col gap-3 overflow-y-auto px-3 py-4 sm:max-h-80"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-md bg-gradient-to-r from-accent to-violet text-white'
                        : 'rounded-bl-md border border-glass-border bg-glass text-foreground-secondary'
                    }`}
                  >
                    <ChatMessageContent text={msg.text} isUser={msg.role === 'user'} />
                  </div>
                </div>
              ))}

              {!typing &&
                messages[messages.length - 1]?.role === 'bot' &&
                isHandoffMessage(messages[messages.length - 1].text) && (
                <div className="flex justify-start">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-1.5 text-[11px] font-semibold text-[#25D366] transition hover:bg-[#25D366]/20"
                  >
                    💬 Chat on WhatsApp
                  </a>
                </div>
              )}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-glass-border bg-glass px-3.5 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:240ms]" />
                  </div>
                </div>
              )}
            </div>

            {showQuickReplies && (
              <div className="flex flex-wrap gap-1.5 border-t border-glass-border px-3 py-2.5">
                {chatbotQuickReplies.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickReply(item.id, item.label)}
                    className="rounded-full border border-glass-border bg-glass px-2.5 py-1 text-[11px] font-medium text-foreground-secondary transition hover:border-accent/40 hover:text-foreground"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-glass-border p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chatbotConfig.placeholder}
                className="min-w-0 flex-1 rounded-xl border border-glass-border bg-input px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                aria-label="Chat message"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-accent to-violet text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>

            <p className="border-t border-glass-border px-3 py-2 text-center text-[10px] text-muted">
              Powered by {brand.name} · answers from our FAQ
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        aria-expanded={open}
        className="fixed bottom-5 left-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet text-white shadow-lg shadow-accent/35 transition hover:scale-105 hover:brightness-110 sm:bottom-6 sm:left-6"
        whileTap={{ scale: 0.95 }}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>
    </>
  )
}
