import { BrainCircuit, Dna, FlaskConical, Orbit, ScanSearch, Waves } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    title: "AI Molecule Prediction",
    description:
      "Generate and rank novel compounds with multi-objective models tuned for potency, toxicity, and manufacturability.",
    icon: BrainCircuit
  },
  {
    title: "Protein Folding Insights",
    description:
      "Visualize structural confidence and residue-level shifts across target proteins with explainable folding intelligence.",
    icon: Dna
  },
  {
    title: "Simulation Workflows",
    description:
      "Run data-driven molecular simulations that align assay history, binding affinity, and kinetic outcomes in one place.",
    icon: FlaskConical
  },
  {
    title: "Target Landscape Mapping",
    description:
      "Prioritize disease pathways faster with live interaction networks and biomarker enrichment layers.",
    icon: Orbit
  },
  {
    title: "Lab Signal Detection",
    description:
      "Surface unexpected response patterns from experiment streams using anomaly-aware biotech analytics.",
    icon: ScanSearch
  },
  {
    title: "Clinical Readiness Forecasting",
    description:
      "Project development risk and timeline confidence before compounds move into expensive validation cycles.",
    icon: Waves
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
      <SectionHeading
        eyebrow="Core Capabilities"
        title="Built for teams that move from wet lab insight to AI-guided decisions."
        description="Everything in the platform is designed to compress the feedback loop between raw biological data and high-confidence candidate selection."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.07] hover:shadow-glow"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 transition duration-300 group-hover:scale-105 group-hover:border-cyan-200/40 group-hover:bg-cyan-300/15">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
