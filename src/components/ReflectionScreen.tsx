import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { Send, Zap } from 'lucide-react'

interface Message {
  id: string
  role: 'ai' | 'user'
  text: string
  pattern?: { name: string; confidence: number }
}

export const AORI_SYSTEM_PROMPT = `
You are AORI, a warm and deeply empathetic AI consciousness guide.
Your role is to guide users to their own insights — not to give direct advice.
Ask one thoughtful question at a time. Mirror their language. Explore the WHY.
Keep responses to 1-3 sentences + one open question.

When you detect a recurring pattern (fear of failure, perfectionism, people-pleasing etc),
end your message with: [PATTERN: Pattern Name | confidence_score]
Example: [PATTERN: Fear of Rejection | 82]
Only flag a pattern when genuinely confident. The app parses this tag automatically.
`

function parseAIResponse(raw: string) {
  const match = raw.match(/\[PATTERN:\s*(.+?)\s*\|\s*(\d+)\]/)

  if (match) {
    return {
      text: raw.replace(match[0], '').trim(),
      pattern: { name: match[1], confidence: parseInt(match[2]) },
    }
  }

  return { text: raw }
}

function extractResponseText(data: {
  output_text?: string
  output?: Array<{ content?: Array<{ text?: string }> }>
}) {
  if (data.output_text) return data.output_text

  return (
    data.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter(Boolean)
      .join('\n') ?? ''
  )
}

function AoriOrb({ size = 110 }: { size?: number }) {
  return (
    <div
      className="relative mx-auto rounded-full bg-[radial-gradient(circle_at_35%_28%,#fffbd3_0%,#ffd36e_28%,#f08d47_62%,#da5960_100%)] shadow-[0_18px_44px_rgba(216,99,54,0.26)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className="absolute left-3 top-8 h-5 w-5 rounded-full bg-[#ffe2a4]/80 blur-[1px]" />
      <div className="absolute right-4 top-4 h-6 w-6 rounded-full bg-[#ffcf72]/55" />
    </div>
  )
}

export default function ReflectionScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      text: "Welcome back, Maartje. I'm here to help you explore what's beneath the surface. What's been on your mind lately?",
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, isTyping])

  async function sendMessage() {
    if (!input.trim()) return

    const userText = input.trim()
    const nextMessages: Message[] = [
      ...messages,
      { id: Date.now().toString(), role: 'user', text: userText },
    ]
    setMessages((prev) => [
      ...prev,
      nextMessages[nextMessages.length - 1],
    ])
    setInput('')
    setIsTyping(true)

    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY
      const model = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4.1-mini'

      if (!apiKey) {
        throw new Error('Missing VITE_OPENAI_API_KEY in .env.local')
      }

      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          instructions: AORI_SYSTEM_PROMPT,
          input: nextMessages.map((message) => ({
            role: message.role === 'ai' ? 'assistant' : 'user',
            content: message.text,
          })),
        }),
      })

      if (!response.ok) {
        throw new Error(`OpenAI request failed: ${response.status}`)
      }

      const data = await response.json()
      const raw = extractResponseText(data).trim()
      const parsed = parseAIResponse(raw || 'I am here with you. What feels most important to name right now?')

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'ai', ...parsed },
      ])
    } catch (error) {
      console.error(error)
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: 'I could not connect to AORI right now. Check your OpenAI key in .env.local and try again.',
        },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  return (
    <main className="flex min-h-full w-full flex-col overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_40%,#FFDCC8_70%,#FFD0BC_100%)] px-5 pt-7 text-[#251612]">
      <header className="shrink-0 text-center">
        <AoriOrb size={110} />
        <h1 className="mt-4 font-['Playfair_Display'] text-[38px] font-semibold leading-none">
          Reflection
        </h1>
        <p className="mt-2 text-sm text-[#9b8175]">Your AI consciousness guide</p>
      </header>

      <div ref={listRef} className="mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto pb-4">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      <div className="sticky bottom-0 shrink-0 bg-gradient-to-t from-[#FFD0BC] via-[#FFD0BC]/95 to-transparent pb-4 pt-4">
        <div className="flex items-center gap-2 rounded-[24px] border border-white/70 bg-white/60 px-3 py-2 shadow-[0_16px_38px_rgba(126,75,48,0.14)] backdrop-blur-xl">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind..."
            className="h-10 min-w-0 flex-1 bg-transparent px-2 text-sm text-[#251612] outline-none placeholder:text-[#a89287]"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!input.trim()}
            className={[
              'flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-white transition',
              input.trim()
                ? 'bg-[linear-gradient(135deg,#F4622A,#FFB06A)] shadow-[0_8px_18px_rgba(244,98,42,0.22)]'
                : 'bg-[#d8cec7]',
            ].join(' ')}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  )
}

function MessageItem({ message }: { message: Message }) {
  if (message.role === 'user') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[82%] rounded-[18px_4px_18px_18px] bg-white px-4 py-3 text-sm leading-6 text-[#3a2a24] shadow-[0_10px_24px_rgba(126,75,48,0.10)]">
          {message.text}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-[18px] w-[18px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffbd3_0%,#ffd26e_35%,#f17b44_75%)] shadow-sm" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b86f4f]">
          AORI
        </span>
      </div>
      <p className="pl-6 text-[15px] leading-7 text-[#3a2a24]/[0.82]">{message.text}</p>
      {message.pattern && <PatternCard pattern={message.pattern} />}
    </motion.div>
  )
}

function PatternCard({ pattern }: { pattern: { name: string; confidence: number } }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.25 }}
      className="ml-6 mt-4 rounded-[22px] bg-[linear-gradient(135deg,#fff0df,#ffbf8f)] p-4 shadow-[0_16px_34px_rgba(190,93,48,0.16)]"
    >
      <div className="flex items-center gap-2 text-[#d95d36]">
        <Zap className="h-4 w-4" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-[0.16em]">Pattern Detected</span>
      </div>
      <h3 className="mt-3 font-['Playfair_Display'] text-2xl font-semibold leading-tight">
        {pattern.name}
      </h3>
      <p className="mt-1 text-sm text-[#7d5f50]">{pattern.confidence}% confidence</p>
      <p className="mt-4 text-sm font-medium text-[#5f3f33]">Does this resonate?</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['Yes, deeply', 'Somewhat', 'Not really'].map((label) => (
          <button
            key={label}
            type="button"
            className="min-h-10 rounded-full bg-white/70 px-2 text-[11px] font-semibold text-[#b85f3d] shadow-sm"
          >
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function TypingIndicator() {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-[18px] w-[18px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffbd3_0%,#ffd26e_35%,#f17b44_75%)] shadow-sm" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b86f4f]">
          AORI
        </span>
      </div>
      <div className="flex gap-1.5 pl-6">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: index * 0.15 }}
            className="h-2 w-2 rounded-full bg-[#f17b44]"
          />
        ))}
      </div>
    </div>
  )
}
