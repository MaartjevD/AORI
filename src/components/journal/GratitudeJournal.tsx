import { Heart } from "lucide-react";
import GlassCard from "./GlassCard";
import type { GratitudeEntry } from "./types";

type GratitudeJournalProps = {
  entries: GratitudeEntry[];
  gratitudePeriod: "morning" | "evening";
  setGratitudePeriod: (period: "morning" | "evening") => void;
  gratitudeInputs: string[];
  setGratitudeInputs: (inputs: string[]) => void;
  onSave: () => void;
};

export default function GratitudeJournal({
  entries,
  gratitudePeriod,
  setGratitudePeriod,
  gratitudeInputs,
  setGratitudeInputs,
  onSave,
}: GratitudeJournalProps) {
  const promptTitle =
    gratitudePeriod === "morning"
      ? "3 things I am grateful for today"
      : "3 beautiful things that happened today";
  const placeholders = [
    "I am grateful for...",
    "Another beautiful thing...",
    "And also...",
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-white/35 p-1 backdrop-blur-xl">
        {(["morning", "evening"] as const).map((period) => (
          <button
            key={period}
            type="button"
            onClick={() => setGratitudePeriod(period)}
            className={[
              "h-9 rounded-full text-sm font-semibold capitalize transition",
              gratitudePeriod === period
                ? "bg-white text-[#c97317] shadow-sm"
                : "text-[#9b8175]",
            ].join(" ")}
          >
            {period}
          </button>
        ))}
      </div>

      <GlassCard
        glow={gratitudePeriod === "morning" ? "gold" : "coral"}
        className="space-y-6 bg-white/70 px-5 py-6"
      >
        <div className="flex items-center gap-3 text-[#c97317]">
          <Heart className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <h2 className="text-1lg font-medium leading-6">{promptTitle}</h2>
        </div>

        <div className="space-y-4">
          {gratitudeInputs.map((value, index) => (
            <div
              key={index}
              className="grid grid-cols-[32px_1fr] items-center gap-3"
            >
              <span className="text-center text-lg font-medium text-[#c97317]">
                {index + 1}
              </span>
              <input
                value={value}
                onChange={(event) => {
                  const next = [...gratitudeInputs];
                  next[index] = event.target.value;
                  setGratitudeInputs(next);
                }}
                placeholder={placeholders[index]}
                className="h-12 w-full rounded-2xl border border-white/70 bg-white/70 px-4 text-base text-[#756a64] text-[15px] outline-none placeholder:text-[#9f958f] shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onSave}
          className="flex h-12 w-full items-center justify-center rounded-[14px] border border-[#FFE4B5] bg-[#FFDA9A]/55 text-base font-semibold text-[#c97317] shadow-[0_1px_2px_#F1EDE8] transition hover:bg-[#ffe9bd]"
        >
          Save Gratitude
        </button>
      </GlassCard>

      <div className="space-y-3">
        {entries.map((entry) => (
          <GlassCard
            key={entry.id}
            glow={entry.period === "morning" ? "gold" : "lavender"}
            className="bg-white/45"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b1978b]">
                {entry.period}
              </p>
              <p className="text-xs text-[#9b8175]">{entry.date}</p>
            </div>
            <ol className="space-y-2">
              {entry.items.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-[#7f665d]"
                >
                  <span className="font-semibold text-[#dc6840]">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
