import React, { useState } from 'react';
import { LockKeyhole, Loader2, LogIn, ShieldCheck } from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Login failed.');
      }

      window.location.assign('/admin/dashboard');
    } catch (submitError) {
      setError(submitError.message || 'Login failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#07111F] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
        <section className="w-full max-w-md rounded-lg border border-primary/20 bg-[#0A1325] shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
          <div className="h-1 w-full rounded-t-lg bg-gold-gradient" />
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                <ShieldCheck className="h-6 w-6 text-primary-light" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-light/80">CNES</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Admin Login</h1>
              </div>
            </div>

            {error ? (
              <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                {error}
              </div>
            ) : null}

            <div className="space-y-5">
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
                  Email
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-lg border border-white/10 bg-[#07111F] px-4 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="admin@cnes.online"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
                  <input
                    id="admin-password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="h-12 w-full rounded-lg border border-white/10 bg-[#07111F] px-4 pl-12 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="Enter password"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold-gradient px-5 text-sm font-bold uppercase tracking-[0.12em] text-background transition hover:-translate-y-0.5 hover:shadow-gold-glow disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
              Login
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Login;
