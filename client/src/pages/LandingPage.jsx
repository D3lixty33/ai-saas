import { Link } from "react-router-dom";
import {
  Sparkles,
  Lightbulb,
  Target,
  TrendingUp,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* subtle decorative gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(217,119,6,0.08), transparent 70%)",
          }}
        />

        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-28">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-stone-300/70 bg-white/60 px-3 py-1 text-xs font-medium text-stone-600 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-amber-600" />
            Built for freelancers &amp; solo founders
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-stone-900 sm:text-6xl">
            Stop staring at a{" "}
            <em className="italic text-amber-700">blank page</em>.
            <br />
            Start shipping.
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-stone-600">
            Get specific, research-backed SaaS and MVP ideas tailored to your
            skills, niche, and time budget — so you can spend less time
            brainstorming and more time building.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/generate"
              className="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
            >
              <Lightbulb className="h-4 w-4 transition group-hover:text-amber-400" />
              Generate ideas
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
            >
              How it works
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              No signup required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Free to try
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Results in seconds
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-stone-200 bg-white/50">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="mb-10 sm:mb-14">
            <div className="text-xs font-medium uppercase tracking-wider text-amber-700">
              Why it works
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Ideas shaped like{" "}
              <em className="italic text-amber-700">real businesses</em>.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <Feature
              icon={<Target className="h-4 w-4" />}
              title="Specific niches"
              body="No generic 'Uber for X.' Ideas tied to actual user segments with real problems."
            />
            <Feature
              icon={<Zap className="h-4 w-4" />}
              title="Minimal MVPs"
              body="Each idea comes with a 3–5 feature scope you can realistically ship in weeks."
            />
            <Feature
              icon={<TrendingUp className="h-4 w-4" />}
              title="Why now signals"
              body="Every idea includes a market signal or trend explaining the timing."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-stone-200">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="mb-10">
            <div className="text-xs font-medium uppercase tracking-wider text-amber-700">
              How it works
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Three steps, zero fluff.
            </h2>
          </div>

          <ol className="space-y-5">
            <Step
              n="01"
              title="Describe your situation"
              body="Your skills, time budget, target price point, industries you know — whatever narrows the scope."
            />
            <Step
              n="02"
              title="Get structured ideas"
              body="Each includes target user, core problem, MVP features, monetization, and a why-now signal."
            />
            <Step
              n="03"
              title="Pick one and ship"
              body="Copy your favorite, pressure-test it with real users, and build the smallest thing that works."
            />
          </ol>

          <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-[0_1px_0_rgba(0,0,0,0.02),0_8px_24px_-12px_rgba(0,0,0,0.08)] sm:p-10">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Ready to find yours?
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-stone-600">
              Takes less than a minute. You probably already have the right
              skills — you just need the right angle.
            </p>
            <Link
              to="/generate"
              className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
            >
              <Lightbulb className="h-4 w-4 transition group-hover:text-amber-400" />
              Start generating
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200">
        <div className="mx-auto max-w-3xl px-5 py-8 text-center text-xs text-stone-500 sm:px-6">
          Built with Claude. Ideas are starting points — validate before building.
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon, title, body }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-amber-300 hover:shadow-[0_8px_24px_-12px_rgba(217,119,6,0.2)]">
      <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
        {icon}
      </div>
      <h3 className="text-[15px] font-semibold tracking-tight text-stone-900">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{body}</p>
    </div>
  );
}

function Step({ n, title, body }) {
  return (
    <li className="flex gap-5 rounded-xl border border-stone-200 bg-white p-5">
      <div className="font-display text-2xl font-semibold italic text-amber-700">
        {n}
      </div>
      <div>
        <h3 className="text-[15px] font-semibold tracking-tight text-stone-900">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-stone-600">{body}</p>
      </div>
    </li>
  );
}