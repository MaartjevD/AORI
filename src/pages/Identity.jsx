import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react'
import GrowthRadar from '../components/GrowthRadar'
import { loadGrowthScores } from '../components/growthScores'

const categoryOrder = [
  'Confidence',
  'Awareness',
  'Discipline',
  'Presence',
  'Compassion',
  'Courage',
  'Passion',
  'Wisdom',
]

const vaultSections = [
  {
    id: 'strengths',
    label: 'Strengths',
    count: 4,
    color: '#e86f3f',
    chips: ['Deep empathy', 'Creative thinking', 'Persistence', 'Intuition'],
  },
  { id: 'weaknesses', label: 'Weaknesses', count: 3, color: '#df7da1', chips: [] },
  { id: 'values', label: 'Values', count: 4, color: '#d89a42', chips: [] },
  { id: 'interests', label: 'Interests', count: 4, color: '#9b81e8', chips: [] },
  { id: 'hobbies', label: 'Hobbies', count: 4, color: '#69adb0', chips: [] },
  { id: 'goals', label: 'Goals', count: 3, color: '#69b879', chips: [] },
  { id: 'dreams', label: 'Dreams', count: 2, color: '#ca69d9', chips: [] },
]

export default function Identity() {
  const [openSection, setOpenSection] = useState('strengths')
  const scores = useMemo(() => loadGrowthScores(), [])

  return (
    <main className="min-h-full overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_38%,#F8D9BA_70%,#F3CC95_100%)] px-4 pb-8 pt-7 text-[#251612]">
      <header className="text-center">
        <h1 className="font-['Playfair_Display'] text-[30px] font-semibold leading-none">Identity</h1>
        <p className="mt-1 text-[12px] text-[#a18a7e]">Your evolving self</p>
      </header>

      <SectionTitle>Patterns Detected</SectionTitle>
      <section className="rounded-[18px] border border-white/80 bg-white/70 p-4 shadow-[0_14px_35px_rgba(151,81,45,0.12)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#e46635]">
            <span className="h-2 w-2 rounded-full bg-[#f4622a]" />
            Current Focus
          </div>
          <span className="rounded-full border border-[#f4d6c4] bg-[#fff7ef] px-3 py-1 text-[10px] font-medium text-[#c8663b]">
            Working on this
          </span>
        </div>
        <h2 className="mt-5 font-['Playfair_Display'] text-[22px] font-semibold">Fear of Failure</h2>
        <p className="mt-2 text-[12px] leading-5 text-[#8a756a]">
          You often hold back to avoid the risk of being wrong or judged by others.
        </p>
      </section>

      <SectionTitle>Growth Web</SectionTitle>
      <section className="rounded-[18px] border border-white/80 bg-white/72 px-3 py-4 shadow-[0_18px_42px_rgba(151,81,45,0.14)] backdrop-blur-xl">
        <GrowthRadar scores={scores} height={255} />
        <div className="mt-2 grid grid-cols-4 gap-y-3 text-center">
          {categoryOrder.map((category) => (
            <div key={category}>
              <p className="text-[10px] text-[#b09a8f]">{category}</p>
              <p className="mt-1 text-[13px] font-semibold text-[#f4622a]">{scores[category]}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionTitle>Identity Vault</SectionTitle>
      <section className="space-y-2.5">
        {vaultSections.map((section) => {
          const isOpen = openSection === section.id
          return (
            <article key={section.id} className="rounded-[17px] border border-white/80 bg-white/72 px-4 py-3 shadow-[0_10px_28px_rgba(151,81,45,0.09)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setOpenSection(isOpen ? '' : section.id)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="flex items-center gap-3 text-[13px] font-medium text-[#786960]">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: section.color }} />
                  {section.label}
                  <span className="text-[10px] text-[#c2ada1]">{section.count}</span>
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#c0ab9f]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#c0ab9f]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {section.chips.map((chip) => (
                    <span key={chip} className="rounded-full border border-[#f4d6c4] bg-[#fff2e9] px-3 py-1.5 text-[11px] font-medium text-[#d86a36]">
                      {chip}
                    </span>
                  ))}
                  <button type="button" className="flex items-center gap-1 rounded-full border border-[#ded4cd] bg-[#f9f4ef] px-3 py-1.5 text-[11px] font-medium text-[#a18a7e]">
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Add
                  </button>
                </div>
              )}
            </article>
          )
        })}
      </section>
    </main>
  )
}

function SectionTitle({ children }) {
  return (
    <h2 className="mb-2 mt-8 text-[11px] font-medium uppercase tracking-[0.28em] text-[#b79f91]">
      {children}
    </h2>
  )
}
