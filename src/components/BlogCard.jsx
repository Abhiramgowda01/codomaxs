import { Link } from 'react-router-dom';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function BlogCard({ blog }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden bg-[var(--paper-alt)]">
        <img
          src={blog.coverImage || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80'}
          alt={blog.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-[var(--accent-dark)] shadow-sm">
          {blog.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-[var(--ink)] line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-sm text-[var(--ink-soft)] line-clamp-3">{blog.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <div className="text-xs text-[var(--ink-soft)]">
            <span className="font-medium text-[var(--ink)]">{blog.author}</span>
            <span className="mx-1.5">&middot;</span>
            {formatDate(blog.date)}
          </div>
          <Link
            to={`/blog/${blog.id}`}
            className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors"
          >
            Read more &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
