import type { Dispatch, SetStateAction } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, Star, X } from 'lucide-react'
import GlassCard from './GlassCard'
import type { Affirmation } from './types'

type AffirmationsJournalProps = {
  affirmations: Affirmation[]
  setAffirmations: Dispatch<SetStateAction<Affirmation[]>>
  addingAff: boolean
  setAddingAff: (adding: boolean) => void
  newAff: string
  setNewAff: (value: string) => void
  onSave: () => void
}

export default function AffirmationsJournal({
  affirmations,
  setAffirmations,
  addingAff,
  setAddingAff,
  newAff,
  setNewAff,
  onSave,
}: AffirmationsJournalProps) {
  return (
    <div className="space-y-3">
      <AnimatePresence>
        {affirmations.map((aff) => (
          <motion.div
            key={aff.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <GlassCard glow="lavender">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff4d8] text-[#d99c2d]"
                >
                  <Star className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="flex-1 font-['Playfair_Display'] text-xl italic leading-7 text-[#251612]">
                  {aff.text}
                </p>
                <button
                  type="button"
                  onClick={() => setAffirmations((prev) => prev.filter((item) => item.id !== aff.id))}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/60 text-[#ad9184]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </AnimatePresence>

      {addingAff ? (
        <GlassCard glow="rose" className="flex items-center gap-2">
          <input
            value={newAff}
            onChange={(event) => setNewAff(event.target.value)}
            placeholder="Write a new affirmation"
            className="h-10 min-w-0 flex-1 rounded-full border border-white/70 bg-white/65 px-4 text-sm outline-none placeholder:text-[#b79f94]"
          />
          <button
            type="button"
            onClick={onSave}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dc6840] text-white"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
          </button>
        </GlassCard>
      ) : (
        <motion.button
          type="button"
          onClick={() => setAddingAff(true)}
          whileTap={{ scale: 0.99 }}
          className="flex min-h-20 w-full items-center justify-center gap-2 rounded-[20px] border border-dashed border-[#df9b82] bg-white/30 text-sm font-semibold text-[#dc6840] backdrop-blur"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add affirmation
        </motion.button>
      )}
    </div>
  )
}
