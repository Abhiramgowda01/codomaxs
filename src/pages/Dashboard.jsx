import { Link, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBlogs } from '../context/BlogContext';
import { useToast } from '../context/ToastContext';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { getUserBlogs, deleteBlog } = useBlogs();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [confirmId, setConfirmId] = useState(null);

  const myBlogs = useMemo(
    () => getUserBlogs(currentUser.email).sort((a, b) => new Date(b.date) - new Date(a.date)),
    [getUserBlogs, currentUser.email]
  );

  const published = myBlogs.filter((b) => b.status === 'published').length;
  const drafts = myBlogs.filter((b) => b.status === 'draft').length;

  const handleDelete = (id) => {
    deleteBlog(id);
    setConfirmId(null);
    showToast('Post deleted.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
            Welcome back, {currentUser.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">Here&apos;s what&apos;s happening with your writing.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/create')}>+ Create new blog</Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total blogs" value={myBlogs.length} accent />
        <StatCard label="Published" value={published} />
        <StatCard label="Drafts" value={drafts} />
      </div>

      <div className="mt-10">
        <h2 className="mb-4 font-display text-xl font-semibold text-[var(--ink)]">Your posts</h2>

        {myBlogs.length === 0 ? (
          <EmptyState
            title="You haven't written anything yet"
            description="Your published posts and drafts will show up here."
            action={<Link to="/create"><Button variant="primary">Write your first post</Button></Link>}
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white/60">
            <div className="scrollbar-thin overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-[var(--border)] bg-[var(--paper-alt)]">
                  <tr>
                    <th className="px-5 py-3 font-semibold text-[var(--ink-soft)]">Title</th>
                    <th className="px-5 py-3 font-semibold text-[var(--ink-soft)]">Status</th>
                    <th className="px-5 py-3 font-semibold text-[var(--ink-soft)]">Date</th>
                    <th className="px-5 py-3 font-semibold text-[var(--ink-soft)] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myBlogs.map((blog) => (
                    <tr key={blog.id} className="border-b border-[var(--border)] last:border-0">
                      <td className="max-w-[220px] truncate px-5 py-4 font-medium text-[var(--ink)]">{blog.title}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            blog.status === 'published'
                              ? 'bg-[var(--accent)]/10 text-[var(--accent-dark)]'
                              : 'bg-[var(--gold)]/15 text-[#8a6a1c]'
                          }`}
                        >
                          {blog.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[var(--ink-soft)]">{formatDate(blog.date)}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Button variant="secondary" onClick={() => navigate(`/edit/${blog.id}`)}>Edit</Button>
                          {confirmId === blog.id ? (
                            <div className="flex items-center gap-1">
                              <Button variant="danger" onClick={() => handleDelete(blog.id)}>Confirm</Button>
                              <Button variant="ghost" onClick={() => setConfirmId(null)}>Cancel</Button>
                            </div>
                          ) : (
                            <Button variant="danger" onClick={() => setConfirmId(blog.id)}>Delete</Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
