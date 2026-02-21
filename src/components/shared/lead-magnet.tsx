'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Mail, ArrowRight, Loader2 } from 'lucide-react';

export function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <section className="py-20 bg-background-dark">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl border border-primary/20 bg-surface p-8 lg:p-12 text-center shadow-[0_0_60px_-10px_rgba(132,204,22,0.15)]">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Check your inbox!</h3>
            <p className="text-gray-400 text-lg">
              Your free 3 AI Commands Cheat Sheet is on its way. Check your email (and spam folder, just in case).
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-background-dark">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl border border-white/10 bg-surface p-8 lg:p-12 shadow-[0_0_60px_-10px_rgba(132,204,22,0.15)] overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-center mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
            </div>

            <h2 className="text-2xl lg:text-3xl font-bold text-white text-center mb-3">
              Get the Free 3 AI Commands Cheat Sheet
            </h2>
            <p className="text-gray-400 text-center mb-8 max-w-lg mx-auto">
              The 3 most powerful AI commands that let you ship a complete SaaS in a weekend. Used by the founder to build this very website.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8 max-w-md mx-auto">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>/project-plan command</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>/figma-to-code command</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>/deploy-prep command</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>Complete weekend workflow</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 flex-1 rounded-lg border-white/10 bg-background-dark text-white placeholder:text-gray-500 focus-visible:ring-primary"
                disabled={status === 'loading'}
              />
              <Button
                type="submit"
                disabled={status === 'loading'}
                className="h-12 min-w-42 rounded-lg bg-primary px-6 font-bold text-background-dark shadow-[0_0_20px_rgba(132,204,22,0.25)] transition-all hover:-translate-y-px hover:shadow-[0_0_25px_rgba(132,204,22,0.4)] hover:bg-primary-hover whitespace-nowrap"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Get the Cheat Sheet
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            {status === 'error' && (
              <p className="mt-3 text-center text-sm text-red-400">{errorMessage}</p>
            )}

            <p className="mt-4 text-center text-xs text-gray-500">
              Free forever. No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
