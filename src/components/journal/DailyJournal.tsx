import { motion } from "framer-motion";
import { Check, ChevronLeft, PenLine, Plus } from "lucide-react";
import GlassCard from "./GlassCard";
import type { JournalEntry } from "./types";

type DailyJournalProps = {
  entries: JournalEntry[];
  writing: boolean;
  setWriting: (writing: boolean) => void;
  draftTitle: string;
  setDraftTitle: (title: string) => void;
  draftBody: string;
  setDraftBody: (body: string) => void;
  onSave: () => void;
};

const todayLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

export default function DailyJournal({
  entries,
  writing,
  setWriting,
  draftTitle,
  setDraftTitle,
  draftBody,
  setDraftBody,
  onSave,
}: DailyJournalProps) {
  if (writing) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[calc(100vh-7rem)] bg-[#fff1df] px-5 pb-8 pt-14 text-[#7d746e]"
      >
        <div className="mb-12 grid grid-cols-[52px_1fr_52px] items-center gap-3">
          <button
            type="button"
            onClick={() => setWriting(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/35 text-[#8d8379] shadow-[0_8px_22px_rgba(111,92,78,0.10)] backdrop-blur-md transition hover:bg-white/55"
            aria-label="Back"
          >
            <ChevronLeft
              className="h-6 w-6"
              strokeWidth={2.1}
              aria-hidden="true"
            />
          </button>

          <p className="text-center text-base font-medium text-[#80746d]">
            {todayLabel}
          </p>

          <button
            type="button"
            onClick={onSave}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f4c479]/70 bg-[#f3b458]/80 text-white shadow-[0_10px_24px_rgba(211,132,38,0.22)] backdrop-blur-md transition hover:bg-[#eba744]"
            aria-label="Save entry"
          >
            <Check className="h-6 w-6" strokeWidth={2.15} aria-hidden="true" />
          </button>
        </div>

        <label htmlFor="journal-title" className="sr-only">
          Title
        </label>
        <input
          id="journal-title"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          placeholder="Title"
          className="h-10 w-full border-0 border-b border-[#e5d2bd] bg-transparent px-1 text-lg font-semibold text-[#6f655f] outline-none placeholder:text-[#b7aaa1]"
        />

        <label htmlFor="journal-body" className="sr-only">
          Journal entry
        </label>
        <textarea
          id="journal-body"
          value={draftBody}
          onChange={(event) => setDraftBody(event.target.value)}
          placeholder="Start writing..."
          className="mt-2 h-[520px] w-full resize-none bg-transparent px-1 text-lg leading-8 text-[#6f655f] outline-none placeholder:text-[#b7aaa1]"
        />
      </motion.div>
    );
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => setWriting(true)}
        className="flex w-full items-center justify-between rounded-[18px] border border-white bg-white/95 px-4 py-4 text-left text-[#4A351D] shadow-[0_12px_26px_rgba(126,75,48,0.08)] transition hover:bg-white"
      >
        <div>
          <h2 className="text-base font-semibold font-['Playfair_Display']">
            Write for today
          </h2>
          <p className="mt-1 text-sm text-[#a28d82]">
            Open a clean page and write freely.
          </p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1EA] border border-[#FFF4EE] text-[#dc6840]">
          <Plus className="h-5 w-5" aria-hidden="true" />
        </span>
      </button>

      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#ad9184]">
          Past Entries
        </h2>
        <div className="space-y-3">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <GlassCard glow="gold">
                <h3 className=" font-['Playfair_Display'] text-lg font-semibold text-[#4A351D]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-xs font-Regular text-[#E18B55]">
                  {entry.date}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#8e766c]">
                  {entry.preview}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
