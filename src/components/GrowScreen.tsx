import type { Dispatch, SetStateAction } from 'react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CircleDot, Lightbulb, PencilLine, Plus, Sparkle, X } from 'lucide-react'

export type JourneyLog = {
  id: string
  date: string
  text: string
}

export type Journey = {
  id: string
  title: string
  subtitle?: string
  description?: string
  desiredOutcome?: string
  progress?: number
  accent?: string
  entries?: number
  lastUpdated?: string
  tips?: string[]
  logs?: JourneyLog[]
}

type GrowScreenProps = {
  journeys: Journey[]
  setJourneys: Dispatch<SetStateAction<Journey[]>>
  focusJourneyId?: string | null
  onSetFocus: (journeyId: string) => void
}

const fallbackJourney: Journey = {
  id: 'empty',
  title: 'Choose your next path',
  subtitle: 'No current focus yet',
  description: 'Pick one of your journeys below to make it your current focus.',
  entries: 0,
  lastUpdated: 'Today',
  tips: ['Notice what keeps repeating', 'Choose one gentle action', 'Write down what changes'],
  logs: [],
}

function todayLabel() {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date())
}

function makeTips(pattern: string, desiredOutcome: string) {
  return [
    `Notice when ${pattern.toLowerCase()} shows up`,
    `Choose one small action that supports ${desiredOutcome.toLowerCase()}`,
    'Write down one moment of progress each day',
    'Repeat the new pattern before it feels natural',
  ]
}

export default function GrowScreen({
  journeys,
  setJourneys,
  focusJourneyId,
  onSetFocus,
}: GrowScreenProps) {
  const [openedJourneyId, setOpenedJourneyId] = useState<string | null>(null)
  const [showCreate, setShowCreate] = useState(false)
  const [newPattern, setNewPattern] = useState('')
  const [newChange, setNewChange] = useState('')
  const [newOutcome, setNewOutcome] = useState('')

  const focusJourney = journeys.find((journey) => journey.id === focusJourneyId) ?? fallbackJourney
  const openedJourney = journeys.find((journey) => journey.id === openedJourneyId)
  const otherJourneys = journeys.filter((journey) => journey.id !== focusJourney.id)

  function createJourney() {
    const pattern = newPattern.trim()
    const change = newChange.trim()
    const outcome = newOutcome.trim()
    if (!pattern || !change || !outcome) return

    const newJourney: Journey = {
      id: `journey-${Date.now()}`,
      title: pattern,
      subtitle: outcome,
      description: change,
      desiredOutcome: outcome,
      entries: 0,
      lastUpdated: 'Today',
      tips: makeTips(pattern, outcome),
      logs: [],
    }

    setJourneys((currentJourneys) => [newJourney, ...currentJourneys])
    onSetFocus(newJourney.id)
    setOpenedJourneyId(newJourney.id)
    setNewPattern('')
    setNewChange('')
    setNewOutcome('')
    setShowCreate(false)
  }

  if (openedJourney) {
    return (
      <JourneyDetail
        journey={openedJourney}
        onClose={() => setOpenedJourneyId(null)}
        setJourneys={setJourneys}
      />
    )
  }

  return (
    <main className="relative min-h-full overflow-hidden bg-[radial-gradient(circle_at_50%_7%,#fffaf0_0%,#fff8ec_22%,#f9e8b5_72%,#efd27c_100%)] px-5 pb-20 pt-6 text-[#20130d]">
      <header className="relative mb-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mb-4 h-28 w-28"
          aria-hidden="true"
        >
          <div className="absolute left-1 top-10 h-5 w-5 rounded-full bg-gradient-to-br from-[#ffe9b4] to-[#dd8540] shadow-[0_8px_18px_rgba(209,117,58,0.28)]" />
          <div className="absolute right-3 top-3 h-6 w-6 rounded-full bg-gradient-to-br from-[#ffe39b] to-[#f6a142] opacity-70" />
          <div className="absolute inset-x-4 top-2 h-[88px] w-[88px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffbd3_0%,#ffd26e_28%,#ed8d3e_66%,#d94f51_100%)] shadow-[0_18px_40px_rgba(216,99,54,0.28)]" />
        </motion.div>

        <h1 className="font-['Playfair_Display'] text-[34px] font-semibold leading-none tracking-normal text-[#140b08]">
          Growth Journeys
        </h1>
        <p className="mt-2 text-[15px] leading-6 text-[#a89585]">
          Transform patterns into possibilities
        </p>
      </header>

      <section>
        <JourneyCard
          journey={focusJourney}
          isFocus
          onOpen={setOpenedJourneyId}
          onSetFocus={onSetFocus}
        />
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b3a18d]">
          Other Journeys
        </h2>

        <div className="space-y-3">
          {otherJourneys.map((journey, index) => (
            <JourneyCard
              key={journey.id}
              journey={journey}
              index={index}
              onOpen={setOpenedJourneyId}
              onSetFocus={onSetFocus}
            />
          ))}
        </div>
      </section>

      <button
        type="button"
        onClick={() => setShowCreate(true)}
        className="fixed z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#e9793f] text-white shadow-[0_14px_30px_rgba(181,87,42,0.28)]"
        style={{
          right: 'max(20px, calc((100vw - 402px) / 2 + 20px))',
          bottom: '112px',
        }}
        aria-label="Create growth journey"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {showCreate && (
          <CreateJourneySheet
            pattern={newPattern}
            change={newChange}
            outcome={newOutcome}
            setPattern={setNewPattern}
            setChange={setNewChange}
            setOutcome={setNewOutcome}
            onClose={() => setShowCreate(false)}
            onCreate={createJourney}
          />
        )}
      </AnimatePresence>
    </main>
  )
}

type JourneyCardProps = {
  journey: Journey
  index?: number
  isFocus?: boolean
  onOpen: (journeyId: string) => void
  onSetFocus: (journeyId: string) => void
}

function JourneyCard({ journey, index = 0, isFocus = false, onOpen, onSetFocus }: JourneyCardProps) {
  const entries = journey.logs?.length ?? journey.entries ?? Math.max(1, Math.round((journey.progress ?? 20) / 20))

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={
        isFocus
          ? 'rounded-[22px] border border-[#f3bd91] bg-[linear-gradient(145deg,#fff7ed_0%,#ffe4c9_58%,#ffd2ad_100%)] p-4 shadow-[0_18px_38px_rgba(181,87,42,0.16)]'
          : 'rounded-[22px] border border-white/90 bg-[#fffaf0]/80 p-4 shadow-[0_12px_28px_rgba(130,91,43,0.08)] backdrop-blur'
      }
    >
      {isFocus ? (
        <>
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#df673c]">
            <span className="h-2 w-2 rounded-full bg-[#df673c]" />
            Current Focus
          </p>
          <h3 className="mt-4 font-['Playfair_Display'] text-[27px] font-semibold leading-none">
            {journey.title}
          </h3>
          <p className="mt-3 text-[14px] leading-6 text-[#857a71]">
            {journey.description ?? 'Build a steady practice around this growth area.'}
          </p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="min-w-0 text-[12px] text-[#aaa19c]">
              {entries} entries - Last: {journey.lastUpdated ?? 'Today'}
            </p>
            <button
              type="button"
              onClick={() => onOpen(journey.id)}
              className="flex h-10 min-w-20 items-center justify-center rounded-[15px] bg-[#df764e] px-4 text-[14px] font-bold text-white"
            >
              Open
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-[#966cff]">
            <span className="h-2 w-2 rounded-full bg-[#966cff]" />
            {entries} Entry
          </p>
          <h3 className="mt-4 font-['Playfair_Display'] text-[24px] font-semibold leading-tight text-[#20130d]">
            {journey.title}
          </h3>
          <p className="mt-3 text-[14px] leading-6 text-[#9a9088]">
            {journey.description ?? journey.subtitle ?? 'Build a steady practice around this growth area.'}
          </p>
          <div className="mt-4 border-t border-[#e7ddd0] pt-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onSetFocus(journey.id)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-[15px] border border-[#f1c9b0] bg-[#fff3e7] px-4 text-[14px] font-bold text-[#e46832]"
              >
                <CircleDot className="h-4 w-4" aria-hidden="true" />
                Set as Focus
              </button>
              <button
                type="button"
                onClick={() => onOpen(journey.id)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-[15px] border border-[#d8d0c4] bg-[#f3ecdd] px-4 text-[14px] font-bold text-[#7d756c]"
              >
                <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
                Open
              </button>
            </div>
          </div>
        </>
      )}
    </motion.article>
  )
}

function JourneyDetail({
  journey,
  onClose,
  setJourneys,
}: {
  journey: Journey
  onClose: () => void
  setJourneys: Dispatch<SetStateAction<Journey[]>>
}) {
  const [addingLog, setAddingLog] = useState(false)
  const [draftLog, setDraftLog] = useState('')
  const tips = journey.tips?.length ? journey.tips : makeTips(journey.title, journey.desiredOutcome ?? journey.subtitle ?? 'growth')
  const logs = journey.logs?.length
    ? journey.logs
    : [
        { id: '1', date: '14 Jun 2025', text: 'Spoke up first in the team meeting. Said exactly what I thought.' },
        { id: '2', date: '7 Jun 2025', text: 'Started a conversation with a stranger at the coffee shop. My hands were shaking but I did it.' },
        { id: '3', date: '2 Jun 2025', text: 'Did everything I said I would do today. Small but meaningful.' },
      ]

  function addLog() {
    const cleanLog = draftLog.trim()
    if (!cleanLog) return

    setJourneys((currentJourneys) =>
      currentJourneys.map((currentJourney) =>
        currentJourney.id === journey.id
          ? {
              ...currentJourney,
              logs: [{ id: crypto.randomUUID(), date: todayLabel(), text: cleanLog }, ...(currentJourney.logs ?? [])],
              entries: (currentJourney.logs?.length ?? currentJourney.entries ?? 0) + 1,
              lastUpdated: todayLabel(),
            }
          : currentJourney,
      ),
    )
    setDraftLog('')
    setAddingLog(false)
  }

  return (
    <main className="min-h-full overflow-hidden bg-[linear-gradient(160deg,#fffaf0_0%,#fff4d5_48%,#efd27c_100%)] px-4 pb-8 pt-5 text-[#20130d]">
      <button
        type="button"
        onClick={onClose}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ead8bd] bg-white/70 text-[#8b7b68]"
        aria-label="Close journey"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <section className="mt-6">
        <h1 className="font-['Playfair_Display'] text-[30px] font-semibold leading-tight">
          {journey.title}
        </h1>
        <p className="mt-2 text-[13px] leading-6 text-[#8d8071]">
          {journey.description ?? 'Build a steady practice around this growth area.'}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#c28b4a]">
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          Aori Coach Tips
        </h2>
        <div className="mt-3 space-y-3">
          {tips.map((tip, index) => (
            <div key={tip} className="flex items-center gap-3 rounded-[14px] bg-white/82 px-4 py-4 shadow-[0_10px_24px_rgba(130,91,43,0.08)]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ffe7a6] text-[11px] font-bold text-[#d89828]">
                {index + 1}
              </span>
              <p className="text-[13px] leading-5 text-[#766d66]">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#b3a18d]">
            <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
            My Log
          </h2>
          <button
            type="button"
            onClick={() => setAddingLog(true)}
            className="flex h-9 items-center gap-1 rounded-full bg-white/80 px-4 text-[12px] font-medium text-[#d97844] shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add entry
          </button>
        </div>

        {addingLog && (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              addLog()
            }}
            className="mt-3 rounded-[18px] bg-white/84 p-3 shadow-[0_10px_24px_rgba(130,91,43,0.08)]"
          >
            <textarea
              value={draftLog}
              onChange={(event) => setDraftLog(event.target.value)}
              autoFocus
              placeholder="What did you notice or practice?"
              className="min-h-20 w-full resize-none bg-transparent text-[13px] leading-5 text-[#6f6258] outline-none placeholder:text-[#b7a99b]"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setAddingLog(false)} className="h-9 rounded-[13px] px-3 text-[12px] font-semibold text-[#8d8071]">
                Cancel
              </button>
              <button type="submit" className="flex h-9 items-center gap-1.5 rounded-[13px] bg-[#e9793f] px-4 text-[12px] font-bold text-white">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Save
              </button>
            </div>
          </form>
        )}

        <div className="mt-3 space-y-3">
          {logs.map((log) => (
            <article key={log.id} className="rounded-[18px] bg-white/84 px-4 py-4 shadow-[0_10px_24px_rgba(130,91,43,0.08)]">
              <p className="text-[10px] font-medium text-[#e37c45]">{log.date}</p>
              <p className="mt-2 text-[13px] italic leading-5 text-[#6c625c]">
                “{log.text}”
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function CreateJourneySheet({
  pattern,
  change,
  outcome,
  setPattern,
  setChange,
  setOutcome,
  onClose,
  onCreate,
}: {
  pattern: string
  change: string
  outcome: string
  setPattern: (value: string) => void
  setChange: (value: string) => void
  setOutcome: (value: string) => void
  onClose: () => void
  onCreate: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 flex items-end bg-[#251612]/42 px-3 pb-3"
      onClick={onClose}
    >
      <motion.form
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        onSubmit={(event) => {
          event.preventDefault()
          onCreate()
        }}
        onClick={(event) => event.stopPropagation()}
        className="w-full rounded-[28px] bg-[#fffaf5] p-5 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-['Playfair_Display'] text-[28px] font-semibold leading-tight">
              New Growth Journey
            </h2>
            <p className="mt-2 text-[13px] leading-5 text-[#8d8071]">
              Turn a pattern you noticed into a small path you can practice.
            </p>
          </div>
          <button type="button" onClick={onClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#efd9ca] bg-[#fff7f0] text-[#a6532a]">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <Field
            label="What pattern did you notice?"
            value={pattern}
            onChange={setPattern}
            placeholder="Fear of being judged"
          />
          <Field
            label="What would you like to change?"
            value={change}
            onChange={setChange}
            placeholder="I stay quiet even when I have something to say."
            textarea
          />
          <Field
            label="How would you like it to feel instead?"
            value={outcome}
            onChange={setOutcome}
            placeholder="I want to trust my voice and speak calmly."
            textarea
          />
        </div>

        <button type="submit" className="mt-5 h-12 w-full rounded-[16px] bg-[#e9793f] text-[14px] font-bold text-white shadow-[0_12px_24px_rgba(181,87,42,0.18)]">
          Create Journey
        </button>
      </motion.form>
    </motion.div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  textarea?: boolean
}) {
  const inputClass = 'mt-2 w-full rounded-[16px] border border-[#ead8ca] bg-white/75 px-3 py-3 text-[13px] text-[#5f5149] outline-none placeholder:text-[#b7a99b] focus:border-[#e9793f]'

  return (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c28b4a]">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${inputClass} min-h-20 resize-none leading-5`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
    </label>
  )
}
