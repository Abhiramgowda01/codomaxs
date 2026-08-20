export default function StatCard({ label, value, accent = false }) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${accent ? 'border-[var(--accent)]/30 bg-[var(--accent)]/5' : 'border-[var(--border)] bg-white/60'}`}>
      <p className="text-sm font-medium text-[var(--ink-soft)]">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-[var(--ink)]">{value}</p>
    </div>
  );
}
