import { Link, useNavigate } from '@tanstack/react-router';
import { BookOpen, LogOut, Orbit, Sparkles as SparklesIcon } from 'lucide-react';
const Sparkles = SparklesIcon;
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { useAccount } from './account-provider';
import { supabase } from '@/integrations/supabase/client';

export function SiteNav() {
  const { user, ready } = useAccount();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: '/auth', replace: true });
  }
  return <header className="border-b border-border bg-background px-4 sm:px-6">
    <nav aria-label="Main navigation" className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-2 py-3">
      <Link to="/" className="font-serif text-lg font-semibold text-ink">tutumuchtolearn.com</Link>
      <div className="flex max-w-full flex-wrap items-center gap-1 sm:gap-3">
        <Button asChild size="sm" variant="ghost"><Link to="/" activeProps={{ className: 'bg-secondary' }} activeOptions={{ exact: true }}>Ballet</Link></Button>
        <Button asChild size="sm" variant="ghost"><Link to="/pirouette-lab" activeProps={{ className: 'bg-secondary' }}><Orbit aria-hidden="true" />Pirouette Lab</Link></Button>
        <Button asChild size="sm" variant="ghost"><Link to="/ai-coach" activeProps={{ className: 'bg-secondary' }}><Sparkles aria-hidden="true" />AI Coach</Link></Button>
        <Button asChild size="sm" variant="ghost"><Link to="/articles" activeProps={{ className: 'bg-secondary' }}><BookOpen aria-hidden="true" />Articles</Link></Button>
        {ready && (user ? <Button size="icon" variant="ghost" aria-label="Sign out" title="Sign out" onClick={signOut}><LogOut /></Button> : <Button asChild size="sm" variant="outline"><Link to="/auth">Sign in</Link></Button>)}
      </div>
    </nav>
  </header>;
}