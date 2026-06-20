import { motion } from "framer-motion";
import { ChevronRight, PenLine, TrendingUp } from "lucide-react";
import ChallengeOfTheDay from "./challenge/ChallengeOfTheDay";
import type { Category } from "./GrowthRadar";

const orbLogo = new URL("../images/orbLogo.svg", import.meta.url).href;

export interface Journey {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  entries: number;
  lastUpdated: string;
}

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
  journeys: Journey[];
  focusJourneyId: string;
  scores: Record<Category, number>;
  onScoresChange?: (scores: Record<Category, number>) => void;
  firstName?: string;
}

const baselineScores: Record<Category, number> = {
  Confidence: 28,
  Awareness: 42,
  Discipline: 35,
  Presence: 20,
  Compassion: 55,
  Courage: 15,
  Passion: 38,
  Wisdom: 30,
};

const categoryColors: Record<Category, string> = {
  Confidence: "#e46d42",
  Awareness: "#9b7be8",
  Discipline: "#8da055",
  Presence: "#56a69a",
  Compassion: "#de7790",
  Courage: "#c56b3f",
  Passion: "#e35b45",
  Wisdom: "#c28d3f",
};

const cardMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export default function HomeScreen({
  onNavigate,
  journeys,
  focusJourneyId,
  scores,
  onScoresChange,
  firstName = "Maartje",
}: HomeScreenProps) {
  const activeJourney =
    journeys.find((journey) => journey.id === focusJourneyId) ?? journeys[0];
  const topThree = (Object.entries(scores) as [Category, number][])
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);
  const weeklyGrowth = (Object.entries(scores) as [Category, number][]).reduce(
    (total, [category, score]) =>
      total + Math.max(0, score - baselineScores[category]),
    0,
  );

  return (
    <main className="relative min-h-full overflow-hidden bg-[linear-gradient(160deg,#FFFBF5_0%,#FFF0DE_36%,#FFE2C5_66%,#FAD39A_100%)] pb-8 text-[#251612]">
      <header className="flex flex-col items-center px-5 pt-10 text-center">
        <motion.img
          src={orbLogo}
          alt=""
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="h-[120px] w-[120px] object-contain drop-shadow-[0_18px_35px_rgba(232,104,61,0.18)]"
        />
        <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.32em] text-[#b49c90]">
          Thurdays morning
        </p>
        <h1 className="mt-3 font-['Playfair_Display'] text-[25px] font-semibold leading-none">
          Goodmorning, {firstName}
        </h1>
      </header>

      <section className="relative mt-6 space-y-4 px-5">
        <motion.button
          type="button"
          {...cardMotion}
          transition={{ duration: 0.35, delay: 0.45 }}
          onClick={() => onNavigate("grow")}
          className="w-full rounded-[18px] border border-[#fff4e8] bg-[#fffaf4] p-4 text-left shadow-[0_16px_32px_rgba(159,91,52,0.10)]"
        >
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#e86f3f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f4622a]" />
              Active Journey
            </p>
            <ChevronRight
              className="h-4 w-4 text-[#e86f3f]"
              aria-hidden="true"
            />
          </div>
          <h2 className="mt-3 font-['Playfair_Display'] text-[20px] font-semibold">
            {activeJourney?.title}
          </h2>
          <div className="mt-4 rounded-2xl border border-[#f4d8c4] bg-[#fff1e6] px-3 py-2.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#d66a39]">
              Tip of the day
            </p>
            <p className="mt-1 text-[12px] leading-5 text-[#7d6256]">
              Say one small thing out loud today before you feel fully ready.
            </p>
          </div>
        </motion.button>

        <motion.div
          {...cardMotion}
          transition={{ duration: 0.35, delay: 0.56 }}
        >
          <ChallengeOfTheDay
            onNavigate={onNavigate}
            onScoresChange={onScoresChange}
          />
        </motion.div>

        <motion.button
          type="button"
          {...cardMotion}
          transition={{ duration: 0.35, delay: 0.67 }}
          onClick={() => onNavigate("identity")}
          className="w-full rounded-[18px] border border-[#fff4e8] bg-[#fffaf4] p-4 text-left shadow-[0_16px_32px_rgba(159,91,52,0.10)]"
        >
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#d86f9f]">
              Identity Web
            </p>
            <p className="flex items-center gap-1 text-[10px] font-semibold text-[#d86f9f]">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />+
              {weeklyGrowth} this week
            </p>
          </div>
          <h2 className="mt-2 font-['Playfair_Display'] text-[17px] font-semibold">
            Your Growth Profile
          </h2>
          <div className="mt-4 space-y-2.5">
            {topThree.map(([category, score], index) => (
              <div
                key={category}
                className="grid grid-cols-[72px_1fr_28px] items-center gap-2"
              >
                <span className="text-[10px] text-[#a48d81]">{category}</span>
                <div className="h-[3px] overflow-hidden rounded-full bg-[#eadfd8]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{
                      duration: 0.75,
                      ease: "easeOut",
                      delay: 0.8 + index * 0.08,
                    }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                </div>
                <span className="text-right text-[10px] text-[#a48d81]">
                  {score}%
                </span>
              </div>
            ))}
          </div>
        </motion.button>

        <motion.button
          type="button"
          {...cardMotion}
          transition={{ duration: 0.35, delay: 0.78 }}
          onClick={() => onNavigate("journal")}
          className="flex h-[54px] w-full items-center gap-3 rounded-[16px] border border-dashed border-[#e8c6ad] bg-white/48 px-3 text-left backdrop-blur-xl"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#FFE5D7,#FFD1BB)] text-[#e46235]">
            <PenLine className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-[12px] font-medium text-[#9b8175]">
            Write in your journal...
          </span>
        </motion.button>
      </section>
    </main>
  );
}
