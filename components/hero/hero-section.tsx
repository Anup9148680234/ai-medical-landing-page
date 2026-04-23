"use client";

import dynamic from "next/dynamic";
import { MutableRefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Beaker, Sparkles } from "lucide-react";

import { GridBackground } from "@/components/background/grid-background";
import { GlowButton } from "@/components/ui/glow-button";

gsap.registerPlugin(ScrollTrigger);

const DnaCanvas = dynamic(() => import("@/components/hero/dna-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[420px] w-full items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl">
      <div className="h-20 w-20 rounded-full border border-cyan-300/30 border-t-cyan-200 animate-spin" />
    </div>
  )
});

type ScrollState = {
  progress: number;
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const scrollStateRef = useRef<ScrollState>({ progress: 0 }) as MutableRefObject<ScrollState>;

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const canvasWrap = canvasWrapRef.current;

    if (!section || !content || !canvasWrap) {
      return;
    }

    const ctx = gsap.context(() => {
      const setContentY = gsap.quickTo(content, "yPercent", {
        duration: 0.2,
        ease: "none"
      });
      const setContentOpacity = gsap.quickTo(content, "opacity", {
        duration: 0.2,
        ease: "none"
      });
      const setCanvasY = gsap.quickTo(canvasWrap, "yPercent", {
        duration: 0.2,
        ease: "none"
      });

      gsap.fromTo(
        content.children,
        {
          opacity: 0,
          y: 36
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out"
        }
      );

      gsap.fromTo(
        canvasWrap,
        {
          opacity: 0,
          scale: 0.92
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.15
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.4,
        onUpdate: (self) => {
          scrollStateRef.current.progress = self.progress;
          setContentY(self.progress * -10);
          setContentOpacity(1 - self.progress * 0.3);
          setCanvasY(self.progress * 12);
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-screen overflow-hidden border-b border-white/10"
    >
      <GridBackground />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.14),transparent_32%),linear-gradient(180deg,rgba(5,8,22,0.15),rgba(5,8,22,0.82))]" />
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-16 pt-28 md:px-10 lg:grid-cols-[1.05fr_1fr] lg:px-12 lg:pt-24">
        <div ref={contentRef} className="relative z-10 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100/90 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            AI-first therapeutics discovery engine
          </div>
          <h1 className="font-display text-5xl leading-none tracking-[-0.04em] text-white sm:text-6xl md:text-7xl">
            Engineer the next clinical breakthrough with living molecular intelligence.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            Helix AI fuses generative modeling, protein reasoning, and simulation workflows
            into one biotech-native platform built to accelerate candidate discovery.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <GlowButton href="#pricing" className="min-w-[180px]">
              Start Free Trial
            </GlowButton>
            <GlowButton href="#demo" variant="secondary" className="min-w-[180px]">
              View Demo
            </GlowButton>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Lead candidates surfaced", value: "2.4x" },
              { label: "Simulation runtime reduced", value: "68%" },
              { label: "Validated assay pathways", value: "94%" }
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-2xl"
              >
                <div className="text-2xl font-semibold text-white">{item.value}</div>
                <div className="mt-1 text-sm text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div ref={canvasWrapRef} className="relative h-[520px] w-full sm:h-[620px] lg:h-[720px]">
          <div className="absolute inset-0 rounded-[2rem] border border-cyan-300/10 bg-white/[0.04] shadow-glow backdrop-blur-2xl" />
          <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-xl">
            <Beaker className="h-3.5 w-3.5 text-cyan-300" />
            Active discovery graph
          </div>
          <div className="absolute bottom-5 right-5 z-20 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              Molecule confidence
              <ArrowRight className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="mt-2 h-2 w-36 rounded-full bg-white/10">
              <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-green-500" />
            </div>
          </div>
          <div className="absolute inset-3 overflow-hidden rounded-[1.7rem] bg-[radial-gradient(circle_at_center,rgba(8,47,73,0.42),rgba(2,6,23,0.9))]">
            <DnaCanvas scrollStateRef={scrollStateRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
