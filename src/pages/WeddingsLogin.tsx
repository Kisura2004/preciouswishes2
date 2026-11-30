import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Heart, Lock, User } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function WeddingsLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useDocumentMetadata({
    title: 'Weddings Atelier Studio Sign In',
    description: 'Private authentication portal for PreciousWishes Weddings Atelier.',
    noindex: true,
  });

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }

    fetch('/api/weddings/admin/me', { credentials: 'include' })
      .then((res) => {
        if (res.ok) {
          navigate('/admin/weddings', { replace: true });
        }
      })
      .catch(() => {});
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/weddings/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.authenticated && data?.role === 'weddings') {
        navigate('/admin/weddings', { replace: true });
        return;
      }

      setError('Invalid Weddings Studio username or password.');
    } catch {
      setError('Unable to verify credentials right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 flex flex-col justify-center items-center px-4 py-12 font-sans">
      <div className="w-full max-w-md space-y-5">
        <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xl p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2.5">
            <div className="w-14 h-14 rounded-2xl bg-[#0F261F] border border-[#C5A467]/60 text-[#E3C587] mx-auto flex items-center justify-center shadow-sm">
              <Heart size={24} />
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B6B2E]">
              PreciousWishes Weddings Atelier
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              Weddings Studio Sign In
            </h1>
            <p className="text-xs text-stone-500">
              Sign in to manage couple invitation links, seating charts, and live RSVP reports.
            </p>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Studio Username
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-3 text-stone-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter studio username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-3 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer p-0.5"
                  title={showPassword ? 'Hide Password' : 'Show Password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-bold uppercase tracking-wider shadow-md transition cursor-pointer disabled:opacity-60"
            >
              {loading ? 'Verifying Session...' : 'Sign In to Weddings Studio'}
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link
            to="/weddings"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 transition"
          >
            <ArrowLeft size={13} />
            <span>Back to Weddings Overview</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
