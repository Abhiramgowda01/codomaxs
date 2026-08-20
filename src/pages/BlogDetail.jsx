import { Link, useNavigate, useParams } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import Button from '../components/Button';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export default function BlogDetail() {
  const { id } = useParams();
  const { getBlogById } = useBlogs();
  const navigate = useNavigate();
  const blog = getBlogById(id);

  if (!blog || blog.status !== 'published') {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">Post not found</h1>
        <p className="mt-2 text-[var(--ink-soft)]">This post may have been removed or is not yet published.</p>
        <Button variant="primary" className="mt-6" onClick={() => navigate('/')}>Back to home</Button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/" className="text-sm font-semibold text-[var(--accent)]">&larr; Back to all posts</Link>

      <span className="mt-6 inline-block rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent-dark)]">
        {blog.category}
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
        {blog.title}
      </h1>
      <div className="mt-4 flex items-center gap-2 text-sm text-[var(--ink-soft)]">
        <span className="font-medium text-[var(--ink)]">{blog.author}</span>
        <span>&middot;</span>
        <span>{formatDate(blog.date)}</span>
      </div>

      {blog.coverImage && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)]">
          <img src={blog.coverImage} alt={blog.title} className="h-64 w-full object-cover sm:h-96" />
        </div>
      )}

      <div className="mt-8 whitespace-pre-line text-base leading-relaxed text-[var(--ink)]">
        {blog.content}
      </div>
    </article>
  );
}
