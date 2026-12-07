import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  CircleDot,
  Compass,
  Gauge,
  Move3D,
  Rotate3D,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

import heroImage from "../assets/hero-ballet.png";
import { concepts } from "../data/concepts";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "The Physics of Ballet | Biomechanics of the Seven Movements" },
      {
        name: "description",
        content:
          "Explore the biomechanics and physics behind ballet's seven foundational movements: plié, tendu, dégagé, rond de jambe, frappé, fondu, and grand battement.",
      },
      {
        property: "og:title",
        content: "The Physics of Ballet | Biomechanics of the Seven Movements",
      },
      {
        property: "og:description",
        content:
          "Explore the biomechanics and physics behind ballet's seven foundational movements.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const movements = [
  {
    number: "01",
    title: "Plié",
    subtitle: "To bend",
    icon: Move3D,
    physics: [
      { label: "Eccentric loading", value: "Muscles lengthen under tension to control descent" },
      { label: "Ground reaction force", value: "Can reach 4–6× body weight during dynamic landings" },
      { label: "Energy storage", value: "Elastic potential stored in tendons for the rebound" },
    ],
    description:
      "As the knees bend, the quadriceps and hamstrings lengthen, absorbing and slowing down the body's downward momentum. The muscles and tendons of the leg, including the Achilles tendon, store elastic potential energy as they stretch. The energy is released to power jumps.",
    highlight:
      "Often, students don't put their heels fully down in between fast jumps. This prevents the tendon and surrounding muscles from properly stretching and absorbing the force of the jump. Over time, this puts excessive strain on the Achilles, increasing the risk of an injury.",
  },
  {
    number: "02",
    title: "Tendu",
    subtitle: "To stretch",
    icon: Target,
    physics: [
      { label: "Friction modulation", value: "Sliding foot redistributes pressure across the floor" },
      { label: "Moment arm", value: "Long leg creates torque around the hip joint" },
      { label: "Ground reaction", value: "Force vector shifts along the foot's path" },
    ],
    description:
      "As the working foot slides along the floor, the muscles of the lower leg and ankle lengthen eccentrically to control the stretch. The foot transitions from a broad contact area to a pinpoint edge, shifting the ground reaction force forward and preparing the leg for lift-off. Turnout at the hip keeps the femur rotating outward so the stretch stays aligned with the body's center line.",
    highlight:
      "Often, students roll in on the supporting foot or let the working hip hike as the leg reaches its full extension. This breaks the alignment chain from hip to heel and forces the ankle and knee to compensate, which can strain the medial knee and prevent a clean line.",
  },
  {
    number: "03",
    title: "Dégagé",
    subtitle: "To disengage",
    icon: Zap,
    physics: [
      { label: "Impulse", value: "Rapid force application lifts the foot from the floor" },
      { label: "Momentum", value: "Small mass of the leg means quick acceleration" },
      { label: "Ballon", value: "The illusion of suspension comes from clean impulse timing" },
    ],
    description:
      "A quick impulse from the calf and thigh muscles accelerates the lower leg off the floor. Because the leg's mass is small compared with the torso, it can change direction rapidly with relatively little force. The pointed foot acts as a rigid lever, and the energy stored in the Achilles tendon during the brush helps snap the foot back to the floor.",
    highlight:
      "Often, students lift the working hip or drop the standing side to get the leg higher. This distorts the pelvis and shifts the center of mass away from the base of support, making the dégagé look heavy and reducing the precision that gives the step its light, suspended quality.",
  },
  {
    number: "04",
    title: "Rond de jambe",
    subtitle: "Round of the leg",
    icon: Rotate3D,
    physics: [
      { label: "Angular kinematics", value: "The leg traces a circular arc in space" },
      { label: "Hip rotation", value: "Turnout rotates the femur within the acetabulum" },
      { label: "Centripetal control", value: "Core stabilizes the turning axis" },
    ],
    description:
      "The gesture leg moves through a curved path while the standing leg acts as a fixed axis. Continuous muscle force around the hip guides the leg along the arc, because inertia naturally wants the leg to travel in a straight line. Turnout at the hip increases the effective radius of the circle and changes the muscle recruitment around the joint.",
    highlight:
      "Often, students let the pelvis tilt or the working hip hike to achieve a bigger circle. This collapses the turnout and turns a circular path into an oval, forcing the lower back and standing hip to absorb the extra torque instead of distributing it cleanly through the hip socket.",
  },
  {
    number: "05",
    title: "Frappé",
    subtitle: "To strike",
    icon: Gauge,
    physics: [
      { label: "Impact force", value: "Rapid strike creates a sharp peak force" },
      { label: "Elastic recoil", value: "Calf muscles load and release like a whip" },
      { label: "Rate of force development", value: "Trains explosive power for jumps" },
    ],
    description:
      "The working leg strikes the floor and recoils, training the neuromuscular system to produce force quickly. The calf muscles and Achilles tendon load like a spring during the strike and release stored elastic energy as the foot rebounds. The pointed foot acts as a rigid lever, concentrating the force at the ball of the foot.",
    highlight:
      "Often, students strike from the knee instead of the ankle, or they hold the foot too rigidly after the strike. This reduces the elastic recoil and forces the quadriceps to do all the work, which limits speed and can create a sharp, jarring impact through the knee rather than a crisp, whip-like rebound.",
  },
  {
    number: "06",
    title: "Fondu",
    subtitle: "To melt",
    icon: CircleDot,
    physics: [
      { label: "Center of mass", value: "Body weight shifts smoothly onto one leg" },
      { label: "Controlled descent", value: "Eccentric contraction on the standing side" },
      { label: "Asymmetric loading", value: "Single-leg stability challenges balance" },
    ],
    description:
      "As one knee bends and the other leg extends, the center of mass must remain over the shrinking base of support. The standing leg performs an eccentric squat while the gesture leg lengthens in opposition. The muscles of the standing hip and thigh lengthen under tension to control the descent, then concentrically contract to rise.",
    highlight:
      "Often, students sit back into the hip or fail to transfer their full weight onto the standing leg. This leaves the gesture leg bearing load and makes the descent unstable, forcing the standing knee to track inward and increasing strain on the medial ligaments of the knee.",
  },
  {
    number: "07",
    title: "Grand battement",
    subtitle: "Big beat",
    icon: Sparkles,
    physics: [
      { label: "Projectile arc", value: "Leg swings through a large angular range" },
      { label: "Conservation of momentum", value: "Hip initiates; leg follows through" },
      { label: "Angular velocity", value: "High-speed leg swing requires core braking" },
    ],
    description:
      "The leg is thrown to its maximum height and caught by the hip flexors and core. Momentum carries the leg upward; antagonist muscles at the back of the hip and hamstrings then lengthen eccentrically to decelerate the leg at the peak. The supporting side must remain stable so the torso does not recoil with the swinging leg.",
    highlight:
      "Often, students throw the leg by leaning back or hiking the working hip. This borrows range from the lower back instead of the hip joint, compresses the lumbar spine, and prevents the core from stabilizing the pelvis, which ultimately limits how high and controlled the battement can be.",
  },
];


function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero px-6 pb-20 pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-soft backdrop-blur-sm">
                <Compass className="h-4 w-4 text-rose" aria-hidden="true" />
                Biomechanics & Physics
              </p>
              <h1 className="text-balance font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-ink lg:text-7xl">
                Tutu Much To Learn!
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Ballet looks effortless, but beneath the grace lies a precise
                balance between force, momentum, and the human body. 
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#movements"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-lift"
                >
                  Explore the movements
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#concepts"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  Key concepts
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-3xl shadow-lift">
                <img
                  src={heroImage}
                  alt="Abstract illustration of a ballet dancer with geometric motion lines suggesting biomechanics"
                  width={1344}
                  height={896}
                  className="h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Coach spotlight */}
      <section className="px-6 pt-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl border border-border bg-gradient-card p-8 shadow-soft sm:flex-row sm:items-center sm:justify-between lg:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose/10 text-rose">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">Analyze your movement with AI</h2>
              <p className="mt-2 max-w-xl text-muted-foreground">Upload a dance video and get pose tracking and feedback on your technique.</p>
            </div>
          </div>
          <Link to="/ai-coach" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-lift">
            Launch AI Dance Coach
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-20 lg:py-28" id="concepts">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
              Physics Applied to Ballet
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Every plié, tendu, and battement is governed by the same laws that
              describe rockets, pendulums, and springs. Understanding these
              principles can allow dancers target their focus in specific
              movements.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {concepts.map((concept) => (
              <Link
                key={concept.slug}
                to="/concepts/$slug"
                params={{ slug: concept.slug }}
                className="group flex flex-col rounded-2xl border border-border bg-gradient-card p-6 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <h3 className="font-serif text-xl font-medium text-ink">
                  {concept.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {concept.text}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-rose">
                  Explore the physics
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Movements */}
      <section className="px-6 py-20 lg:py-28" id="movements">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-16">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-rose">
                The seven foundations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                Movement by movement
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Elastic potential energy: "the energy stored in an object when you stretch, compress, or twist it from its normal shape". 
            </p>
          </div>

          <div className="space-y-8">
            {movements.map((movement, index) => {
              const Icon = movement.icon;
              const isEven = index % 2 === 1;
              return (
                <article
                  key={movement.title}
                  className="group overflow-hidden rounded-3xl border border-border bg-gradient-card shadow-soft transition-all hover:shadow-lift"
                >
                  <div
                    className={`grid gap-8 p-8 lg:grid-cols-12 lg:items-center lg:p-12 ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`lg:col-span-5 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose/10 text-rose">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="font-serif text-5xl font-light text-muted-foreground/40">
                          {movement.number}
                        </span>
                      </div>
                      <h3 className="mt-6 font-serif text-3xl font-semibold text-ink">
                        {movement.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium uppercase tracking-wider text-rose">
                        {movement.subtitle}
                      </p>
                      <p className="mt-4 leading-relaxed text-foreground">
                        {movement.description}
                      </p>
                      <blockquote className="mt-6 border-l-2 border-rose pl-4 text-sm italic leading-relaxed text-muted-foreground">
                        {movement.highlight}
                      </blockquote>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="rounded-2xl bg-warm/60 p-6 lg:p-8">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Physics at work
                        </h4>
                        <dl className="mt-6 space-y-6">
                          {movement.physics.map((item) => (
                            <div
                              key={item.label}
                              className="flex flex-col gap-1 sm:flex-row sm:gap-4"
                            >
                              <dt className="min-w-[10rem] text-sm font-semibold text-ink">
                                {item.label}
                              </dt>
                              <dd className="text-sm leading-relaxed text-muted-foreground">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground shadow-lift lg:px-16 lg:py-20">
          <h2 className="font-serif text-3xl font-semibold tracking-tight lg:text-4xl">
            Art and science, perfectly aligned
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed opacity-90 lg:text-lg">
            The seven movements are more than a syllabus—they are a physics
            curriculum disguised as dance. Mastering them means learning to
            cooperate with gravity, leverage, and momentum rather than fight
            them.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary shadow-soft transition-all hover:bg-primary-foreground/90"
            >
              Back to top
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            The Physics of Ballet
          </p>
          <p className="text-xs text-muted-foreground/70">
            Built for dancers, movement scientists, and the curious.
          </p>
        </div>
      </footer>
    </main>
  );
}
