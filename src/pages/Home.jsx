import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/categories';
import BlogCard from '../components/BlogCard';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';

export default function Home() {
  const { getPublishedBlogs } = useBlogs();
  const { currentUser } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const published = getPublishedBlogs();

  const filtered = useMemo(() => {
    return published
      .filter((b) => (category === 'All' ? true : b.category === category))
      .filter((b) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          b.title.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [published, search, category]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#8a6a1c]">
              A platform for people who like to write
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              Publish your thinking, one honest post at a time.
            </h1>
            <p className="mt-6 text-lg text-[var(--ink-soft)]">
              Inkwell is a quiet corner of the internet for essays, notes, and stories &mdash; no algorithm,
              no noise, just words worth reading.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {currentUser ? (
                <Button variant="primary" className="px-6 py-3" onClick={() => (window.location.href = '/create')}>
                  Write a new post
                </Button>
              ) : (
                <Link to="/register">
                  <Button variant="primary" className="px-6 py-3">Start writing &rarr;</Button>
                </Link>
              )}
              <a href="#posts">
                <Button variant="secondary" className="px-6 py-3">Browse posts</Button>
              </a>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-24 top-10 hidden h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl lg:block" />
      </section>

      {/* Posts */}
      <section id="posts" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">Recent posts</h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts, authors..."
              aria-label="Search blogs"
              className="w-full rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm outline-none transition focus:border-[var(--accent)] sm:w-64"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm outline-none transition focus:border-[var(--accent)] sm:w-44"
            >
              <option value="All">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No posts found"
            description="Try a different search term or category, or be the first to publish something here."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
