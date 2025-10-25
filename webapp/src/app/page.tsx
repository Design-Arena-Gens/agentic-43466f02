import Link from "next/link";

import { MoodPlanner } from "@/components/mood-planner";
import { TimeGreeting } from "@/components/time-greeting";

const featureHighlights = [
  {
    title: "Moments that Matter",
    description: "Pick one tiny win so the day feels like forward motion, not overwhelm.",
  },
  {
    title: "Energy-Aware Planning",
    description: "Match your to-do list with how you feel instead of forcing productivity.",
  },
  {
    title: "Micro-Rituals",
    description: "Stack a five-minute ritual to anchor your focus, creativity, or calm.",
  },
];

const quickPrompts = [
  "Give me a 30-minute deep work flow",
  "Line up a creative warm-up",
  "Turn errands into a playlist-backed sprint",
  "Plan a gentle reset for tonight",
  "Suggest a 60-minute social recharge",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(76,_29,_149,_0.35),_transparent_55%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(56,_189,_248,_0.28),_transparent_60%)] blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-14 pt-10 sm:pb-20 sm:pt-16 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-lg font-semibold tracking-tight">
              Hey
            </span>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
                Daily vibe kit
              </p>
              <p className="text-base leading-tight text-slate-100">
                Set the tone for the next pocket of time.
              </p>
            </div>
          </div>
          <Link
            href="#plans"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-400/10 px-5 py-2 text-sm font-semibold text-cyan-200 transition hover:border-cyan-200 hover:bg-cyan-400/20"
          >
            Explore plans
            <span aria-hidden>→</span>
          </Link>
        </header>

        <main className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <section className="space-y-10">
            <div className="space-y-6">
              <TimeGreeting />
              <h1 className="text-balance text-4xl font-semibold leading-tight text-slate-100 sm:text-5xl">
                Hey. What do you feel like making happen today?
              </h1>
              <p className="max-w-2xl text-pretty text-lg text-slate-300 sm:text-xl">
                Tell us your vibe, we stack a micro-plan so you close the day feeling like you did the right thing with the energy you have right now.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {featureHighlights.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-white/15 bg-white/5 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition hover:border-cyan-200/50 hover:bg-white/10"
                >
                  <h2 className="text-lg font-semibold text-slate-100">
                    {feature.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-300/90">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-slate-900/20 p-8 shadow-xl ring-1 ring-white/5">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <h2 className="text-2xl font-semibold text-slate-100">
                    Tiny reset ritual
                  </h2>
                  <p className="text-sm text-slate-300/90">
                    Box breathe for four cycles, jot down one line about what matters now, then choose a mood below to summon a plan. Keep it under five minutes.
                  </p>
                </div>
                <Link
                  href="#ritual"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-semibold text-white transition hover:border-cyan-200/60 hover:bg-cyan-400/20"
                >
                  Start the ritual
                </Link>
              </div>
            </div>
          </section>

          <aside className="space-y-8" id="plans">
            <MoodPlanner />
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold text-slate-100">Quick prompts</h2>
              <p className="mt-2 text-sm text-slate-300/90">
                Drop one of these into your notes and let the vibe carry you.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-200/90">
                {quickPrompts.map((prompt) => (
                  <li
                    key={prompt}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
                    <span>{prompt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>Hey.today — your daily permission slip to go gentle + intentional.</p>
          <div className="flex gap-4">
            <a className="transition hover:text-slate-200" href="#ritual">
              Ritual
            </a>
            <a className="transition hover:text-slate-200" href="#plans">
              Plans
            </a>
            <a className="transition hover:text-slate-200" href="mailto:hello@hey.today">
              Say hi
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
