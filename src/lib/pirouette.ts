// Pure physics for the pirouette lab: L = I · ω, ΔL = τ · Δt.
export const BODY_INERTIA = 0.9; // kg·m², torso + legs spinning on the vertical axis
export const ARM_MASS = 3.5; // kg per arm
export const PUSH_TIME = 0.3; // s, time the feet push off the floor
export const MIN_ARM_RADIUS = 0.25; // m, arms closed in first position
export const MAX_ARM_RADIUS = 0.75; // m, arms open in second position

export function momentOfInertia(armRadius: number) {
  return BODY_INERTIA + 2 * ARM_MASS * armRadius * armRadius;
}

export function pushMomentum(torque: number) {
  return torque * PUSH_TIME;
}

export function angularVelocity(L: number, armRadius: number) {
  return L / momentOfInertia(armRadius);
}

/** Friction from the floor slowly drains L: dL/dt = -k·L. */
export function decayMomentum(L: number, friction: number, dt: number) {
  return L * Math.exp(-friction * dt);
}

export const radToRevPerSec = (w: number) => w / (2 * Math.PI);
