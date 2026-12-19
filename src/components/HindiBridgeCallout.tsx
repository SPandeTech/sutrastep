export function HindiBridgeCallout({
  text,
  compact = false,
}: {
  text: string
  compact?: boolean
}) {
  return (
    <aside
      className={`rounded-2xl border border-gold/50 bg-chip ${compact ? 'px-3 py-2' : 'px-4 py-3'}`}
    >
      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-terracotta">
        Hindi bridge
      </p>
      <p className={`mt-1 text-ink ${compact ? 'text-sm' : 'text-[15px]'} leading-relaxed`}>
        {text}
      </p>
    </aside>
  )
}
