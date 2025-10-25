"use client";

import { useMemo, useState } from "react";

type MoodId = "focus" | "create" | "unwind" | "connect";

type Mood = {
  id: MoodId;
  title: string;
  tone: string;
  description: string;
  actions: string[];
};

const moods: Mood[] = [
  {
    id: "focus",
    title: "Deep Focus",
    tone: "Steady",
    description:
      "Trim distractions, protect a 45-minute block, and ship the one thing that moves the needle.",
    actions: [
      "Silence notifications, put your phone in another room, and open only the tab you need.",
      "Write a two-sentence intention for the block so you know when you are done.",
      "Sprint for 30 minutes, pause for a five-minute stretch and water refill, then finish the remaining 15.",
    ],
  },
  {
    id: "create",
    title: "Creative Drift",
    tone: "Loose",
    description:
      "Light the spark with sound, mess around with ideas, and capture anything that makes you curious.",
    actions: [
      "Pick a soundtrack that matches your idea—lofi, piano, cinematic—whatever nudges your brain forward.",
      "Start with a five-minute freewrite or mind-map; quantity beats quality in the warm-up phase.",
      "Commit to documenting one raw concept you uncover. Rough edges welcome.",
    ],
  },
  {
    id: "unwind",
    title: "Reset & Unwind",
    tone: "Gentle",
    description:
      "Cool down your nervous system, step away from screens, and give your mind the soft landing it deserves.",
    actions: [
      "Dim the lights, put your device in airplane mode, and take six deep belly breaths.",
      "Move through a light body scan—head, jaw, shoulders, chest, stomach—release any tension you notice.",
      "Queue a low-stim activity: a crossword, organizing a drawer, brewing tea, or journaling one page.",
    ],
  },
  {
    id: "connect",
    title: "Reach Out",
    tone: "Warm",
    description:
      "Rebuild momentum with a human touch. Align, catch up, or just let somebody know they matter.",
    actions: [
      "Ping one collaborator with a crisp update or question you have been holding.",
      "Send a voice memo or selfie video to a friend you have missed—it takes 60 seconds and sparks joy.",
      "Line up a quick call or co-work session; share intentions before you hop on to keep it meaningful.",
    ],
  },
];

function getMoodById(id: MoodId) {
  return moods.find((mood) => mood.id === id) ?? moods[0];
}

const colors: Record<MoodId, string> = {
  focus: "from-sky-400/20 via-sky-400/10 to-slate-900/60",
  create: "from-fuchsia-400/20 via-fuchsia-400/10 to-slate-900/60",
  unwind: "from-emerald-400/20 via-emerald-400/10 to-slate-900/60",
  connect: "from-amber-400/20 via-amber-400/10 to-slate-900/60",
};

export function MoodPlanner() {
  const [activeMood, setActiveMood] = useState<MoodId>("focus");
  const mood = useMemo(() => getMoodById(activeMood), [activeMood]);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(15,23,42,0.35)]">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-gradient-to-br ${colors[mood.id]} opacity-70 blur-3xl transition duration-500`}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-200/60">Pick a vibe</p>
          <h2 className="mt-1 text-lg font-semibold text-slate-100">Mood-calibrated plan</h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100">
          <span className="inline-flex h-2 w-2 rounded-full bg-lime-300" aria-hidden />
          Live sync
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {moods.map((item) => {
          const isActive = item.id === mood.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveMood(item.id)}
              className={`rounded-2xl border px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${
                isActive
                  ? "border-white/70 bg-white/20 text-slate-900 shadow-lg shadow-black/20"
                  : "border-white/15 bg-white/5 text-slate-200/80 hover:border-white/40 hover:bg-white/10"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-200/60">{item.tone}</p>
              <p className="mt-2 text-sm font-semibold text-inherit">{item.title}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-slate-950/60 p-5">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-200/70">
          {mood.tone} mode activated
        </p>
        <p className="text-base text-slate-100">{mood.description}</p>
        <ul className="space-y-3 text-sm text-slate-200/90">
          {mood.actions.map((action) => (
            <li key={action} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-white/80" aria-hidden />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
