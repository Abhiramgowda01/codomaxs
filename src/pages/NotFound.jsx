import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-6xl font-semibold text-[var(--ink)]">404</h1>
      <p className="mt-3 text-[var(--ink-soft)]">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/" className="mt-6"><Button variant="primary">Back to home</Button></Link>
    </div>
  );
}
