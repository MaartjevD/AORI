import type { Dispatch, SetStateAction } from 'react'
import { motion } from 'framer-motion'
import { CircleDot, Sparkle } from 'lucide-react'

export type Journey = {
  id: string
  title: string
  subtitle?: string
  description?: string
  progress?: number
  accent?: string
  entries?: number
  lastUpdated?: string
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
}

export default function GrowScreen({
  journeys,
  setJourneys,
  focusJourneyId,
  onSetFocus,
}: GrowScreenProps) {
  const focusJourney = journeys.find((journey) => journey.id === focusJourneyId) ?? fallbackJourney
  const otherJourneys = journeys.filter((journey) => journey.id !== focusJourney.id)

  function handleOpen(journeyId: string) {
    setJourneys((currentJourneys) =>
      currentJourneys.map((journey) =>
        journey.id === journeyId ? { ...journey } : journey,
      ),
    )
  }

  return (
    <main className="min-h-full overflow-hidden bg-[radial-gradient(circle_at_50%_7%,#fffaf0_0%,#fff8ec_22%,#f9e8b5_72%,#efd27c_100%)] px-5 pb-7 pt-6 text-[#20130d]">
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

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="space-y-2"
        >
          <h1 className="font-['Playfair_Display'] text-[34px] font-semibold leading-none tracking-normal text-[#140b08]">
            Growth Journeys
          </h1>
          <p className="text-[15px] leading-6 text-[#a89585]">
            Transform patterns into possibilities
          </p>
        </motion.div>
      </header>

      <section>
        <JourneyCard
          journey={focusJourney}
          isFocus
          onOpen={handleOpen}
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
              onOpen={handleOpen}
              onSetFocus={onSetFocus}
            />
          ))}
        </div>
      </section>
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
  const entries = journey.entries ?? Math.max(1, Math.round((journey.progress ?? 20) / 20))

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={
        isFocus
          ? 'overflow-hidden rounded-[22px] bg-white shadow-[0_18px_38px_rgba(145,91,41,0.14)]'
          : 'rounded-[22px] border border-white/90 bg-[#fffaf0]/80 p-4 shadow-[0_12px_28px_rgba(130,91,43,0.08)] backdrop-blur'
      }
    >
      {isFocus ? (
        <>
          <div className="relative overflow-hidden bg-gradient-to-r from-[#df673c] to-[#eba172] px-5 pb-7 pt-4 text-white">
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/25" />
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-white/90" />
              Current Focus
            </p>
            <h3 className="mt-5 font-['Playfair_Display'] text-[28px] font-semibold leading-none">
              {journey.title}
            </h3>
          </div>

          <div className="px-5 pb-4 pt-4">
            <p className="text-[15px] leading-7 text-[#7f7a78]">
              {journey.description ?? 'Build a steady practice around this growth area.'}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="min-w-0 text-[13px] text-[#aaa19c]">
                {entries} entries - Last: {journey.lastUpdated ?? 'Today'}
              </p>
              <button
                type="button"
                onClick={() => onOpen(journey.id)}
                className="flex h-10 min-w-20 items-center justify-center rounded-full bg-[#df764e] px-4 text-[14px] font-bold text-white"
              >
                Open
              </button>
            </div>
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
                className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#f1c9b0] bg-[#fff3e7] px-4 text-[14px] font-bold text-[#e46832]"
              >
                <CircleDot className="h-4 w-4" aria-hidden="true" />
                Set as Focus
              </button>
              <button
                type="button"
                onClick={() => onOpen(journey.id)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#d8d0c4] bg-[#f3ecdd] px-4 text-[14px] font-bold text-[#7d756c]"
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
