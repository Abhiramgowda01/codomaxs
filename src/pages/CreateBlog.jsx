import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBlogs } from '../context/BlogContext';
import { useToast } from '../context/ToastContext';
import { validateBlog } from '../utils/validators';
import { CATEGORIES } from '../data/categories';
import FormField from '../components/FormField';
import Button from '../components/Button';
import BlogCard from '../components/BlogCard';

const inputClass =
  'w-full rounded-lg border border-[var(--border)] bg-white/70 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]';

const emptyForm = { title: '', category: '', description: '', coverImage: '', content: '' };

export default function CreateBlog() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const { currentUser } = useAuth();
  const { addBlog, updateBlog, getBlogById } = useBlogs();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    const existing = getBlogById(id);
    if (!existing || existing.authorEmail !== currentUser.email) {
      setNotFound(true);
      return;
    }
    setForm({
      title: existing.title,
      category: existing.category,
      description: existing.description,
      coverImage: existing.coverImage,
      content: existing.content,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = (status) => {
    const validationErrors = validateBlog(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the highlighted fields.', 'error');
      return;
    }

    if (isEditing) {
      updateBlog(id, { ...form, status });
      showToast(status === 'published' ? 'Post published.' : 'Draft saved.');
    } else {
      addBlog({
        ...form,
        status,
        author: currentUser.name,
        authorEmail: currentUser.email,
      });
      showToast(status === 'published' ? 'Post published.' : 'Draft saved.');
    }
    navigate('/dashboard');
  };

  if (notFound) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">Post not found</h1>
        <p className="mt-2 text-[var(--ink-soft)]">This post doesn&apos;t exist or isn&apos;t yours to edit.</p>
        <Button variant="primary" className="mt-6" onClick={() => navigate('/dashboard')}>Back to dashboard</Button>
      </div>
    );
  }

  const previewBlog = {
    ...form,
    author: currentUser.name,
    date: new Date().toISOString().slice(0, 10),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        {isEditing ? 'Edit post' : 'Write a new post'}
      </h1>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">
        Fill in the details below, then publish or save it as a draft.
      </p>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={() => setPreview(false)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${!preview ? 'bg-[var(--ink)] text-white' : 'text-[var(--ink-soft)]'}`}
        >
          Editor
        </button>
        <button
          type="button"
          onClick={() => setPreview(true)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${preview ? 'bg-[var(--ink)] text-white' : 'text-[var(--ink-soft)]'}`}
        >
          Preview
        </button>
      </div>

      {preview ? (
        <div className="mt-8 max-w-sm">
          <BlogCard blog={{ ...previewBlog, id: 'preview' }} />
        </div>
      ) : (
        <form className="mt-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <FormField label="Blog title" id="title" error={errors.title}>
            <input id="title" name="title" value={form.title} onChange={handleChange} className={inputClass} />
          </FormField>

          <FormField label="Category" id="category" error={errors.category}>
            <select id="category" name="category" value={form.category} onChange={handleChange} className={inputClass}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Cover image URL" id="coverImage">
            <input id="coverImage" name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." className={inputClass} />
          </FormField>

          <FormField label="Short description" id="description" error={errors.description}>
            <textarea id="description" name="description" rows={2} value={form.description} onChange={handleChange} className={inputClass} />
          </FormField>

          <FormField label="Blog content" id="content" error={errors.content}>
            <textarea id="content" name="content" rows={10} value={form.content} onChange={handleChange} className={inputClass} />
          </FormField>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => submit('published')}>Publish</Button>
            <Button variant="secondary" onClick={() => submit('draft')}>Save draft</Button>
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>Cancel</Button>
          </div>
        </form>
      )}
    </div>
  );
}
