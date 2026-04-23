import { Quote } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";

const testimonials = [
  {
    quote:
      "Helix AI helped our discovery team narrow thousands of compounds into a focused shortlist with explainable confidence scoring.",
    name: "Dr. Mira Sen",
    role: "VP Discovery, NovaThera"
  },
  {
    quote:
      "The protein insight layer gives our scientists a faster path from raw structural data to experiment-ready hypotheses.",
    name: "Aaron Kline",
    role: "Head of Computational Biology, Cytora Labs"
  },
  {
    quote:
      "We finally have a biotech platform that feels designed for both researchers and operators, not one or the other.",
    name: "Elena Park",
    role: "COO, Axion Biopharma"
  }
];

export function TestimonialsSection() {
  return (
    <section className="relative border-y border-white/10 bg-white/[0.025]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by fast-moving biotech and therapeutics teams."
          description="A clean operating layer for the people shaping the next generation of life science programs."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-2xl"
            >
              <Quote className="h-8 w-8 text-cyan-300" />
              <p className="mt-5 text-base leading-8 text-slate-200">{testimonial.quote}</p>
              <div className="mt-6">
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-slate-400">{testimonial.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
