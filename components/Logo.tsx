export default function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#0F172A" />
        <path
          d="M8 19V9l12 10V9"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-[19px] font-bold tracking-tight ${
          invert ? "text-text-invert" : "text-primary"
        }`}
      >
        RagenticStack
      </span>
    </span>
  );
}
