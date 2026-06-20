import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AffirmationsJournal from "../components/journal/AffirmationsJournal";
import DailyJournal from "../components/journal/DailyJournal";
import GratitudeJournal from "../components/journal/GratitudeJournal";

const orbLogo = new URL("../images/orbLogo.svg", import.meta.url).href;

const defaultJournalEntries = [
  {
    id: "1",
    title: "Learning to Trust Myself",
    date: "12 May 2025",
    preview: "Today I noticed...",
  },
  {
    id: "2",
    title: "Feeling More Confident",
    date: "11 May 2025",
    preview: "Something shifted today...",
  },
  {
    id: "3",
    title: "My Biggest Realization",
    date: "10 May 2025",
    preview: "I realized that...",
  },
];

const journalStorageKey = "aori-journal-entries";
const gratitudeStorageKey = "aori-gratitude-entries";

function getStoredJournalEntries() {
  const storedEntries = localStorage.getItem(journalStorageKey);

  if (!storedEntries) return defaultJournalEntries;

  try {
    const parsedEntries = JSON.parse(storedEntries);

    return Array.isArray(parsedEntries) ? parsedEntries : defaultJournalEntries;
  } catch {
    localStorage.removeItem(journalStorageKey);
    return defaultJournalEntries;
  }
}

const defaultGratitudeEntries = [
  {
    id: "1",
    period: "morning",
    date: "14 Jun 2026",
    items: [
      "The quiet before sunrise",
      "My warm cup of tea",
      "A kind message from a friend",
    ],
  },
  {
    id: "2",
    period: "evening",
    date: "13 Jun 2026",
    items: [
      "A conversation that changed my perspective",
      "The feeling of finishing something important",
      "Laughter shared over nothing",
    ],
  },
  {
    id: "3",
    period: "morning",
    date: "13 Jun 2026",
    items: [
      "Fresh air through the window",
      "A slow breakfast",
      "The courage to begin again",
    ],
  },
  {
    id: "4",
    period: "morning",
    date: "12 Jun 2026",
    items: [
      "Soft morning light",
      "A clear mind after resting",
      "Music that made me feel grounded",
    ],
  },
  {
    id: "5",
    period: "evening",
    date: "12 Jun 2026",
    items: [
      "Finishing a task I avoided",
      "A peaceful walk outside",
      "Feeling proud of a small choice",
    ],
  },
  {
    id: "6",
    period: "evening",
    date: "11 Jun 2026",
    items: [
      "A quiet moment before sleep",
      "Being honest with myself",
      "A warm meal at the end of the day",
    ],
  },
];

function getStoredGratitudeEntries() {
  const storedEntries = localStorage.getItem(gratitudeStorageKey);

  if (!storedEntries) return defaultGratitudeEntries;

  try {
    const parsedEntries = JSON.parse(storedEntries);

    return Array.isArray(parsedEntries) ? parsedEntries : defaultGratitudeEntries;
  } catch {
    localStorage.removeItem(gratitudeStorageKey);
    return defaultGratitudeEntries;
  }
}

const tabs = [
  { id: "daily", label: "Daily" },
  { id: "gratitude", label: "Gratitude" },
  { id: "affirmations", label: "Affirmations" },
];

export default function Journal() {
  const [activeTab, setActiveTab] = useState("daily");
  const [journalEntries, setJournalEntries] = useState(getStoredJournalEntries);
  const [gratitudeEntries, setGratitudeEntries] = useState(getStoredGratitudeEntries);
  const [writing, setWriting] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [gratitudePeriod, setGratitudePeriod] = useState("morning");
  const [gratitudeInputs, setGratitudeInputs] = useState(["", "", ""]);
  const [affirmations, setAffirmations] = useState([
    { id: "1", text: "I trust myself." },
    { id: "2", text: "I am capable of growth." },
    { id: "3", text: "I become more confident every day." },
    { id: "4", text: "My voice deserves to be heard." },
  ]);
  const [newAff, setNewAff] = useState("");
  const [addingAff, setAddingAff] = useState(false);

  function saveDraft() {
    const cleanTitle = draftTitle.trim();
    const cleanBody = draftBody.trim();

    if (cleanTitle || cleanBody) {
      const newEntry = {
        id: crypto.randomUUID(),
        title: cleanTitle || "Untitled Entry",
        date: new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date()),
        preview: cleanBody
          ? `${cleanBody.slice(0, 80)}${cleanBody.length > 80 ? "..." : ""}`
          : "No preview yet.",
      };

      setJournalEntries((prev) => {
        const nextEntries = [newEntry, ...prev];
        localStorage.setItem(journalStorageKey, JSON.stringify(nextEntries));
        return nextEntries;
      });
    }

    setDraftTitle("");
    setDraftBody("");
    setWriting(false);
  }

  function saveGratitude() {
    const cleanItems = gratitudeInputs
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (cleanItems.length === 0) return;

    const newEntry = {
      id: crypto.randomUUID(),
      period: gratitudePeriod,
      date: new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
      items: cleanItems,
    };

    setGratitudeEntries((prev) => {
      const nextEntries = [newEntry, ...prev];
      localStorage.setItem(gratitudeStorageKey, JSON.stringify(nextEntries));
      return nextEntries;
    });

    setGratitudeInputs(["", "", ""]);
  }

  function saveAffirmation() {
    const text = newAff.trim();

    if (!text) return;

    setAffirmations((prev) => [...prev, { id: crypto.randomUUID(), text }]);
    setNewAff("");
    setAddingAff(false);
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
    );
  }

  return (
    <main className="relative min-h-full w-full max-w-[430px] overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_35%,#FFDCC8_65%,#FFD0BC_100%)] px-5 pb-8 pt-8 text-[#251612]">
      <div className="pointer-events-none absolute -left-16 -top-14 h-44 w-44 rounded-full bg-[#fff8d9]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-72 h-56 w-56 rounded-full bg-[#ff9f89]/35 blur-3xl" />

      <header className="relative z-10 mb-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <img
            src={orbLogo}
            alt=""
            className="mx-auto mb-3 h-[108px] w-[108px] object-contain drop-shadow-[0_18px_35px_rgba(232,104,61,0.18)]"
            aria-hidden="true"
          />
          <h1 className="font-['Playfair_Display'] text-[38px] font-semibold leading-none">
            Journal
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#9b8175]">
            Your space for honest reflection
          </p>
        </motion.div>
      </header>

      <div className="relative z-10 mb-5 grid h-12 grid-cols-3 gap-1.5 rounded-full border border-white/70 bg-white/35 p-1.5 shadow-[0_8px_24px_rgba(126,75,48,0.06)] backdrop-blur-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={[
              "flex h-9 min-w-0 items-center justify-center rounded-full border px-1 text-[11px] font-semibold transition",
              activeTab === tab.id
                ? "border-[#F4622A]/35 bg-white text-[#dc6840] shadow-sm"
                : "border-transparent bg-transparent text-[#8f7b72]",
            ].join(" ")}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {activeTab === "daily" && (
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
            {activeTab === "gratitude" && (
              <GratitudeJournal
                entries={gratitudeEntries}
                gratitudePeriod={gratitudePeriod}
                setGratitudePeriod={setGratitudePeriod}
                gratitudeInputs={gratitudeInputs}
                setGratitudeInputs={setGratitudeInputs}
                onSave={saveGratitude}
              />
            )}
            {activeTab === "affirmations" && (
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
  );
}
