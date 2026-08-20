const variants = {
  primary:
    'bg-[var(--accent)] text-white hover:bg-[var(--accent-dark)] focus-visible:ring-[var(--accent)]',
  secondary:
    'bg-transparent text-[var(--ink)] border border-[var(--border)] hover:border-[var(--ink)] focus-visible:ring-[var(--ink)]',
  ghost:
    'bg-transparent text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-[var(--paper-alt)] focus-visible:ring-[var(--ink)]',
  danger:
    'bg-transparent text-[var(--danger)] border border-[var(--danger)]/40 hover:bg-[var(--danger)]/10 focus-visible:ring-[var(--danger)]',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)] active:scale-[0.98] ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
