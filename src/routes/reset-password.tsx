import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';

export const Route = createFileRoute('/reset-password')({
  head: () => ({ meta: [{ title: 'Reset password | Physics Pointe' }, { name: 'description', content: 'Set a new password for your Physics Pointe account.' }, { property: 'og:title', content: 'Reset password | Physics Pointe' }, { property: 'og:description', content: 'Recover access to your author account.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { setRecovery(new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery'); }, []);
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (password !== confirm) { setError('Passwords must match.'); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { setError('This reset link may have expired. Request a new link.'); return; }
    await navigate({ to: '/articles' });
  }
  return <main className="mx-auto max-w-md px-6 py-16"><h1 className="font-serif text-3xl text-ink">Set a new password</h1>
    {recovery ? <form onSubmit={submit} className="mt-8 space-y-5"><label className="block space-y-2 text-sm">New password<Input required type="password" minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label><label className="block space-y-2 text-sm">Confirm password<Input required type="password" minLength={8} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} type="submit">Save password</Button></form> : <p className="mt-6 text-muted-foreground">Open the password-reset link from your email to continue.</p>}
    <Button asChild variant="link" className="mt-6"><Link to="/auth">Back to sign in</Link></Button>
  </main>;
}