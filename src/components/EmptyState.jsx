export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border)] bg-white/40 px-6 py-16 text-center">
      <h3 className="font-display text-xl font-semibold text-[var(--ink)]">{title}</h3>
      {description && <p className="max-w-sm text-sm text-[var(--ink-soft)]">{description}</p>}
      {action}
    </div>
  );
}
