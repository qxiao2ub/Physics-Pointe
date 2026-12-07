export type Concept = {
  slug: string;
  title: string;
  text: string;
  tagline: string;
  formulas: { name: string; equation: string; explanation: string }[];
  sections: { heading: string; body: string }[];
  balletNotes: string[];
};

export const concepts: Concept[] = [
  {
    slug: "center-of-mass",
    title: "Center of mass",
    text: "Ballet technique is the art of keeping the body's combined mass over its base of support. Every movement shifts this point, and balance depends on constant micro-adjustments.",
    tagline: "The invisible point every balance depends on",
    formulas: [
      {
        name: "Center of mass position",
        equation: "r_cm = (Σ mᵢ · rᵢ) / Σ mᵢ",
        explanation:
          "The body is a system of segments—head, torso, arms, legs—each with its own mass and position. The center of mass is the mass-weighted average of all of them, which is why lifting an arm shifts it upward and outward.",
      },
      {
        name: "Static balance condition",
        equation: "Σ F = 0  and  Σ τ = 0",
        explanation:
          "To hold a balance, both the net force (F) and the net torque (τ) about the base of support must be zero. In other words, in an ideal retiré position, all the forces acting on a dancer should be balanced, including the twisting forces (torque). A dancer standing in retiré is continuously adjusting ankle and hip torque to satisfy this equation.",
      },
      {
        name: "Stability margin",
        equation: "d = x_cm − x_base",
        explanation:
          "The horizontal distance between the center of mass projection and the edge of the base of support. When d reaches zero, the dancer tips.",
      },
    ],
    sections: [
      {
        heading: "Movement",
        body: "The center of mass is not fixed to any bone. In a deep cambré back it can travel outside the body entirely. Every port de bras, every extension of the gesture leg, redistributes mass and drags the center of mass with it—so the standing leg must counter-adjust in the same instant.",
      },
      {
        heading: "Base of support",
        body: "Two feet in first position give a base perhaps 30 cm wide. One flat foot reduces it to roughly the length of the foot. Rising to demi-pointe cuts it to a few centimeters; full pointe reduces it to about the area of a coin. The stability margin collapses by more than an order of magnitude across a single relevé.",
      },
      {
        heading: "Training implication",
        body: "Balance is not a static skill but a control problem. Dancers develop faster proprioceptive feedback loops, correcting deviations before they grow. This is why balances improve with practice even without strength gains.",
      },
    ],
    balletNotes: [
      "In fondu, the center of mass must translate laterally onto the standing leg before the descent begins.",
      "In grand battement, the momentum of the swinging leg pulls the center of mass forward unless the core resists.",
      "In arabesque, the torso tilts forward precisely to keep the combined center of mass over the supporting foot.",
    ],
  },
  {
    slug: "ground-reaction-force",
    title: "Ground reaction force",
    text: "A dancer cannot push themselves into the air. They push down on the floor, and the floor pushes back with an equal and opposite force. Learning to use that upward force through alignment and plié is what makes jumps possible and landings safe.",
    tagline: "The floor pushes back",
    formulas: [
      {
        name: "Newton's third law",
        equation: "F_action = −F_reaction",
        explanation:
          "For every action force, there is an equal and opposite reaction force. When a dancer pushes down on the floor, the floor pushes back up with the same size force. That upward reaction force is the ground reaction force (GRF), and it is the only thing that can lift a dancer off the ground.",
      },
      {
        name: "Impulse–momentum theorem",
        equation: "F · Δt = m · Δv",
        explanation:
          "Impulse is the product of force (F) and the time it acts (Δt). It equals the change in momentum, which is mass (m) times change in velocity (Δv). A deeper plié gives more time to push against the floor, so the same force produces a bigger change in upward speed.",
      },
      {
        name: "Landing force",
        equation: "F = m · Δv / Δt",
        explanation:
          "The average landing force equals the change in momentum divided by the landing time. Landing with straight legs makes the stop very sudden, so Δt is small and the force is large. A plié lengthens Δt and spreads the same momentum change over more time, which sharply reduces peak force on the joints.",
      },
    ],
    sections: [
      {
        heading: "Direction",
        body: "Ground reaction force has three parts. The vertical part pushes up against gravity. The horizontal part pushes the dancer forward, backward, or sideways. The twisting part comes from friction and supplies the torque for turns. Turnout changes the angle at which a dancer can direct each part.",
      },
      {
        heading: "Force sizes",
        body: "In a simple relevé the floor pushes back with about 1.2 times body weight. A small sauté landing can reach 3–4 times body weight. Big jumps on a hard floor can hit 5–6 times body weight or more. Sprung floors and proper plié both lower these peaks by increasing the time of landing.",
      },
      {
        heading: "Alignment",
        body: "The upward force from the floor should travel close to the centers of the ankle, knee, and hip. When the force passes far from a joint, it creates a large twisting load inside the body. That internal torque is a major cause of overuse injuries in dance.",
      },
    ],
    balletNotes: [
      "Plié is the mechanism dancers use to control how long a force is applied.",
      "In tendu, the contact area shrinks from the whole foot to the tip of the toe, so the same force creates more local pressure.",
      "In frappé, the strike creates a sharp, brief force spike that trains the leg to produce force quickly.",
      "A common error is landing with the knees nearly straight. This makes Δt very small and sends a large force through the joints.",
    ],
  },
  {
    slug: "angular-momentum",
    title: "Angular momentum",
    text: "Turns, jumps, and leg arcs all involve rotation. By changing body position, dancers alter their moment of inertia and control rotational speed.",
    tagline: "Acceleration of a pirouette",
    formulas: [
      {
        name: "Angular momentum",
        equation: "L = I · ω",
        explanation:
          "Angular momentum (L) is the product of moment of inertia (I) and angular velocity (ω).  Angular momentum is the quantity of rotation an object has, inertia is the tendency of an object to resist change in motion, and angular velocity is a measure of how fast an object rotates around its axis.",
      },
      {
        name: "Conservation of angular momentum",
        equation: "I₁ω₁ = I₂ω₂",
        explanation:
          "Pulling the arms and gesture leg into a tight retiré reduces I, so ω must rise. This is the entire mechanism behind accelerating a pirouette mid-turn.",
      },
      {
        name: "Moment of inertia",
        equation: "I = m * r^2",
        explanation:
          "Inertia is equal to the product of the mass of the object (m) and the radius squared (r^2). Since the radius, or distance from the axis is squared, moving mass inward is disproportionately effective. Halving the radius of the arms quarters their contribution to I.",
      },
      {
        name: "Angular impulse",
        equation: "τ · Δt = ΔL",
        explanation:
          "The change in angular momentum (ΔL) is equal to the product of the torque (τ) and change in time (Δt). Torque is the twisting force that causes an object to rotate. All of the rotation in a turn is generated during the preparation, when the feet can still apply torque against the floor via friction. Once en pointe, no new angular momentum can be created. The angular momentum can only be distributed.",
      },
    ],
    sections: [
      {
        heading: "Preparation",
        body: "In a pirouette from fourth position, the dancer pushes with both feet in opposite directions, creating a force couple about the vertical axis. The angular impulse generated in that fraction of a second determines the maximum number of rotations.",
      },
      {
        heading: "Fouettés",
        body: "A fouetté appears to add rotation each cycle, but the dancer briefly returns to a flat foot and applies a small new torque against the floor. The extension of the leg increases I, slowing the turn; whipping it back in decreases I and restores speed.",
      },
      {
        heading: "Spotting",
        body: "Spotting the head does not add angular momentum—it stabilizes the vestibular system and visual reference. The mechanics of the turn are unchanged; the dancer's ability to perceive and correct them is transformed.",
      },
    ],
    balletNotes: [
      "Rond de jambe trains the hip to move the leg along a circular path against inertia's preference for straight lines.",
      "Grand battement requires the core to absorb the leg's angular momentum at the top of the arc.",
      "Tighter fifth position on landing reduces I and helps arrest residual rotation.",
    ],
  },
  {
    slug: "elastic-energy",
    title: "Elastic energy",
    text: "Tendons and connective tissues act like springs. They store energy when they stretch and give it back when they recoil. This spring-like mechanism powers jumps with less muscular effort.",
    tagline: "The spring inside every jump",
    formulas: [
      {
        name: "Elastic potential energy",
        equation: "U = ½ k x²",
        explanation:
          "Elastic potential energy (U) is the energy stored in a spring-like material. It depends on stiffness (k), which is how hard the tendon resists stretching, and the distance it is stretched or compressed (x). The more the tendon stretches, the more energy it stores—but because x is squared, stretching a little more stores a lot more energy.",
      },
      {
        name: "Stretch-shortening cycle efficiency",
        equation: "η = E_returned / E_stored",
        explanation:
          "Efficiency (η) compares the energy returned to the energy stored. Human tendons return about 90–93% of stored energy if the release happens quickly. Pausing at the bottom of a plié lets the energy escape as heat, so the recoil is much weaker.",
      },
      {
        name: "Jump height from energy",
        equation: "h = v² / 2g",
        explanation:
          "Jump height (h) depends on takeoff velocity (v) and gravity (g). Takeoff velocity comes from two sources: the elastic energy released by the tendons and the work done by the muscles. A quick, springy plié lets the elastic contribution do a large share of the lifting.",
      },
    ],
    sections: [
      {
        heading: "Stretch and release",
        body: "A muscle that lengthens while active, then immediately shortens, produces more force than a shortening contraction alone. During the descent of a plié the Achilles tendon and plantar fascia are loaded like springs; during push-off they release that stored energy.",
      },
      {
        heading: "Timing",
        body: "The elastic benefit fades within about 100–200 milliseconds. This is why petit allegro uses a small, fast plié. A deeper plié held longer stores more energy in theory, but most of it is lost as heat before it can be returned.",
      },
      {
        heading: "Ballon",
        body: "Ballon is the quality of floating suspension at the top of a jump. It comes largely from efficient elastic recoil. The jump looks effortless because the tendons are doing much of the work, not just the muscles.",
      },
    ],
    balletNotes: [
      "Plié is the loading phase of the spring; the jump is its release.",
      "Frappé trains rapid tendon loading with only a small joint movement.",
      "Dégagé relies on a quick impulse rather than a large force, using the same fast-recoil window.",
      "A common error is sitting in a deep plié before a jump. The extra time lets elastic energy leak away as heat, making the jump feel heavy.",
    ],
  },
];

export const conceptBySlug = (slug: string) =>
  concepts.find((concept) => concept.slug === slug);
