import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AffirmationsJournal from '../components/journal/AffirmationsJournal'
import DailyJournal from '../components/journal/DailyJournal'
import GratitudeJournal from '../components/journal/GratitudeJournal'

const defaultJournalEntries = [
  { id: '1', title: 'Learning to Trust Myself', date: '12 May 2025', preview: 'Today I noticed...' },
  { id: '2', title: 'Feeling More Confident', date: '11 May 2025', preview: 'Something shifted today...' },
  { id: '3', title: 'My Biggest Realization', date: '10 May 2025', preview: 'I realized that...' },
]

const journalStorageKey = 'aori-journal-entries'

function getStoredJournalEntries() {
  const storedEntries = localStorage.getItem(journalStorageKey)

  if (!storedEntries) return defaultJournalEntries

  try {
    const parsedEntries = JSON.parse(storedEntries)

    return Array.isArray(parsedEntries) ? parsedEntries : defaultJournalEntries
  } catch {
    localStorage.removeItem(journalStorageKey)
    return defaultJournalEntries
  }
}

const gratitudeEntries = [
  {
    id: '1',
    period: 'morning',
    date: '14 Jun 2026',
    items: ['The quiet before sunrise', 'My warm cup of tea', 'A kind message from a friend'],
  },
  {
    id: '2',
    period: 'evening',
    date: '13 Jun 2026',
    items: [
      'A conversation that changed my perspective',
      'The feeling of finishing something important',
      'Laughter shared over nothing',
    ],
  },
]

const tabs = [
  { id: 'daily', label: 'Daily' },
  { id: 'gratitude', label: 'Gratitude' },
  { id: 'affirmations', label: 'Affirmations' },
]

export default function Journal() {
  const [activeTab, setActiveTab] = useState('daily')
  const [journalEntries, setJournalEntries] = useState(getStoredJournalEntries)
  const [writing, setWriting] = useState(false)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftBody, setDraftBody] = useState('')
  const [gratitudePeriod, setGratitudePeriod] = useState('morning')
  const [gratitudeInputs, setGratitudeInputs] = useState(['', '', ''])
  const [affirmations, setAffirmations] = useState([
    { id: '1', text: 'I trust myself.' },
    { id: '2', text: 'I am capable of growth.' },
    { id: '3', text: 'I become more confident every day.' },
    { id: '4', text: 'My voice deserves to be heard.' },
  ])
  const [newAff, setNewAff] = useState('')
  const [addingAff, setAddingAff] = useState(false)

  function saveDraft() {
    const cleanTitle = draftTitle.trim()
    const cleanBody = draftBody.trim()

    if (cleanTitle || cleanBody) {
      const newEntry = {
        id: crypto.randomUUID(),
        title: cleanTitle || 'Untitled Entry',
        date: new Intl.DateTimeFormat('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date()),
        preview: cleanBody ? `${cleanBody.slice(0, 80)}${cleanBody.length > 80 ? '...' : ''}` : 'No preview yet.',
      }

      setJournalEntries((prev) => {
        const nextEntries = [newEntry, ...prev]
        localStorage.setItem(journalStorageKey, JSON.stringify(nextEntries))
        return nextEntries
      })
    }

    setDraftTitle('')
    setDraftBody('')
    setWriting(false)
  }

  function saveGratitude() {
    setGratitudeInputs(['', '', ''])
  }

  function saveAffirmation() {
    const text = newAff.trim()

    if (!text) return

    setAffirmations((prev) => [...prev, { id: crypto.randomUUID(), text }])
    setNewAff('')
    setAddingAff(false)
  }

  if (writing) {
    return (
      <main className="relative min-h-full w-full max-w-[430px] overflow-hidden bg-[#fff1df] text-[#251612]">
        <DailyJournal
          entries={journalEntries}
          writing={writing}
          setWriting={setWriting}
          draftTitle={draftTitle}
          setDraftTitle={setDraftTitle}
          draftBody={draftBody}
          setDraftBody={setDraftBody}
          onSave={saveDraft}
        />
      </main>
    )
  }

  return (
    <main className="relative min-h-full w-full max-w-[430px] overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_35%,#FFDCC8_65%,#FFD0BC_100%)] px-5 pb-8 pt-8 text-[#251612]">
      <div className="pointer-events-none absolute -left-16 -top-14 h-44 w-44 rounded-full bg-[#fff8d9]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-72 h-56 w-56 rounded-full bg-[#ff9f89]/35 blur-3xl" />

      <header className="relative z-10 mb-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <h1 className="font-['Playfair_Display'] text-[38px] font-semibold leading-none">Journal</h1>
          <p className="mt-2 text-sm leading-6 text-[#9b8175]">Your space for honest reflection</p>
        </motion.div>
      </header>

      <div className="relative z-10 mb-5 grid grid-cols-3 gap-2 rounded-full bg-white/35 p-1.5 backdrop-blur-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={[
              'h-9 rounded-full text-xs font-semibold transition',
              activeTab === tab.id ? 'bg-white text-[#dc6840] shadow-sm' : 'text-[#9b8175]',
            ].join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {activeTab === 'daily' && (
              <DailyJournal
                entries={journalEntries}
                writing={writing}
                setWriting={setWriting}
                draftTitle={draftTitle}
                setDraftTitle={setDraftTitle}
                draftBody={draftBody}
                setDraftBody={setDraftBody}
                onSave={saveDraft}
              />
            )}
            {activeTab === 'gratitude' && (
              <GratitudeJournal
                entries={gratitudeEntries}
                gratitudePeriod={gratitudePeriod}
                setGratitudePeriod={setGratitudePeriod}
                gratitudeInputs={gratitudeInputs}
                setGratitudeInputs={setGratitudeInputs}
                onSave={saveGratitude}
              />
            )}
            {activeTab === 'affirmations' && (
              <AffirmationsJournal
                affirmations={affirmations}
                setAffirmations={setAffirmations}
                addingAff={addingAff}
                setAddingAff={setAddingAff}
                newAff={newAff}
                setNewAff={setNewAff}
                onSave={saveAffirmation}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  )
}
