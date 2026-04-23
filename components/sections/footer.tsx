import Link from "next/link";
import { Dna } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl text-white">Helix AI</div>
              <div className="text-sm text-slate-400">AI-powered drug discovery systems</div>
            </div>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
          <Link href="#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="#demo" className="transition hover:text-white">
            Demo
          </Link>
          <Link href="#pricing" className="transition hover:text-white">
            Pricing
          </Link>
          <Link href="#" className="transition hover:text-white">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
