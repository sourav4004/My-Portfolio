export default function SectionDivider() {
  return (
    <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-center px-6">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <span className="mx-4 font-mono text-[10px] text-zinc-700">
        {"/* --- */"}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </div>
  );
}
