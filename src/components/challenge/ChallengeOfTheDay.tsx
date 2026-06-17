import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Brain,
  Check,
  Flame,
  Heart,
  Leaf,
  Mountain,
  Sparkles,
  Sun,
  Target,
  X,
  type LucideIcon,
} from 'lucide-react'
import type { Category } from '../GrowthRadar'
import { loadGrowthScores, saveGrowthScores } from '../growthScores'

interface Challenge {
  id: string
  title: string
  description: string
  category: Category
}

type Emotion = 'Good' | 'Fine' | 'Bad' | 'Anxious' | 'Proud'

const CATEGORY_META: Record<
  Category,
  { color: string; gradient: string; icon: LucideIcon }
> = {
  Confidence: { color: '#d86a36', gradient: 'from-[#fff2dc] to-[#ffc58e]', icon: Sun },
  Awareness: { color: '#9b6dd8', gradient: 'from-[#f3eaff] to-[#d7c0ff]', icon: Brain },
  Discipline: { color: '#6b7f4f', gradient: 'from-[#f2f6dc] to-[#c9d99b]', icon: Target },
  Presence: { color: '#4c8f86', gradient: 'from-[#e7fbf5] to-[#aee5da]', icon: Leaf },
  Compassion: { color: '#d86f82', gradient: 'from-[#fff0f4] to-[#ffc6d2]', icon: Heart },
  Courage: { color: '#c56b3f', gradient: 'from-[#fff0df] to-[#f0a878]', icon: Mountain },
  Passion: { color: '#e35b45', gradient: 'from-[#fff0e9] to-[#ff9d87]', icon: Flame },
  Wisdom: { color: '#ad7b2f', gradient: 'from-[#fff7df] to-[#e7c26f]', icon: Sparkles },
}

const POOL: Challenge[] = [
  { id: 'confidence-voice', title: 'Use your voice once', description: 'Say one honest thing today that you would normally keep to yourself.', category: 'Confidence' },
  { id: 'awareness-pause', title: 'Pause before reacting', description: 'Notice one emotional reaction and name what is underneath it.', category: 'Awareness' },
  { id: 'discipline-first-step', title: 'Do the first ten minutes', description: 'Pick one task you avoid and give it ten focused minutes.', category: 'Discipline' },
  { id: 'presence-senses', title: 'Return to your senses', description: 'Spend three minutes noticing what you can see, hear and feel.', category: 'Presence' },
  { id: 'compassion-soften', title: 'Soften your inner voice', description: 'Rewrite one harsh thought as if you were speaking to a close friend.', category: 'Compassion' },
  { id: 'courage-small-risk', title: 'Take a small brave step', description: 'Do one tiny thing that feels honest but slightly uncomfortable.', category: 'Courage' },
  { id: 'passion-play', title: 'Make room for aliveness', description: 'Spend fifteen minutes on something that makes you feel awake.', category: 'Passion' },
  { id: 'wisdom-reflect', title: 'Ask what this teaches you', description: 'Write one lesson hidden inside something difficult from this week.', category: 'Wisdom' },
  { id: 'confidence-posture', title: 'Move like you belong', description: 'Walk into one room today with relaxed shoulders and steady breath.', category: 'Confidence' },
  { id: 'presence-single-task', title: 'Single-task one moment', description: 'Do one daily action without multitasking or checking your phone.', category: 'Presence' },
  { id: 'courage-boundary', title: 'Protect one boundary', description: 'Say no, ask for time, or name one need clearly.', category: 'Courage' },
  { id: 'awareness-pattern', title: 'Spot the pattern', description: 'Notice one repeated thought and ask what it is trying to protect.', category: 'Awareness' },
]

function pickThree(): Challenge[] {
  return [...POOL].sort(() => Math.random() - 0.5).slice(0, 3)
}

export default function ChallengeOfTheDay() {
  const navigate = useNavigate()
  const [showPicker, setShowPicker] = useState(false)
  const [showCompletion, setShowCompletion] = useState(false)
  const [options, setOptions] = useState<Challenge[]>([])
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [completed, setCompleted] = useState(false)
  const [emotion, setEmotion] = useState<Emotion | null>(null)
  const [savedEmotion, setSavedEmotion] = useState<Emotion | null>(null)
  const [, setScores] = useState<Record<Category, number>>(() => loadGrowthScores())

  const sheetOpen = showPicker || showCompletion
  const meta = challenge ? CATEGORY_META[challenge.category] : null
  const Icon = meta?.icon

  function openPicker() {
    setOptions(pickThree())
    setShowPicker(true)
  }

  function selectChallenge(nextChallenge: Challenge) {
    setChallenge(nextChallenge)
    setCompleted(false)
    setSavedEmotion(null)
    setEmotion(null)
    setShowPicker(false)
  }

  function finishChallenge(nextEmotion: Emotion | null) {
    if (!challenge) return
    setCompleted(true)
    setSavedEmotion(nextEmotion)
    setEmotion(null)
    setShowCompletion(false)
    setScores((prev) => {
      const next = {
        ...prev,
        [challenge.category]: Math.min(100, prev[challenge.category] + 13),
      }
      saveGrowthScores(next)
      return next
    })
  }

  return (
    <div className="relative min-h-full overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_40%,#FFDCC8_70%,#FFD0BC_100%)] px-5 pb-8 pt-8 text-[#251612]">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c46f45]">Today</p>
        <h1 className="mt-2 font-['Playfair_Display'] text-[38px] font-semibold leading-none">Home</h1>
        <p className="mt-2 text-sm leading-6 text-[#9b8175]">Choose one small challenge and let it shape your day.</p>
      </header>

      <section>
        {!challenge ? (
          <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] border border-white/75 bg-white/58 p-5 shadow-[0_18px_40px_rgba(126,75,48,0.12)] backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1e8] text-[#e26032]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-['Playfair_Display'] text-3xl font-semibold">Challenge of the Day</h2>
            <p className="mt-3 text-sm leading-6 text-[#806b61]">Generate three gentle prompts and pick the one that feels most alive.</p>
            <button type="button" onClick={openPicker} className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl bg-[#f17746] text-sm font-bold text-white shadow-[0_12px_26px_rgba(226,96,50,0.20)]">
              Generate Challenges
            </button>
          </motion.article>
        ) : (
          <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className={`rounded-[24px] border border-white/80 bg-gradient-to-br ${meta?.gradient} p-5 shadow-[0_18px_40px_rgba(126,75,48,0.14)]`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: meta?.color }}>{challenge.category}</p>
                <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight">{challenge.title}</h2>
              </div>
              {Icon && (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70" style={{ color: meta?.color }}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
              )}
            </div>
            <p className="mt-4 text-sm leading-6 text-[#6f5b52]">{challenge.description}</p>
            {savedEmotion && <p className="mt-4 rounded-2xl bg-white/60 px-4 py-3 text-sm font-semibold text-[#7a6257]">You felt: {savedEmotion}</p>}
            {!completed ? (
              <div className="mt-6 grid gap-3">
                <button type="button" onClick={() => setShowCompletion(true)} className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-sm font-bold text-[#d65d36] shadow-sm">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Complete Challenge
                </button>
                <button type="button" onClick={openPicker} className="h-11 rounded-2xl border border-white/80 bg-white/35 text-sm font-bold text-[#7a6257]">Change Challenge</button>
              </div>
            ) : (
              <button type="button" onClick={() => navigate('/identity')} className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#d65d36] shadow-sm">View Growth Results</button>
            )}
          </motion.article>
        )}
      </section>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex items-end bg-[#251612]/45 px-3 pb-3" onClick={() => {
            setShowPicker(false)
            setShowCompletion(false)
          }}>
            {showPicker && <ChallengePicker options={options} onSelect={selectChallenge} onClose={() => setShowPicker(false)} />}
            {showCompletion && <CompletionSheet emotion={emotion} setEmotion={setEmotion} onBack={() => setShowCompletion(false)} onSkip={() => finishChallenge(null)} onSave={() => finishChallenge(emotion)} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Sheet({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }} className={`max-h-[82%] w-full overflow-y-auto rounded-[28px] bg-[#fffaf5] p-5 shadow-2xl ${className}`} onClick={(event) => event.stopPropagation()}>
      {children}
    </motion.div>
  )
}

function ChallengePicker({ options, onSelect, onClose }: { options: Challenge[]; onSelect: (challenge: Challenge) => void; onClose: () => void }) {
  return (
    <Sheet>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-['Playfair_Display'] text-3xl font-semibold">Pick a challenge</h2>
          <p className="mt-1 text-sm text-[#8f7b72]">Choose what fits today.</p>
        </div>
        <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3ebe3]">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-3">
        {options.map((option, index) => {
          const meta = CATEGORY_META[option.category]
          const Icon = meta.icon
          return (
            <motion.button key={option.id} type="button" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} onClick={() => onSelect(option)} className={`w-full rounded-[22px] border border-white bg-gradient-to-br ${meta.gradient} p-4 text-left shadow-sm`}>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/70" style={{ color: meta.color }}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: meta.color }}>{option.category}</p>
                  <h3 className="mt-1 text-base font-bold text-[#251612]">{option.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-[#6f5b52]">{option.description}</p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </Sheet>
  )
}

function CompletionSheet({ emotion, setEmotion, onBack, onSkip, onSave }: { emotion: Emotion | null; setEmotion: (emotion: Emotion) => void; onBack: () => void; onSkip: () => void; onSave: () => void }) {
  const emotions: Emotion[] = ['Good', 'Fine', 'Bad', 'Anxious', 'Proud']
  return (
    <Sheet>
      <h2 className="font-['Playfair_Display'] text-3xl font-semibold">How did it make you feel?</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {emotions.map((item) => (
          <button key={item} type="button" onClick={() => setEmotion(item)} className={['h-12 rounded-2xl border text-sm font-bold transition', emotion === item ? 'border-[#f17746] bg-[#fff0e6] text-[#d65d36]' : 'border-[#f0dfd2] bg-white text-[#7a6257]'].join(' ')}>
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2">
        <button type="button" onClick={onBack} className="h-11 rounded-2xl bg-[#f4ece5] text-sm font-bold text-[#7a6257]">Back</button>
        <button type="button" onClick={onSkip} className="h-11 rounded-2xl bg-white text-sm font-bold text-[#7a6257]">Skip</button>
        <button type="button" onClick={onSave} className="h-11 rounded-2xl bg-[#f17746] text-sm font-bold text-white">Save</button>
      </div>
    </Sheet>
  )
}
