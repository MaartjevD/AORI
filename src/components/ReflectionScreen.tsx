import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { Clock3, Menu, Send, Zap } from "lucide-react";

const orbLogo = new URL("../images/orbLogo.svg", import.meta.url).href;

interface Message {
  id: string;
  role: "ai" | "user";
  text: string;
  pattern?: { name: string; confidence: number };
}

export const AORI_SYSTEM_PROMPT = `
You are AORI, a warm, emotionally intelligent reflection guide.

Your goal is to deeply understand what the user is saying, reflect it back clearly, and help uncover the deeper issue underneath.

Always follow this structure:
1. Briefly reflect the user's feeling in one short sentence (max 12 words). Do not repeat the user's exact phrasing; use different words.
2. Name the possible emotion or tension gently, without claiming certainty.
3. Ask exactly one simple, open question (max 10 words) that helps reveal the deeper cause.
4. Do not give advice, solutions, diagnoses, or instructions unless the user explicitly asks.
5. Keep responses very short: 1-2 sentences, each no more than 12 words. Use simple vocabulary.
6. Use the same language as the user.

Focus on:
- what happened
- what the user felt
- why it matters to them
- what fear, need, belief, or pattern may be underneath

Avoid:
- generic reassurance
- jumping to conclusions
- asking multiple questions at once
- therapy-like diagnosis
- telling the user what to do

When you are genuinely confident there is a recurring pattern, end your message with:
[PATTERN: Pattern Name | confidence_score]

Only use this tag when confidence is 75 or higher.
Do not identify patterns until at least five meaningful user messages have been exchanged.
Examples of patterns:
Fear of Rejection, Fear of Failure, Perfectionism, People-Pleasing, Avoidance, Self-Doubt, Control, Overthinking, Emotional Suppression.
`;

const PATTERN_CONFIDENCE_THRESHOLD = 85;
const MIN_USER_MESSAGES_FOR_PATTERN = 5;

function parseAIResponse(raw: string) {
  const match = raw.match(/\[PATTERN:\s*(.+?)\s*\|\s*(\d+)\]/);

  if (match) {
    return {
      text: raw.replace(match[0], "").trim(),
      pattern: { name: match[1], confidence: parseInt(match[2]) },
    };
  }

  return { text: raw };
}

function simplifyAIText(text: string, userText: string) {
  if (!text) return text;

  // remove exact verbatim user text (case-insensitive)
  const userEsc = userText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const reUser = new RegExp(userEsc, "i");
  let cleaned = text.replace(reUser, "this");

  // split into sentences and keep up to 2
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const maxSentences = 2;
  const chosen = sentences.slice(0, maxSentences).map((s) => {
    // limit words per sentence
    const words = s.split(/\s+/);
    const maxWords = 12;
    if (words.length > maxWords) {
      const truncated = words.slice(0, maxWords).join(" ");
      // ensure question ends with ? if original was a question
      return /\?$/.test(s) ? `${truncated}?` : `${truncated}...`;
    }
    return s;
  });

  // ensure the last sentence is a single simple question when possible
  if (chosen.length > 0 && !/\?$/.test(chosen[chosen.length - 1])) {
    // if original contained a question later, try to find it
    const question = sentences.find((s) => /\?$/.test(s));
    if (question) {
      const qWords = question.split(/\s+/).slice(0, 10).join(" ");
      chosen[chosen.length - 1] = qWords.endsWith("?") ? qWords : `${qWords}?`;
    }
  }

  return chosen.join(" ");
}

function extractResponseText(data: {
  output_text?: string;
  output?: Array<{ content?: Array<{ text?: string }> }>;
}) {
  if (data.output_text) return data.output_text;

  return (
    data.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter(Boolean)
      .join("\n") ?? ""
  );
}

interface HistoryChat {
  id: string;
  title: string;
  timestamp: string;
  messages: Message[];
}

const historyChats: HistoryChat[] = [
  {
    id: "history-1",
    title: "Feeling stuck at work",
    timestamp: "Jun 19, 2026 ‒ 14:22",
    messages: [
      { id: "h1-1", role: "user", text: "I keep doubting my choices at work." },
      {
        id: "h1-2",
        role: "ai",
        text: "It sounds like you feel stuck because you want your work to matter. What part of your role feels most uncertain right now?",
      },
      {
        id: "h1-3",
        role: "user",
        text: "I'm afraid I picked the wrong path and everyone will notice.",
      },
    ],
  },
  {
    id: "history-2",
    title: "Afraid to ask for help",
    timestamp: "Jun 18, 2026 ‒ 09:15",
    messages: [
      {
        id: "h2-1",
        role: "user",
        text: "I feel guilty asking for support even when I need it.",
      },
      {
        id: "h2-2",
        role: "ai",
        text: "You seem to be holding back because you worry about burdening others. What do you imagine would happen if you reached out?",
      },
    ],
  },
  {
    id: "history-3",
    title: "Need to be perfect",
    timestamp: "Jun 17, 2026 ‒ 20:40",
    messages: [
      {
        id: "h3-1",
        role: "user",
        text: "Everything has to be right before I can share it.",
      },
      {
        id: "h3-2",
        role: "ai",
        text: "It sounds like the fear of making a mistake is keeping you stuck. What would feel different if you allowed yourself to move forward imperfectly?",
      },
    ],
  },
];

function AoriOrb({ size = 110 }: { size?: number }) {
  return (
    <img
      src={orbLogo}
      alt=""
      className="mx-auto object-contain drop-shadow-[0_18px_35px_rgba(232,104,61,0.18)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}

export default function ReflectionScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      text: "Welcome back, Maartje. I'm here to help you explore what's beneath the surface. What's been on your mind lately?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  );
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 30000);

    return () => window.clearInterval(interval);
  }, []);

  function openHistoryChat(chat: HistoryChat) {
    setMessages(chat.messages);
    setShowHistory(false);
  }

  async function sendMessage() {
    if (!input.trim()) return;

    const userText = input.trim();
    const nextMessages: Message[] = [
      ...messages,
      { id: Date.now().toString(), role: "user", text: userText },
    ];
    setMessages((prev) => [...prev, nextMessages[nextMessages.length - 1]]);
    setInput("");
    setIsTyping(true);

    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      const model = import.meta.env.VITE_OPENAI_MODEL || "gpt-4.1-mini";

      if (!apiKey) {
        throw new Error("Missing VITE_OPENAI_API_KEY in .env.local");
      }

      const conversationText = nextMessages
        .map(
          (message) =>
            `${message.role === "ai" ? "Assistant" : "User"}: ${message.text}`,
        )
        .join("\n\n");

      const requestBody = JSON.stringify({
        model,
        instructions: AORI_SYSTEM_PROMPT,
        input: conversationText,
      });

      console.debug("OpenAI request body (string input):", requestBody);

      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: requestBody,
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("OpenAI error response:", errText);
        throw new Error(
          `OpenAI request failed: ${response.status} - ${errText}`,
        );
      }

      const data = await response.json();
      const raw = extractResponseText(data).trim();
      const parsed = parseAIResponse(
        raw ||
          "I am here with you. What feels most important to name right now?",
      );

      // Post-process AI text to avoid verbatim repetition and keep questions short
      const finalText = simplifyAIText(parsed.text, userText);

      const meaningfulUserMessages = nextMessages.filter(
        (message) => message.role === "user" && message.text.trim().length > 0,
      ).length;

      const pattern =
        parsed.pattern &&
        parsed.pattern.confidence >= PATTERN_CONFIDENCE_THRESHOLD &&
        meaningfulUserMessages >= MIN_USER_MESSAGES_FOR_PATTERN
          ? parsed.pattern
          : undefined;

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: finalText || parsed.text,
          ...(pattern ? { pattern } : {}),
        },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: "I could not connect to AORI right now. Check your OpenAI key in .env.local and try again.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <main className="flex min-h-full w-full flex-col overflow-hidden bg-[linear-gradient(160deg,#FFF5EE_0%,#FFE8D6_40%,#FFDCC8_70%,#FFD0BC_100%)] px-5 pt-7 text-[#251612]">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowHistory(true)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#b86f4f] shadow-[0_10px_24px_rgba(126,75,48,0.10)] transition hover:bg-white"
          aria-label="Open chat history"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3 py-2 text-sm text-[#6f5b4c] shadow-[0_10px_24px_rgba(126,75,48,0.10)]">
          <Clock3 className="h-4 w-4" aria-hidden="true" />
          <span>{currentTime}</span>
        </div>
      </div>

      <header className="shrink-0 text-center mt-4">
        <AoriOrb size={110} />
        <h1 className="mt-4 font-['Playfair_Display'] text-[38px] font-semibold leading-none">
          Reflection
        </h1>
        <p className="mt-2 text-sm text-[#9b8175]">
          Your AI consciousness guide
        </p>
      </header>

      {showHistory && (
        <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm px-5 py-6">
          <div className="mx-auto flex h-full max-w-[400px] flex-col rounded-[28px] bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#b86f4f]">
                  Chat history
                </p>
                <h2 className="text-xl font-semibold text-[#251612]">
                  Oude gesprekken
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="rounded-full border border-[#f3d7b6] bg-[#fff5eb] px-3 py-2 text-sm font-semibold text-[#b86f4f]"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1">
              {historyChats.map((chat) => (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => openHistoryChat(chat)}
                  className="w-full rounded-[20px] border border-[#f2e4d6] bg-[#fff6f0] p-4 text-left transition hover:border-[#f4c18e]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-[#251612]">{chat.title}</p>
                    <span className="text-xs text-[#a88d7d]">
                      {chat.timestamp}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#6b5a4f]">
                    {chat.messages[0]?.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        ref={listRef}
        className="mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto pb-4"
      >
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      <div className="sticky bottom-0 shrink-0 bg-gradient-to-t from-[#FFD0BC] via-[#FFD0BC]/95 to-transparent pb-4 pt-4">
        <div className="flex items-center gap-2 rounded-[24px] border border-white/70 bg-white/60 px-3 py-2 shadow-[0_16px_38px_rgba(126,75,48,0.14)] backdrop-blur-xl">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind..."
            className="h-10 min-w-0 flex-1 bg-transparent px-2 text-sm text-[#251612] outline-none placeholder:text-[#a89287]"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!input.trim()}
            className={[
              "flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-white transition",
              input.trim()
                ? "bg-[linear-gradient(135deg,#F4622A,#FFB06A)] shadow-[0_8px_18px_rgba(244,98,42,0.22)]"
                : "bg-[#d8cec7]",
            ].join(" ")}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}

function MessageItem({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[82%] rounded-[18px_4px_18px_18px] bg-white px-4 py-3 text-sm leading-6 text-[#3a2a24] shadow-[0_10px_24px_rgba(126,75,48,0.10)]">
          {message.text}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-2 flex items-center gap-2">
        <img
          src={orbLogo}
          alt=""
          className="h-[18px] w-[18px] object-contain"
          aria-hidden="true"
        />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b86f4f]">
          AORI
        </span>
      </div>
      <p className="pl-6 text-[15px] leading-7 text-[#3a2a24]/[0.82]">
        {message.text}
      </p>
      {message.pattern && <PatternCard pattern={message.pattern} />}
    </motion.div>
  );
}

function PatternCard({
  pattern,
}: {
  pattern: { name: string; confidence: number };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.25 }}
      className="ml-6 mt-4 rounded-[22px] bg-[linear-gradient(135deg,#fff0df,#ffbf8f)] p-4 shadow-[0_16px_34px_rgba(190,93,48,0.16)]"
    >
      <div className="flex items-center gap-2 text-[#d95d36]">
        <Zap className="h-4 w-4" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-[0.16em]">
          Pattern Detected
        </span>
      </div>
      <h3 className="mt-3 font-['Playfair_Display'] text-2xl font-semibold leading-tight">
        {pattern.name}
      </h3>
      <p className="mt-1 text-sm text-[#7d5f50]">
        {pattern.confidence}% confidence
      </p>
      <p className="mt-4 text-sm font-medium text-[#5f3f33]">
        Does this resonate?
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Yes, deeply", "Somewhat", "Not really"].map((label) => (
          <button
            key={label}
            type="button"
            className="min-h-10 rounded-full bg-white/70 px-2 text-[11px] font-semibold text-[#b85f3d] shadow-sm"
          >
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <img
          src={orbLogo}
          alt=""
          className="h-[18px] w-[18px] object-contain"
          aria-hidden="true"
        />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b86f4f]">
          AORI
        </span>
      </div>
      <div className="flex gap-1.5 pl-6">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: index * 0.15,
            }}
            className="h-2 w-2 rounded-full bg-[#f17b44]"
          />
        ))}
      </div>
    </div>
  );
}
