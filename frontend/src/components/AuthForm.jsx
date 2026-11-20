import { useState } from 'react';
import { useAuth } from '../AuthContext';

export default function AuthForm() {
  const { login, signup, setError } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLocalError('');
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'signup') {
        await signup({ name, email, password });
      } else {
        await login({ email, password });
      }
    } catch (err) {
      setLocalError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md border border-line bg-panel p-8 shadow-[0_18px_50px_rgba(28,42,36,0.08)] transition duration-300">
        <p className="font-display text-2xl font-semibold tracking-tight text-accent-dark">Notes</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Sign in to create, edit, and keep your notes private to your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          {mode === 'signup' && (
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium text-ink">Name</span>
              <input
                className="border border-line bg-white px-3 py-2.5 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                autoComplete="name"
              />
            </label>
          )}

          <label className="grid gap-1.5 text-sm">
            <span className="font-medium text-ink">Email</span>
            <input
              className="border border-line bg-white px-3 py-2.5 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </label>

          <label className="grid gap-1.5 text-sm">
            <span className="font-medium text-ink">Password</span>
            <input
              className="border border-line bg-white px-3 py-2.5 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              required
              minLength={6}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {localError && (
            <p className="rounded-sm border border-danger/20 bg-danger/5 px-3 py-2 text-sm text-danger" role="alert">
              {localError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-accent px-4 py-2.5 font-medium rounded-md text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
          </button>
        </form>

        <p className="mt-5 text-sm text-muted">
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button
                type="button"
                className="font-medium text-accent-dark underline underline-offset-4 transition hover:text-accent"
                onClick={() => setMode('signup')}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="font-medium text-accent-dark underline underline-offset-4 transition hover:text-accent"
                onClick={() => setMode('login')}
              >
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
