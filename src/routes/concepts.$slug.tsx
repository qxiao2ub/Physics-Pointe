import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sigma } from "lucide-react";

import { conceptBySlug, concepts } from "../data/concepts";

export const Route = createFileRoute("/concepts/$slug")({
  loader: ({ params }) => {
    const concept = conceptBySlug(params.slug);
    if (!concept) throw notFound();
    return { concept };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Concept not found | The Physics of Ballet" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { concept } = loaderData;
    const title = `${concept.title} | The Physics of Ballet`;
    const description = concept.text;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ConceptPage,
});

function ConceptPage() {
  const { concept } = Route.useLoaderData();
  const index = concepts.findIndex((c) => c.slug === concept.slug);
  const next = concepts[(index + 1) % concepts.length]!;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="bg-gradient-hero px-6 pb-16 pt-12 lg:pt-16">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/"
            hash="concepts"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all concepts
          </Link>
          <p className="mt-8 text-sm font-medium uppercase tracking-wider text-rose">
            Key concept
          </p>
          <h1 className="mt-2 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-6xl">
            {concept.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {concept.tagline}
          </p>
        </div>
      </section>

      <section className="px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-16">
          <p className="text-lg leading-relaxed text-foreground">{concept.text}</p>

          {concept.slug === 'angular-momentum' && (
            <Link to="/pirouette-lab" className="flex items-center justify-between gap-4 rounded-3xl border border-border bg-warm/60 p-6 shadow-soft transition-all hover:shadow-lift">
              <span>
                <span className="block font-serif text-xl font-semibold text-ink">Try it in the Interactive Pirouette Lab</span>
                <span className="mt-1 block text-sm text-muted-foreground">Spin a 3D dancer and pull the arms in to see L = I · ω in action.</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
            </Link>
          )}

          <div>
            <h2 className="flex items-center gap-3 font-serif text-2xl font-semibold text-ink lg:text-3xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose/10 text-rose">
                <Sigma className="h-5 w-5" aria-hidden="true" />
              </span>
              The formulas
            </h2>
            <div className="mt-8 space-y-6">
              {concept.formulas.map((formula) => (
                <article
                  key={formula.name}
                  className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft lg:p-8"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {formula.name}
                  </h3>
                  <p className="mt-4 rounded-xl bg-warm/60 px-5 py-4 text-center font-mono text-lg text-ink lg:text-xl">
                    {formula.equation}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {formula.explanation}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {concept.sections.map((section) => (
              <article key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {section.heading}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-warm/60 p-8 lg:p-10">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Seen in the studio
            </h2>
            <ul className="mt-6 space-y-4">
              {concept.balletNotes.map((note) => (
                <li key={note} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/"
              hash="concepts"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All concepts
            </Link>
            <Link
              to="/concepts/$slug"
              params={{ slug: next.slug }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-lift"
            >
              Next: {next.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
