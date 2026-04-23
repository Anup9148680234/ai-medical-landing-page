import Link from "next/link";

import { cn } from "@/lib/utils";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function GlowButton({
  href,
  children,
  variant = "primary",
  className
}: GlowButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-6 py-3 text-sm font-medium tracking-wide transition duration-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        variant === "primary"
          ? "border-cyan-300/30 bg-cyan-300/10 text-white shadow-button hover:-translate-y-0.5 hover:border-cyan-200/60 hover:bg-cyan-300/20"
          : "border-white/10 bg-white/5 text-slate-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10",
        className
      )}
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-300/20 to-violet-500/0 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
