import { Activity, BarChart3, Microscope, Network, ShieldCheck } from "lucide-react";

import { GlowButton } from "@/components/ui/glow-button";
import { SectionHeading } from "@/components/ui/section-heading";

export function DemoSection() {
  return (
    <section id="demo" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Platform Preview"
            title="A biotech command center designed for scientific clarity."
            description="Teams can monitor candidate quality, simulation confidence, and pathway risk without jumping across disconnected systems."
          />
          <div className="mt-8 space-y-4">
            {[
              {
                title: "Live assay intelligence",
                body: "Track high-signal compounds in real time with adaptive scoring models.",
                icon: Activity
              },
              {
                title: "Secure collaboration",
                body: "Permission-aware workspaces keep your discovery programs protected.",
                icon: ShieldCheck
              },
              {
                title: "Network biology views",
                body: "Understand pathway interactions through graph-native visual exploration.",
                icon: Network
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-2xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-7 text-slate-300">{item.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <GlowButton href="#pricing">See Product Plans</GlowButton>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-r from-cyan-300/10 via-indigo-500/5 to-violet-500/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-glow backdrop-blur-2xl">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div>
                <p className="text-sm text-slate-400">Discovery Workspace</p>
                <h3 className="font-display text-xl text-white">Candidate Prioritization Dashboard</h3>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                <Microscope className="h-3.5 w-3.5" />
                24 assays synced
              </div>
            </div>

            <div className="mt-5 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Lead score trend</p>
                    <p className="mt-1 text-2xl font-semibold text-white">91.6%</p>
                  </div>
                  <BarChart3 className="h-5 w-5 text-cyan-300" />
                </div>
                <div className="flex h-44 items-end gap-3 rounded-2xl bg-[linear-gradient(180deg,rgba(8,47,73,0.45),rgba(2,6,23,0.1))] px-3 pb-3 pt-8">
                  {[45, 58, 66, 70, 79, 88, 96, 90].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-2xl bg-gradient-to-t from-cyan-400 via-sky-400 to-violet-500" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-slate-400">Protein fold confidence</p>
                  <svg viewBox="0 0 300 130" className="mt-4 h-32 w-full">
                    <defs>
                      <linearGradient id="foldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                    <path d="M10 100 C45 50 80 70 115 45 S180 20 225 58 S265 90 290 36" fill="none" stroke="url(#foldGradient)" strokeWidth="4" strokeLinecap="round" />
                    {[
                      [10, 100],
                      [60, 62],
                      [115, 45],
                      [175, 34],
                      [230, 60],
                      [290, 36]
                    ].map(([cx, cy], index) => (
                      <circle key={index} cx={cx} cy={cy} r="4.5" fill="#e2e8f0" />
                    ))}
                  </svg>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-slate-400">Molecular interaction map</p>
                  <div className="relative mt-4 h-36 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(8,47,73,0.45),rgba(2,6,23,0.85))]">
                    {[
                      "left-[16%] top-[28%]",
                      "left-[42%] top-[18%]",
                      "left-[64%] top-[42%]",
                      "left-[30%] top-[64%]",
                      "left-[74%] top-[72%]",
                      "left-[52%] top-[56%]"
                    ].map((position, index) => (
                      <div
                        key={index}
                        className={`absolute h-3.5 w-3.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)] ${position}`}
                      />
                    ))}
                    <div className="absolute left-[20%] top-[30%] h-px w-[26%] rotate-[14deg] bg-white/25" />
                    <div className="absolute left-[44%] top-[24%] h-px w-[18%] rotate-[28deg] bg-white/25" />
                    <div className="absolute left-[35%] top-[58%] h-px w-[22%] -rotate-[8deg] bg-white/25" />
                    <div className="absolute left-[56%] top-[58%] h-px w-[16%] rotate-[30deg] bg-white/25" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
