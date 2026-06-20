import { useMemo, useState } from 'react'
import { Check, ChevronDown, ChevronUp, Plus, X } from 'lucide-react'
import GrowthRadar from '../components/GrowthRadar'
import { loadGrowthScores } from '../components/growthScores'

const orbLogo = new URL('../images/orbLogo.svg', import.meta.url).href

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

const vaultStorageKey = 'aori-identity-vault'

const vaultSections = [
  {
    id: 'strengths',
    label: 'Strengths',
    color: '#e86f3f',
  },
  { id: 'weaknesses', label: 'Weaknesses', color: '#df7da1' },
  { id: 'values', label: 'Values', color: '#d89a42' },
  { id: 'interests', label: 'Interests', color: '#9b81e8' },
  { id: 'hobbies', label: 'Hobbies', color: '#69adb0' },
  { id: 'goals', label: 'Goals', color: '#69b879' },
  { id: 'dreams', label: 'Dreams', color: '#ca69d9' },
]

const defaultVaultItems = {
  strengths: ['Deep empathy', 'Creative thinking', 'Persistence', 'Intuition'],
  weaknesses: ['Overthinking', 'Avoiding conflict', 'Seeking approval'],
  values: ['Honesty', 'Freedom', 'Growth', 'Kindness'],
  interests: ['Psychology', 'Design', 'Mindfulness', 'Music'],
  hobbies: ['Journaling', 'Walking', 'Reading', 'Creating'],
  goals: ['Trust myself more', 'Speak with confidence', 'Build steady routines'],
  dreams: ['Feel fully at home in myself', 'Create meaningful work'],
}

function loadVaultItems() {
  try {
    const stored = localStorage.getItem(vaultStorageKey)
    if (!stored) return defaultVaultItems

    return {
      ...defaultVaultItems,
      ...JSON.parse(stored),
    }
  } catch {
    localStorage.removeItem(vaultStorageKey)
    return defaultVaultItems
  }
}

function saveVaultItems(items) {
  localStorage.setItem(vaultStorageKey, JSON.stringify(items))
}

export default function Identity() {
  const [openSection, setOpenSection] = useState('strengths')
  const [vaultItems, setVaultItems] = useState(loadVaultItems)
  const [addingSection, setAddingSection] = useState('')
  const [draftItem, setDraftItem] = useState('')
  const scores = useMemo(() => loadGrowthScores(), [])

  function startAdding(sectionId) {
    setOpenSection(sectionId)
    setAddingSection(sectionId)
    setDraftItem('')
  }

  function addVaultItem(sectionId) {
    const cleanItem = draftItem.trim()
    if (!cleanItem) return

    setVaultItems((prev) => {
      const next = {
        ...prev,
        [sectionId]: [...(prev[sectionId] ?? []), cleanItem],
      }
      saveVaultItems(next)
      return next
    })

    setDraftItem('')
    setAddingSection('')
  }

  function removeVaultItem(sectionId, item) {
    setVaultItems((prev) => {
      const next = {
        ...prev,
        [sectionId]: (prev[sectionId] ?? []).filter((value) => value !== item),
      }
      saveVaultItems(next)
      return next
    })
  }

  return (
    <main className="min-h-full overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_38%,#F8D9BA_70%,#F3CC95_100%)] px-4 pb-8 pt-7 text-[#251612]">
      <header className="text-center">
        <img
          src={orbLogo}
          alt=""
          className="mx-auto mb-3 h-[108px] w-[108px] object-contain drop-shadow-[0_18px_35px_rgba(232,104,61,0.18)]"
          aria-hidden="true"
        />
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
          const items = vaultItems[section.id] ?? []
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
                  <span className="text-[10px] text-[#c2ada1]">{items.length}</span>
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#c0ab9f]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#c0ab9f]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((chip) => (
                    <span key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-[#f4d6c4] bg-[#fff2e9] px-3 py-1.5 text-[11px] font-medium text-[#d86a36]">
                      {chip}
                      <button
                        type="button"
                        onClick={() => removeVaultItem(section.id, chip)}
                        className="-mr-1 flex h-4 w-4 items-center justify-center rounded-full text-[#c98a68]"
                        aria-label={`Remove ${chip}`}
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                  {addingSection === section.id ? (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault()
                        addVaultItem(section.id)
                      }}
                      className="flex h-8 min-w-[170px] flex-1 items-center gap-1 rounded-full border border-[#ded4cd] bg-white px-2"
                    >
                      <input
                        value={draftItem}
                        onChange={(event) => setDraftItem(event.target.value)}
                        autoFocus
                        placeholder={`Add ${section.label.toLowerCase()}`}
                        className="min-w-0 flex-1 bg-transparent px-1 text-[11px] text-[#7d6256] outline-none placeholder:text-[#c0aaa0]"
                      />
                      <button type="submit" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e9793f] text-white">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startAdding(section.id)}
                      className="flex items-center gap-1 rounded-full border border-[#ded4cd] bg-[#f9f4ef] px-3 py-1.5 text-[11px] font-medium text-[#a18a7e]"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Add
                    </button>
                  )}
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
