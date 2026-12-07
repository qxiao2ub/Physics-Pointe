import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAccount } from '@/components/account-provider';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';

export const Route = createFileRoute('/auth')({
  head: () => ({ meta: [{ title: 'Author sign in | Physics Pointe' }, { name: 'description', content: 'Sign in to manage your Physics Pointe articles and profile.' }, { property: 'og:title', content: 'Author sign in | Physics Pointe' }, { property: 'og:description', content: 'Your Physics Pointe author account.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: Auth,
});

function Auth() {
  const { user } = useAccount();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (user) void navigate({ to: '/articles', replace: true }); }, [user, navigate]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setMessage('Check your email for a password-reset link.');
      } else if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: `${window.location.origin}/auth` } });
        if (error) throw error;
        if (data.session) await navigate({ to: '/articles' });
        else setMessage('Check your email to confirm your account, then sign in.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await navigate({ to: '/articles' });
      }
    } catch (err) { setError(err instanceof Error ? err.message : 'Please try again.'); }
    finally { setBusy(false); }
  }
  async function social(provider: 'google' | 'lovable') {
    setBusy(true); setError('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: '/articles' });
    } catch { setError('Sign-in could not be completed. Please try again.'); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-md px-6 py-16">
    <h1 className="font-serif text-3xl text-ink">{mode === 'signup' ? 'Create your account' : mode === 'reset' ? 'Reset your password' : 'Sign in'}</h1>
    <form onSubmit={submit} className="mt-8 space-y-5">
      {mode === 'signup' && <label className="block space-y-2 text-sm">Display name<Input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>}
      <label className="block space-y-2 text-sm">Email<Input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      {mode !== 'reset' && <label className="block space-y-2 text-sm">Password<Input required minLength={8} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} /></label>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
      <Button className="w-full" disabled={busy} type="submit">{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset link' : 'Sign in'}</Button>
    </form>
    {mode !== 'reset' && <div className="mt-6 space-y-3 border-t border-border pt-6"><Button variant="outline" className="w-full" disabled={busy} onClick={() => social('google')}>Continue with Google</Button><Button variant="outline" className="w-full" disabled={busy} onClick={() => social('lovable')}>Continue with Lovable</Button></div>}
    <div className="mt-5 flex flex-wrap justify-between gap-2"><Button variant="link" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setMessage(''); }}>{mode === 'signin' ? 'Create account' : 'Back to sign in'}</Button>{mode === 'signin' && <Button variant="link" onClick={() => { setMode('reset'); setError(''); setMessage(''); }}>Forgot password?</Button>}</div>
    <Button asChild variant="link" className="mt-6"><Link to="/articles">Back to articles</Link></Button>
  </main>;
}