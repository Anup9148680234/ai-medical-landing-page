export function GridBackground() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-[size:72px_72px] opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,247,255,0.14),transparent_22%),radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.14),transparent_18%),radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.18),transparent_20%)]" />
    </>
  );
}
