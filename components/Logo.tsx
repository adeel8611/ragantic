export default function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      {/* ponytail: plain <img> — static export, no next/image optimization */}
      <img src="/logo.png" alt="" aria-hidden="true" className="h-8 w-auto" />

      <span
        className={`font-display text-[19px] font-bold tracking-tight ${
          invert ? "text-text-invert" : "text-primary"
        }`}
      >
        ReganticStack
      </span>
    </span>
  );
}
