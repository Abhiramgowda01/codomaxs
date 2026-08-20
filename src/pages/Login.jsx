import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLogin } from '../utils/validators';
import FormField from '../components/FormField';
import Button from '../components/Button';

const inputClass =
  'w-full rounded-lg border border-[var(--border)] bg-white/70 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = login(form);
    setSubmitting(false);

    if (!result.ok) {
      setErrors({ form: result.message });
      showToast(result.message, 'error');
      return;
    }
    showToast('Welcome back!');
    navigate(location.state?.from || '/dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">Welcome back</h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">Log in to write, edit, and manage your posts.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        {errors.form && (
          <p className="rounded-lg bg-[#fbeae5] px-4 py-2.5 text-sm text-[#8a3620]" role="alert">
            {errors.form}
          </p>
        )}
        <FormField label="Email" id="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField label="Password" id="password" error={errors.password}>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className={inputClass + ' pr-16'}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[var(--accent)]"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </FormField>
        <Button type="submit" variant="primary" className="mt-2 w-full py-3" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--ink-soft)]">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-semibold text-[var(--accent)] hover:text-[var(--accent-dark)]">
          Register
        </Link>
      </p>
    </div>
  );
}
