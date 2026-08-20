export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--paper-alt)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-display text-lg font-semibold text-[var(--ink)]">
            Inkwell<span className="text-[var(--accent)]">.</span>
          </span>
          <p className="text-sm text-[var(--ink-soft)]">A quiet place to write and read, built for people who like words.</p>
          <p className="text-xs text-[var(--ink-soft)]">&copy; {new Date().getFullYear()} Inkwell</p>
        </div>
      </div>
    </footer>
  );
}
