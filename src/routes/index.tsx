import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh bg-white">
      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight text-indigo-700">
            RapidRescue AI™
          </span>
          <a
            href="#cta"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Get Help Now
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.15),transparent_50%)]" />
        <div className="mx-auto max-w-6xl px-6 pb-32 pt-24 sm:pb-40 sm:pt-32">
          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1 text-sm font-medium text-indigo-200">
              Emergency AI Problem-Solving Service
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Urgent Business Problem?
              <br />
              <span className="text-indigo-400">We Solve It in Hours.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-200/80 sm:text-xl">
              Missed a deadline? Compliance document due tomorrow? Proposal that
              needs to be written overnight? We deliver solutions in hours — not
              days or weeks — so you don't lose money, clients, or sleep.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#packages"
                className="w-full rounded-lg bg-indigo-600 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg transition hover:bg-indigo-500 sm:w-auto"
              >
                See Our Packages
              </a>
              <a
                href="#cta"
                className="w-full rounded-lg border border-indigo-400/40 px-8 py-3.5 text-center text-base font-semibold text-indigo-200 transition hover:bg-indigo-800/30 sm:w-auto"
              >
                Submit Your Emergency →
              </a>
            </div>
          </div>
        </div>
        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── Trust / Stats Bar ── */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-gray-100 md:grid-cols-4">
          {[
            ["< 24h", "Avg. delivery time"],
            ["100+", "Problems solved"],
            ["97%", "Client satisfaction"],
            ["4.9★", "Average rating"],
          ].map(([stat, label]) => (
            <div key={stat} className="px-6 py-10 text-center">
              <div className="text-3xl font-bold text-indigo-700">{stat}</div>
              <div className="mt-1 text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pain Point ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Every Hour of Delay Costs You Money
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            When a deadline hits, traditional agencies take weeks. Freelancers
            are booked. Your team is stretched thin. Meanwhile, missed RFPs,
            late compliance filings, unfinished proposals — they all have a
            direct price tag.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Missed Deadlines",
                desc: "RFPs, grant applications, and client deliverables that disappear if late.",
              },
              {
                title: "Compliance Panic",
                desc: "Regulatory filings, SOC reports, or audit responses due tomorrow — not next week.",
              },
              {
                title: "Operational Fire",
                desc: "A bottleneck eating your margin right now that needs an immediate fix.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-lg text-indigo-700">
                  ⚡
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages / Pricing ── */}
      <section id="packages" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Choose Your Rescue Plan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Fixed-price packages. Pay upfront, get your solution delivered
              fast. No hourly billing, no surprise invoices.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Rapid Rescue */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-lg">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Rapid Rescue
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  For urgent one-off tasks
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  $150
                </span>
                <span className="text-gray-500">–$300</span>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Urgent document, proposal, or data task
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Delivered within 24 hours
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  One revision included
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Priority email support
                </li>
              </ul>
              <a
                href="#cta"
                className="block w-full rounded-lg border border-indigo-600 px-4 py-3 text-center text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                Get Rapid Rescue
              </a>
            </div>

            {/* Priority Rescue (featured) */}
            <div className="relative rounded-2xl border-2 border-indigo-600 bg-white p-8 shadow-lg ring-1 ring-indigo-600/20">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                Most Popular
              </span>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Priority Rescue
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  For complex problems on a deadline
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  $500
                </span>
                <span className="text-gray-500">–$1,000</span>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Complex business problem solved within hours
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Same-day delivery (avg. &lt;12h)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Up to 3 revisions included
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Dedicated problem solver assigned
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Priority phone &amp; email support
                </li>
              </ul>
              <a
                href="#cta"
                className="block w-full rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white shadow transition hover:bg-indigo-500"
              >
                Get Priority Rescue
              </a>
            </div>

            {/* Business Recovery */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-lg">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Business Recovery
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  For full operational failures
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  $1,500
                </span>
                <span className="text-gray-500">–$3,000</span>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Full operational failure recovery
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Delivered in 24–48 hours
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Unlimited revisions
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Dedicated team of problem solvers
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  24/7 direct line support
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-600">✓</span>
                  Post-delivery follow-up
                </li>
              </ul>
              <a
                href="#cta"
                className="block w-full rounded-lg border border-indigo-600 px-4 py-3 text-center text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                Get Business Recovery
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Three simple steps from crisis to solution.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Submit Your Problem",
                desc: "Tell us what you need and when. Pick your rescue tier, pay securely, and you're in our queue — immediately.",
                icon: "📝",
              },
              {
                step: "2",
                title: "AI Analyzes + Human Experts",
                desc: "Our AI engine runs an initial analysis. A domain-trained expert reviews, refines, and executes the solution.",
                icon: "⚡",
              },
              {
                step: "3",
                title: "Solution Delivered",
                desc: "Get your completed document, proposal, data, or action plan delivered — often in hours, never past your deadline.",
                icon: "✅",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-2xl shadow-sm">
                  {item.icon}
                </div>
                <div className="mt-4 text-5xl font-black text-indigo-200/60">
                  {item.step}
                </div>
                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Signals ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Urgent Teams
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            When every minute counts, businesses call RapidRescue AI™.
          </p>
          <div className="mt-12 grid gap-6 text-left sm:grid-cols-2">
            {[
              {
                quote:
                  "We had an RFP due in 18 hours and zero proposal written. RapidRescue delivered a complete draft in 9 hours. We won the bid.",
                name: "Sarah K.",
                role: "VP of Operations, SaaS Company",
              },
              {
                quote:
                  "Our SOC 2 evidence collection was stalled for weeks. They organized everything in under a day and saved us from a compliance breach.",
                name: "Marcus J.",
                role: "CISO, FinTech Startup",
              },
              {
                quote:
                  "I needed an investor deck rewritten overnight. Sent it at 11 PM, got the polished version at 6 AM. Pitched at 10 AM and got funded.",
                name: "Priya R.",
                role: "Founder, HealthTech",
              },
              {
                quote:
                  "A data processing bottleneck was costing us $5K/day. They diagnosed and automated the fix in under 6 hours. ROI was instant.",
                name: "David L.",
                role: "CTO, E-Commerce Platform",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-gray-100 bg-gray-50 p-6"
              >
                <p className="text-sm leading-relaxed text-gray-700">
                  "{t.quote}"
                </p>
                <div className="mt-4 border-t border-gray-200 pt-4">
                  <div className="text-sm font-semibold text-gray-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        id="cta"
        className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 py-24"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stop the Bleeding. Get Your Solution Now.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-200/70">
            Don't let another hour of delay cost you money, clients, or
            reputation. Submit your emergency — we'll take it from here.
          </p>
          <p className="mt-3 text-sm text-indigo-300/60">
            Payment collected upfront. Secure checkout via Stripe.
          </p>
          <a
            href="mailto:rescue@rapidrescue.ai"
            className="mt-10 inline-block rounded-lg bg-indigo-600 px-10 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-indigo-500"
          >
            Submit Your Emergency →
          </a>
          <p className="mt-4 text-sm text-indigo-300/50">
            Or email us at{" "}
            <span className="text-indigo-300">rescue@rapidrescue.ai</span> —
            we'll respond within 30 minutes.
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-100 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <span className="text-sm font-semibold text-indigo-700">
            RapidRescue AI™
          </span>
          <div className="flex gap-6 text-sm text-gray-500">
            <span>Emergency AI Problem-Solving</span>
            <span className="text-gray-300">·</span>
            <span>Delivered in hours, not weeks</span>
          </div>
          <div className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} RapidRescue AI. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}