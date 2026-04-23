import { Check } from "lucide-react";

import { GlowButton } from "@/components/ui/glow-button";
import { SectionHeading } from "@/components/ui/section-heading";

const tiers = [
  {
    name: "Starter",
    price: "$49",
    description: "For small research squads validating early-stage pipelines.",
    features: ["2 model workspaces", "Assay ingestion", "Simulation snapshots", "Email support"],
    highlighted: false
  },
  {
    name: "Pro",
    price: "$149",
    description: "For growing biotech teams running active discovery programs.",
    features: ["Unlimited workspaces", "Protein fold insights", "Advanced simulation reports", "Priority support"],
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For regulated teams needing scale, security, and custom orchestration.",
    features: ["Private deployment", "Compliance workflows", "Custom model tuning", "Dedicated success team"],
    highlighted: false
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
      <SectionHeading
        eyebrow="Pricing"
        title="Flexible plans for every stage of discovery."
        description="Start fast, scale into collaborative molecular programs, and expand with enterprise controls when your pipeline demands it."
        align="center"
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={`rounded-[2rem] border p-7 backdrop-blur-2xl transition duration-300 ${
              tier.highlighted
                ? "border-cyan-300/30 bg-gradient-to-b from-cyan-300/10 via-indigo-500/10 to-violet-500/10 shadow-glow"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-white">{tier.name}</h3>
              {tier.highlighted ? (
                <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Popular
                </span>
              ) : null}
            </div>
            <div className="mt-6 flex items-end gap-2">
              <span className="font-display text-5xl text-white">{tier.price}</span>
              {tier.price !== "Custom" ? <span className="pb-2 text-slate-400">/month</span> : null}
            </div>
            <p className="mt-4 min-h-[56px] text-sm leading-7 text-slate-300">{tier.description}</p>
            <div className="mt-7">
              <GlowButton
                href="#"
                variant={tier.highlighted ? "primary" : "secondary"}
                className="w-full justify-center"
              >
                {tier.highlighted ? "Start Free Trial" : "Choose Plan"}
              </GlowButton>
            </div>
            <ul className="mt-7 space-y-4">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
