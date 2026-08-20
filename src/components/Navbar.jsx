import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from './Button';

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
  }`;

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    showToast('You have been logged out.');
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--paper)]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)]" onClick={() => setOpen(false)}>
          Inkwell<span className="text-[var(--accent)]">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          {currentUser && <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>}
          {currentUser && <NavLink to="/create" className={linkClass}>Create Blog</NavLink>}
          {!currentUser && <NavLink to="/login" className={linkClass}>Login</NavLink>}
          {!currentUser && <NavLink to="/register" className={linkClass}>Register</NavLink>}
          {currentUser ? (
            <div className="flex items-center gap-3 pl-2">
              <span className="text-sm text-[var(--ink-soft)]">Hi, {currentUser.name.split(' ')[0]}</span>
              <Button variant="secondary" onClick={handleLogout}>Logout</Button>
            </div>
          ) : (
            <Button variant="primary" onClick={() => navigate('/register')}>Get started</Button>
          )}
        </div>

        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`h-0.5 w-6 bg-[var(--ink)] transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 bg-[var(--ink)] transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-[var(--ink)] transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--paper)] px-4 pb-5 pt-2 md:hidden">
          <div className="flex flex-col gap-4">
            <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>Home</NavLink>
            {currentUser && <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>Dashboard</NavLink>}
            {currentUser && <NavLink to="/create" className={linkClass} onClick={() => setOpen(false)}>Create Blog</NavLink>}
            {!currentUser && <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>Login</NavLink>}
            {!currentUser && <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>Register</NavLink>}
            {currentUser && (
              <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="text-sm text-[var(--ink-soft)]">Hi, {currentUser.name.split(' ')[0]}</span>
                <Button variant="secondary" onClick={handleLogout}>Logout</Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
