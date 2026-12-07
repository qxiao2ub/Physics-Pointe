import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const APP_URL = 'https://ai-dancing-coach-emily.streamlit.app/';

export const Route = createFileRoute('/ai-coach')({
  head: () => ({ meta: [
    { title: 'AI Dance Coach | Physics Pointe' },
    { name: 'description', content: 'Upload a dance video and get AI pose analysis and movement feedback.' },
    { property: 'og:title', content: 'AI Dance Coach | Physics Pointe' },
    { property: 'og:description', content: 'AI pose analysis and movement feedback for dancers.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AiCoach,
});

function AiCoach() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-rose">
              <Sparkles className="h-4 w-4" aria-hidden="true" />AI Dance Lab
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink">AI Dance Coach</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">Upload a dance video to analyze your pose and movement.</p>
          </div>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent">
            Open in new tab<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lift">
          <iframe
            src={`${APP_URL}?embed=true`}
            title="AI Dance Coach"
            className="h-[80vh] min-h-[600px] w-full"
            allow="camera; microphone; clipboard-write; fullscreen"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">If the coach is asleep, click "Yes, get this app back up!" inside the frame and wait a moment.</p>
      </div>
    </main>
  );
}
