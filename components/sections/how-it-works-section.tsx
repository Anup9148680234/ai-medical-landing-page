import { DatabaseZap, Sparkles, Workflow } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    title: "Input Rich Scientific Data",
    description:
      "Ingest assay outputs, omics datasets, compound libraries, and prior experiment notes through structured biotech pipelines.",
    icon: DatabaseZap
  },
  {
    title: "AI Processing Layer",
    description:
      "Run generative chemistry, protein reasoning, and adaptive simulation models on a unified molecular knowledge graph.",
    icon: Workflow
  },
  {
    title: "Actionable Discovery Results",
    description:
      "Receive ranked candidates, structural insights, and explainable risk scores to guide the next validation cycle.",
    icon: Sparkles
  }
];

export function HowItWorksSection() {
  return (
    <section className="relative border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Workflow"
          title="From biological signal to decision-ready output in three steps."
          description="The platform keeps every stage connected, so your research team can move faster without losing scientific context."
          align="center"
        />
        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative rounded-3xl border border-white/10 bg-slate-950/50 p-7 backdrop-blur-2xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
