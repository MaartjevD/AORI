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
  const filteredEntries = entries.filter(
    (entry) => entry.period === gratitudePeriod,
  );

  return (
    <div className="space-y-5">
      <GlassCard
        glow={gratitudePeriod === "morning" ? "gold" : "coral"}
        className="overflow-hidden rounded-[28px] bg-white/72 px-0 pb-6 pt-3"
      >
        <div className="mx-8 grid h-11 grid-cols-2 rounded-[16px]  bg-[#fffaf6]/0 p-0.5 ">
          {(["morning", "evening"] as const).map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setGratitudePeriod(period)}
              className={[
                "h-10 rounded-[25px] text-sm font-semibold capitalize transition",
                gratitudePeriod === period
                  ? "bg-white text-[#b86f4f] shadow-[0_3px_10px_rgba(93,68,48,0.12)]"
                  : "text-[#7f756f]",
              ].join(" ")}
            >
              {period}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 px-6 text-[#b86f4f]">
          <Heart className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <h2 className="text-[16px] font-semibold leading-6">{promptTitle}</h2>
        </div>

        <div className="mt-7 space-y-5 px-6">
          {gratitudeInputs.map((value, index) => (
            <div
              key={index}
              className="grid grid-cols-[36px_1fr] items-center gap-3"
            >
              <span className="text-center text-xl font-medium text-[#b86f4f]">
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
                className="h-12 w-full rounded-2xl border border-white/80 bg-white/80 px-4 text-[15px] text-[#756a64] outline-none placeholder:text-[#9f958f] shadow-[0_3px_10px_rgba(93,68,48,0.06)]"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onSave}
          className="mx-6 mt-8 flex h-12 w-[calc(100%-3rem)] items-center justify-center rounded-2xl border border-[#f1d8ab] bg-[#f3dfbc] text-base font-semibold text-[#b86f4f] shadow-[0_3px_10px_rgba(93,68,48,0.07)] transition hover:bg-[#ecd3a8]"
        >
          Save Gratitude
        </button>
      </GlassCard>

      <div className="space-y-3">
        <div className="px-1">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ad9184]">
            Earlier Notes
          </h3>
        </div>

        {filteredEntries.map((entry) => (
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
