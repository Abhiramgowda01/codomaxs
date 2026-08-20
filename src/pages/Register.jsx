import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateRegister } from '../utils/validators';
import FormField from '../components/FormField';
import Button from '../components/Button';

const inputClass =
  'w-full rounded-lg border border-[var(--border)] bg-white/70 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = register(form);
    setSubmitting(false);

    if (!result.ok) {
      setErrors({ form: result.message });
      showToast(result.message, 'error');
      return;
    }
    showToast('Account created. Welcome to Inkwell!');
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">Create your account</h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">Join Inkwell and start publishing in minutes.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        {errors.form && (
          <p className="rounded-lg bg-[#fbeae5] px-4 py-2.5 text-sm text-[#8a3620]" role="alert">
            {errors.form}
          </p>
        )}
        <FormField label="Full name" id="name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField label="Email" id="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField label="Password" id="password" error={errors.password}>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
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
        <FormField label="Confirm password" id="confirmPassword" error={errors.confirmPassword}>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={inputClass}
          />
        </FormField>
        <Button type="submit" variant="primary" className="mt-2 w-full py-3" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Register'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--ink-soft)]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[var(--accent)] hover:text-[var(--accent-dark)]">
          Log in
        </Link>
      </p>
    </div>
  );
}
