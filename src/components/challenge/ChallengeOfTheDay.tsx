import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Check,
  ArrowRight,
  Flame,
  Frown,
  Heart,
  Leaf,
  Meh,
  Mountain,
  Smile,
  Sparkles,
  Star,
  Sun,
  Target,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "../GrowthRadar";
import { loadGrowthScores, saveGrowthScores } from "../growthScores";

interface Challenge {
  id: string;
  title: string;
  description: string;
  category: Category;
}

type Emotion = "Good" | "Fine" | "Bad" | "Anxious" | "Proud";

type ChallengeOfTheDayProps = {
  onNavigate?: (tab: string) => void;
  onScoresChange?: (scores: Record<Category, number>) => void;
};

const CATEGORY_META: Record<
  Category,
  { color: string; gradient: string; icon: LucideIcon }
> = {
  Confidence: {
    color: "#d86a36",
    gradient: "from-[#fff2dc] to-[#ffc58e]",
    icon: Sun,
  },
  Awareness: {
    color: "#9b6dd8",
    gradient: "from-[#f3eaff] to-[#d7c0ff]",
    icon: Brain,
  },
  Discipline: {
    color: "#6b7f4f",
    gradient: "from-[#f2f6dc] to-[#c9d99b]",
    icon: Target,
  },
  Presence: {
    color: "#4c8f86",
    gradient: "from-[#e7fbf5] to-[#aee5da]",
    icon: Leaf,
  },
  Compassion: {
    color: "#d86f82",
    gradient: "from-[#fff0f4] to-[#ffc6d2]",
    icon: Heart,
  },
  Courage: {
    color: "#c56b3f",
    gradient: "from-[#fff0df] to-[#f0a878]",
    icon: Mountain,
  },
  Passion: {
    color: "#e35b45",
    gradient: "from-[#fff0e9] to-[#ff9d87]",
    icon: Flame,
  },
  Wisdom: {
    color: "#ad7b2f",
    gradient: "from-[#fff7df] to-[#e7c26f]",
    icon: Sparkles,
  },
};

const POOL: Challenge[] = [
  {
    id: "awareness-negative-thoughts",
    title: "Notice every negative thought today.",
    description:
      "Pay attention when your mind turns against you, without judging it.",
    category: "Awareness",
  },
  {
    id: "awareness-complaining",
    title: "Catch yourself complaining and write it down.",
    description: "Notice what triggered it and what need might be underneath.",
    category: "Awareness",
  },
  {
    id: "awareness-emotions",
    title: "Observe your emotions without reacting to them.",
    description: "Let the feeling be there before choosing what to do next.",
    category: "Awareness",
  },
  {
    id: "awareness-silence",
    title: "Spend 10 minutes in silence.",
    description: "No phone, music, or distraction. Just notice what comes up.",
    category: "Awareness",
  },
  {
    id: "awareness-trigger",
    title: "Journal about one thing that triggered you today.",
    description: "Write what happened, what you felt, and why it mattered.",
    category: "Awareness",
  },
  {
    id: "awareness-belief",
    title: "Question one belief you have about yourself.",
    description:
      "Ask if it is true, where it came from, and who you are without it.",
    category: "Awareness",
  },
  {
    id: "awareness-validation",
    title: "Pay attention to how often you seek validation.",
    description: "Notice when you look outward before trusting yourself.",
    category: "Awareness",
  },
  {
    id: "awareness-alone-thoughts",
    title: "Spend 15 minutes alone with your thoughts.",
    description: "Let your mind settle and listen to what is underneath.",
    category: "Awareness",
  },
  {
    id: "discipline-no-doomscrolling",
    title: "No doomscrolling today.",
    description:
      "Catch the impulse, pause, and choose something that gives you energy.",
    category: "Discipline",
  },
  {
    id: "discipline-make-bed",
    title: "Make your bed immediately after waking up.",
    description: "Start the day by keeping one small promise to yourself.",
    category: "Discipline",
  },
  {
    id: "discipline-before-socials",
    title: "Complete one task before checking social media.",
    description: "Let your attention belong to you first.",
    category: "Discipline",
  },
  {
    id: "discipline-promises",
    title: "Keep every promise you make to yourself today.",
    description: "Keep it small, clear, and honest.",
    category: "Discipline",
  },
  {
    id: "discipline-water",
    title: "Drink enough water.",
    description: "Take care of your body in a simple, steady way.",
    category: "Discipline",
  },
  {
    id: "discipline-no-snooze",
    title: "Wake up without snoozing.",
    description: "Get up when you said you would.",
    category: "Discipline",
  },
  {
    id: "discipline-avoiding",
    title: "Finish something you've been avoiding.",
    description: "Choose one unfinished thing and bring it across the line.",
    category: "Discipline",
  },
  {
    id: "discipline-first-hour",
    title: "Stay off your phone for the first hour after waking up.",
    description: "Give the beginning of your day back to yourself.",
    category: "Discipline",
  },
  {
    id: "confidence-compliment",
    title: "Give a stranger a compliment.",
    description: "Say something kind and simple without overthinking it.",
    category: "Confidence",
  },
  {
    id: "confidence-conversation",
    title: "Start a conversation first.",
    description: "Be the one who opens the door.",
    category: "Confidence",
  },
  {
    id: "confidence-post",
    title: "Post something without overthinking it.",
    description: "Let yourself be seen before perfection gets involved.",
    category: "Confidence",
  },
  {
    id: "confidence-say-think",
    title: "Say what you really think once today.",
    description: "Practice being honest in a calm, grounded way.",
    category: "Confidence",
  },
  {
    id: "confidence-decision",
    title: "Make a decision without asking for advice.",
    description: "Choose from your own knowing first.",
    category: "Confidence",
  },
  {
    id: "confidence-wear",
    title: "Wear something you normally wouldn't dare to wear.",
    description: "Let your outside match a braver part of you.",
    category: "Confidence",
  },
  {
    id: "confidence-speak-up",
    title: "Speak up in a group setting.",
    description: "Let your voice take up space.",
    category: "Confidence",
  },
  {
    id: "confidence-ask",
    title: "Ask for something you want.",
    description: "Practice naming your desire clearly.",
    category: "Confidence",
  },
  {
    id: "compassion-appreciate-self",
    title: "Write down 3 things you appreciate about yourself.",
    description: "Notice what is already good in you.",
    category: "Compassion",
  },
  {
    id: "compassion-help",
    title: "Help someone without expecting anything back.",
    description: "Let kindness be complete on its own.",
    category: "Compassion",
  },
  {
    id: "compassion-forgive",
    title: "Forgive yourself for one mistake.",
    description: "Let being human be allowed today.",
    category: "Compassion",
  },
  {
    id: "compassion-thank-you",
    title: "Send a thank-you message.",
    description: "Name the impact someone has had on you.",
    category: "Compassion",
  },
  {
    id: "compassion-attention",
    title: "Give someone your full attention.",
    description: "Listen without preparing your reply.",
    category: "Compassion",
  },
  {
    id: "compassion-kindness",
    title: "Do one act of kindness.",
    description: "Make someone’s day slightly softer.",
    category: "Compassion",
  },
  {
    id: "compassion-self-talk",
    title: "Speak to yourself as you would to a friend.",
    description: "Notice your tone and make it warmer.",
    category: "Compassion",
  },
  {
    id: "compassion-appreciate-someone",
    title: "Tell someone what you appreciate about them.",
    description: "Be specific and sincere.",
    category: "Compassion",
  },
  {
    id: "presence-no-phone-eating",
    title: "Don't use your phone while eating anything.",
    description: "Let one meal be just one meal.",
    category: "Presence",
  },
  {
    id: "presence-walk",
    title: "Go for a walk without music.",
    description: "Let your attention meet the world around you.",
    category: "Presence",
  },
  {
    id: "presence-sunset",
    title: "Watch the sunset or sunrise.",
    description: "Take in one slow transition of the day.",
    category: "Presence",
  },
  {
    id: "presence-breaths",
    title: "Take 5 deep breaths before every meal.",
    description: "Arrive before you begin.",
    category: "Presence",
  },
  {
    id: "presence-no-screens",
    title: "Spend 30 minutes without any screens.",
    description: "Create space for your nervous system to settle.",
    category: "Presence",
  },
  {
    id: "presence-beautiful-things",
    title: "Notice 5 beautiful things around you.",
    description: "Train your attention toward what is already here.",
    category: "Presence",
  },
  {
    id: "presence-mindful-meal",
    title: "Eat one meal mindfully.",
    description: "Taste, slow down, and stay with the moment.",
    category: "Presence",
  },
  {
    id: "presence-outside",
    title: "Sit outside for 10 minutes doing nothing.",
    description: "Let doing nothing be enough.",
    category: "Presence",
  },
  {
    id: "courage-scary",
    title: "Do one thing that scares you.",
    description:
      "Choose something small enough to do and brave enough to matter.",
    category: "Courage",
  },
  {
    id: "courage-say-no",
    title: "Say no to something you don't want.",
    description: "Let your boundary be clear and kind.",
    category: "Courage",
  },
  {
    id: "courage-question",
    title: "Ask a question you've been afraid to ask.",
    description: "Give your curiosity permission to speak.",
    category: "Courage",
  },
  {
    id: "courage-vulnerable",
    title: "Be vulnerable with someone you trust.",
    description: "Share something real with someone safe.",
    category: "Courage",
  },
  {
    id: "courage-comfort-zone",
    title: "Leave your comfort zone once today.",
    description: "Step slightly beyond what feels familiar.",
    category: "Courage",
  },
  {
    id: "courage-opinion",
    title: "Share an opinion that might not be popular.",
    description: "Practice staying connected to yourself while being seen.",
    category: "Courage",
  },
  {
    id: "courage-first-move",
    title: "Make the first move in a conversation.",
    description: "Start before certainty arrives.",
    category: "Courage",
  },
  {
    id: "courage-try-new",
    title: "Try something new.",
    description: "Let beginner energy be part of the day.",
    category: "Courage",
  },
  {
    id: "passion-dream-project",
    title: "Spend 30 minutes on a dream project.",
    description: "Give your future self a little evidence.",
    category: "Passion",
  },
  {
    id: "passion-curious",
    title: "Learn something you've always been curious about.",
    description: "Follow the spark without needing a perfect reason.",
    category: "Passion",
  },
  {
    id: "passion-create",
    title: "Create something.",
    description: "Make anything that did not exist before.",
    category: "Passion",
  },
  {
    id: "passion-read",
    title: "Read about a topic you love.",
    description: "Feed the part of you that feels alive.",
    category: "Passion",
  },
  {
    id: "passion-goals",
    title: "Brainstorm future goals.",
    description: "Let yourself imagine without editing too soon.",
    category: "Passion",
  },
  {
    id: "passion-skill",
    title: "Work on a skill you want to master.",
    description: "Give one skill your focused attention.",
    category: "Passion",
  },
  {
    id: "passion-hobby",
    title: "Explore a new hobby.",
    description: "Try something for curiosity, not performance.",
    category: "Passion",
  },
  {
    id: "passion-excites",
    title: "Do something purely because it excites you.",
    description: "Let joy be a valid reason.",
    category: "Passion",
  },
  {
    id: "wisdom-mistake",
    title: "Reflect on a mistake and what it taught you.",
    description: "Look for the lesson without punishing yourself.",
    category: "Wisdom",
  },
  {
    id: "wisdom-lesson",
    title: "Write down one lesson from today.",
    description: "Capture the meaning before the day disappears.",
    category: "Wisdom",
  },
  {
    id: "wisdom-pattern",
    title: "Identify a recurring pattern in your life.",
    description: "Notice where the same story keeps repeating.",
    category: "Wisdom",
  },
  {
    id: "wisdom-five-whys",
    title: 'Ask yourself "why?" five times about a problem.',
    description: "Move beneath the first answer.",
    category: "Wisdom",
  },
  {
    id: "wisdom-assumption",
    title: "Challenge an assumption you have.",
    description: "Ask what else could be true.",
    category: "Wisdom",
  },
  {
    id: "wisdom-conversation",
    title: "Reflect on a difficult conversation.",
    description:
      "Notice what it revealed about you, them, or the relationship.",
    category: "Wisdom",
  },
  {
    id: "wisdom-excuses",
    title: "Notice where you're making excuses.",
    description: "Be honest without being harsh.",
    category: "Wisdom",
  },
  {
    id: "wisdom-future-self",
    title: "Think about the person you want to become.",
    description: "Name one choice that person would make today.",
    category: "Wisdom",
  },
];

function pickThree(): Challenge[] {
  return [...POOL].sort(() => Math.random() - 0.5).slice(0, 3);
}

export default function ChallengeOfTheDay({
  onNavigate,
  onScoresChange,
}: ChallengeOfTheDayProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [options, setOptions] = useState<Challenge[]>([]);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [completed, setCompleted] = useState(false);
  const [emotion, setEmotion] = useState<Emotion | null>(null);
  const [savedEmotion, setSavedEmotion] = useState<Emotion | null>(null);
  const [, setScores] = useState<Record<Category, number>>(() =>
    loadGrowthScores(),
  );

  const sheetOpen = showPicker || showCompletion;
  const meta = challenge ? CATEGORY_META[challenge.category] : null;
  const Icon = meta?.icon;

  function openPicker() {
    setOptions(pickThree());
    setShowPicker(true);
  }

  function selectChallenge(nextChallenge: Challenge) {
    setChallenge(nextChallenge);
    setCompleted(false);
    setSavedEmotion(null);
    setEmotion(null);
    setShowPicker(false);
  }

  function finishChallenge(nextEmotion: Emotion | null) {
    if (!challenge) return;
    setCompleted(true);
    setSavedEmotion(nextEmotion);
    setEmotion(null);
    setShowCompletion(false);
    setScores((prev) => {
      const next = {
        ...prev,
        [challenge.category]: Math.min(100, prev[challenge.category] + 13),
      };
      saveGrowthScores(next);
      onScoresChange?.(next);
      return next;
    });
  }

  return (
    <>
      {!challenge ? (
        <article className="-mx-5 border-y border-[#f2cdb8]/65 bg-white/25 px-5 py-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#c47745]">
            Challenge of the Day
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <h2 className="max-w-[150px] font-['Playfair_Display'] text-[22px] font-semibold leading-[1.1] text-[#5a2c1a]">
              What will you take on today?
            </h2>
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex h-11 min-w-[138px] shrink-0 items-center justify-center rounded-full border border-[#de8c55] bg-[#EE6F00]/85 px-4 text-[12px] font-bold text-white shadow-[0_10px_20px_rgba(181,87,42,0.18)] transition active:scale-[0.98]"
            >
              Pick a challenge
            </button>
          </div>
        </article>
      ) : (
        <article
          className={`rounded-[18px] border border-white/80 bg-gradient-to-br ${meta?.gradient} p-4 shadow-[0_16px_32px_rgba(159,91,52,0.10)]`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p
                className="text-[9px] font-bold uppercase tracking-[0.2em]"
                style={{ color: meta?.color }}
              >
                Challenge of the Day
              </p>
              <h2 className="mt-2 font-['Playfair_Display'] text-[20px] font-semibold leading-6">
                {challenge.title}
              </h2>
            </div>
            {Icon && (
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/60"
                style={{ color: meta?.color }}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
            )}
          </div>
          <p className="mt-2 text-[12px] leading-5 text-[#806b61]">
            {challenge.description}
          </p>
          {savedEmotion && (
            <p className="mt-3 text-[12px] font-semibold text-[#7a6257]">
              You felt: {savedEmotion}
            </p>
          )}
          {!completed ? (
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setShowCompletion(true)}
                className="h-9 rounded-full bg-white px-4 text-[12px] font-bold text-[#d65d36] shadow-sm"
              >
                Complete
              </button>
              <button
                type="button"
                onClick={openPicker}
                className="h-9 rounded-full bg-white/45 px-4 text-[12px] font-bold text-[#7a6257]"
              >
                Change
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate?.("identity")}
              className="mt-4 h-9 rounded-full bg-white px-4 text-[12px] font-bold text-[#d65d36] shadow-sm"
            >
              View Growth Results
            </button>
          )}
        </article>
      )}

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 flex items-end bg-[#251612]/45 px-3 pb-3"
            onClick={() => {
              setShowPicker(false);
              setShowCompletion(false);
            }}
          >
            {showPicker && (
              <ChallengePicker
                options={options}
                onSelect={selectChallenge}
                onClose={() => setShowPicker(false)}
              />
            )}
            {showCompletion && (
              <CompletionSheet
                emotion={emotion}
                setEmotion={setEmotion}
                onBack={() => setShowCompletion(false)}
                onSkip={() => finishChallenge(null)}
                onSave={finishChallenge}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 28, stiffness: 260 }}
      className="max-h-[82%] w-full overflow-y-auto rounded-[28px] bg-[#fffaf5] p-5 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      {children}
    </motion.div>
  );
}

function ChallengePicker({
  options,
  onSelect,
  onClose,
}: {
  options: Challenge[];
  onSelect: (challenge: Challenge) => void;
  onClose: () => void;
}) {
  return (
    <Sheet>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-['Playfair_Display'] text-3xl font-semibold">
            Pick a challenge
          </h2>
          <p className="mt-1 text-sm text-[#FFDEC0]">Choose what fits today.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3ebe3]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-3">
        {options.map((option, index) => {
          const meta = CATEGORY_META[option.category];
          const Icon = meta.icon;
          return (
            <motion.button
              key={option.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => onSelect(option)}
              className={`w-full rounded-[22px] border border-white bg-gradient-to-br ${meta.gradient} p-4 text-left shadow-sm`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/70"
                  style={{ color: meta.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: meta.color }}
                  >
                    {option.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#251612]">
                    {option.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[#6f5b52]">
                    {option.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </Sheet>
  );
}

function CompletionSheet({
  emotion,
  setEmotion,
  onBack,
  onSkip,
  onSave,
}: {
  emotion: Emotion | null;
  setEmotion: (emotion: Emotion) => void;
  onBack: () => void;
  onSkip: () => void;
  onSave: (emotion: Emotion) => void;
}) {
  const emotions: {
    label: Emotion;
    icon: LucideIcon;
    color: string;
    soft: string;
    border: string;
  }[] = [
    { label: "Good", icon: Smile, color: "#4f9d5d", soft: "#eef8ef", border: "#bfe2c6" },
    { label: "Fine", icon: Smile, color: "#d77a2e", soft: "#fff3e6", border: "#f0c79f" },
    { label: "Bad", icon: Frown, color: "#d94f45", soft: "#fff0ef", border: "#efb9b5" },
    { label: "Anxious", icon: Meh, color: "#4f86c6", soft: "#eef5ff", border: "#b9d2ef" },
    { label: "Proud", icon: Star, color: "#d6a21f", soft: "#fff8dc", border: "#ecd889" },
  ];

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 28, stiffness: 260 }}
      className="max-h-[96%] w-full overflow-hidden rounded-[30px] border border-white/80 bg-[#fffaf5] shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="relative px-5 pb-5 pt-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="max-w-[250px] font-['Playfair_Display'] text-[34px] font-semibold leading-[1.05] text-[#2b1710]">
            How did it make you feel?
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#efd9ca] bg-[#fff7f0] text-[#a6532a]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 text-[14px] font-medium text-[#8f7b72]">
          Choose the emotion that fits best.
        </p>

        <div className="mt-5 space-y-2.5">
          {emotions.map(({ label, icon: Icon, color, soft, border }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setEmotion(label);
                onSave(label);
              }}
              className="flex h-[50px] w-full items-center gap-3 rounded-[17px] border bg-white/60 px-3 text-left transition"
              style={{
                borderColor: emotion === label ? border : "#ead5c6",
                backgroundColor: emotion === label ? soft : "rgba(255,255,255,0.6)",
                boxShadow: emotion === label ? "0 10px 22px rgba(126,75,48,0.08)" : "none",
              }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: soft, color }}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="text-[15px] font-semibold text-[#4b3329]">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#ead8ca] px-5 py-4">
        <button
          type="button"
          onClick={onSkip}
          className="h-11 rounded-[15px] border border-[#ead5c6] bg-white/70 px-5 text-[14px] font-semibold text-[#8f7b72] shadow-[0_6px_14px_rgba(126,75,48,0.06)]"
        >
          Skip for now
        </button>
      </div>
    </motion.div>
  );
}
