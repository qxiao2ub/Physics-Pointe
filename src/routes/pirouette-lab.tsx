import { createFileRoute, Link } from '@tanstack/react-router';
import { Orbit } from 'lucide-react';
import { PirouetteLab } from '@/components/pirouette-lab';

export const Route = createFileRoute('/pirouette-lab')({
  ssr: false,
  head: () => ({ meta: [
    { title: 'Interactive Pirouette Lab | Physics Pointe' },
    { name: 'description', content: 'Spin a 3D dancer and see conservation of angular momentum (L = I·ω) live.' },
    { property: 'og:title', content: 'Interactive Pirouette Lab | Physics Pointe' },
    { property: 'og:description', content: 'Pull the arms in and watch the pirouette speed up: angular momentum in 3D.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: LabPage,
});

function LabPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <p className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-rose"><Orbit className="h-4 w-4" aria-hidden="true" />3D Physics Sandbox</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink">Interactive Pirouette Lab</h1>
        <p className="mt-2 mb-8 max-w-2xl text-muted-foreground">
          Push off, then bring the arms in to first position and watch the spin speed up. Drag the stage to view from any angle. Learn the theory on the{' '}
          <Link to="/concepts/$slug" params={{ slug: 'angular-momentum' }} className="text-rose underline underline-offset-4">Angular Momentum</Link> page.
        </p>
        <PirouetteLab />
      </div>
    </main>
  );
}
