import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, ContactShadows } from '@react-three/drei';
import type { Group, Mesh } from 'three';
import {
  angularVelocity, decayMomentum, MAX_ARM_RADIUS, MIN_ARM_RADIUS, momentOfInertia, pushMomentum, radToRevPerSec,
} from '@/lib/pirouette';

type Sim = { L: number; angle: number; armRadius: number; friction: number; turns: number };

const SKIN = '#e8c4a8';
const LEOTARD = '#2b2440';
const TIGHTS = '#f2c9c9';

function Arm({ side, sim }: { side: 1 | -1; sim: React.MutableRefObject<Sim> }) {
  const ref = useRef<Mesh>(null);
  const shown = useRef(sim.current.armRadius);
  useFrame((_, d) => {
    shown.current += (sim.current.armRadius - shown.current) * Math.min(1, d * 8);
    const r = shown.current;
    const m = ref.current;
    if (!m) return;
    // Curve the arm forward as it closes: length stays ~0.6, horizontal reach = r.
    const reach = Math.min(r, 0.6);
    const fwd = Math.sqrt(Math.max(0, 0.36 - reach * reach));
    const x = side * (0.18 + reach / 2);
    m.position.set(x, 1.38, fwd / 2);
    m.rotation.set(0, side * -Math.atan2(fwd, reach), Math.PI / 2);
  });
  return <mesh ref={ref} castShadow><capsuleGeometry args={[0.035, 0.55, 6, 12]} /><meshStandardMaterial color={SKIN} roughness={0.6} /></mesh>;
}

function Dancer({ sim }: { sim: React.MutableRefObject<Sim> }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = sim.current;
    s.L = decayMomentum(s.L, s.friction, dt);
    if (s.L < 0.01) s.L = 0;
    const step = angularVelocity(s.L, s.armRadius) * dt;
    s.angle += step;
    s.turns += step / (2 * Math.PI);
    if (group.current) group.current.rotation.y = s.angle;
  });
  return (
    <group ref={group}>
      {/* supporting leg on relevé */}
      <mesh position={[0, 0.5, 0]} castShadow><capsuleGeometry args={[0.055, 0.85, 6, 12]} /><meshStandardMaterial color={TIGHTS} roughness={0.5} /></mesh>
      {/* retiré: thigh out to the side, shin back to the knee */}
      <mesh position={[0.17, 0.82, 0]} rotation={[0, 0, Math.PI / 2.4]} castShadow><capsuleGeometry args={[0.055, 0.32, 6, 12]} /><meshStandardMaterial color={TIGHTS} roughness={0.5} /></mesh>
      <mesh position={[0.17, 0.66, 0]} rotation={[0, 0, -Math.PI / 2.6]} castShadow><capsuleGeometry args={[0.045, 0.3, 6, 12]} /><meshStandardMaterial color={TIGHTS} roughness={0.5} /></mesh>
      {/* torso + tutu */}
      <mesh position={[0, 1.18, 0]} castShadow><capsuleGeometry args={[0.13, 0.38, 8, 16]} /><meshStandardMaterial color={LEOTARD} roughness={0.4} /></mesh>
      <mesh position={[0, 1.0, 0]} castShadow><cylinderGeometry args={[0.16, 0.42, 0.08, 32]} /><meshStandardMaterial color="#e9a3b4" roughness={0.8} /></mesh>
      {/* neck + head with bun, so the spin is readable */}
      <mesh position={[0, 1.5, 0]}><cylinderGeometry args={[0.04, 0.045, 0.1, 12]} /><meshStandardMaterial color={SKIN} /></mesh>
      <mesh position={[0, 1.63, 0]} castShadow><sphereGeometry args={[0.1, 24, 24]} /><meshStandardMaterial color={SKIN} roughness={0.6} /></mesh>
      <mesh position={[0, 1.68, -0.09]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#3b2a20" /></mesh>
      <Arm side={1} sim={sim} />
      <Arm side={-1} sim={sim} />
    </group>
  );
}

function Floor() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow><circleGeometry args={[4, 64]} /><meshStandardMaterial color="#c9a27a" roughness={0.35} /></mesh>
      {[0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((r) => (
        <mesh key={r} rotation-x={-Math.PI / 2} position-y={0.002}><ringGeometry args={[r - 0.008, r, 64]} /><meshBasicMaterial color="#a07c58" /></mesh>
      ))}
    </group>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-2xl text-ink">{value}<span className="ml-1 text-sm text-muted-foreground">{unit}</span></p>
    </div>
  );
}

export function PirouetteLab({ compact = false }: { compact?: boolean }) {
  const sim = useRef<Sim>({ L: 0, angle: 0, armRadius: MAX_ARM_RADIUS, friction: 0.15, turns: 0 });
  const [armRadius, setArmRadius] = useState(MAX_ARM_RADIUS);
  const [torque, setTorque] = useState(20);
  const [friction, setFriction] = useState(0.15);
  const [readout, setReadout] = useState({ L: 0, turns: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => { sim.current.armRadius = armRadius; }, [armRadius]);
  useEffect(() => { sim.current.friction = friction; }, [friction]);
  useEffect(() => {
    const id = setInterval(() => setReadout({ L: sim.current.L, turns: sim.current.turns }), 100);
    return () => clearInterval(id);
  }, []);

  const I = momentOfInertia(armRadius);
  const w = angularVelocity(readout.L, armRadius);
  const position = armRadius > 0.6 ? 'Second position (open)' : armRadius > 0.4 ? 'Rounded (en avant)' : 'First position (closed)';

  function push() {
    sim.current.L = pushMomentum(torque);
    sim.current.turns = 0;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div data-scene-ready={ready || undefined} className={`overflow-hidden rounded-3xl border border-border bg-gradient-hero shadow-lift ${compact ? 'h-[420px]' : 'h-[560px]'}`}>
        <Canvas shadows camera={{ position: [2.4, 2, 3], fov: 40 }} onCreated={() => setReady(true)}>
          <color attach="background" args={['#f6eee6']} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[3, 5, 2]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
          <Environment>
            <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} />
            <Lightformer intensity={1} color="#f3c6cf" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
          </Environment>
          <Floor />
          <ContactShadows position={[0, 0.003, 0]} opacity={0.4} scale={4} blur={2.5} />
          <Dancer sim={sim} />
          <OrbitControls target={[0, 1, 0]} enablePan={false} minDistance={2} maxDistance={7} maxPolarAngle={Math.PI / 2.05} />
        </Canvas>
      </div>

      <div className="space-y-5">
        <button onClick={push} className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-lift">
          Push off into the pirouette
        </button>

        <label className="block">
          <span className="flex justify-between text-sm font-medium text-foreground"><span>Arm position</span><span className="text-muted-foreground">{position}</span></span>
          <input type="range" min={MIN_ARM_RADIUS} max={MAX_ARM_RADIUS} step={0.01} value={armRadius} onChange={(e) => setArmRadius(+e.target.value)} className="mt-2 w-full accent-[var(--color-rose)]" aria-label="Arm distance from the spin axis" />
          <span className="flex justify-between text-xs text-muted-foreground"><span>Closed · r = {MIN_ARM_RADIUS} m</span><span>Open · r = {MAX_ARM_RADIUS} m</span></span>
        </label>

        <label className="block">
          <span className="flex justify-between text-sm font-medium text-foreground"><span>Push from the floor (τ)</span><span className="text-muted-foreground">{torque} N·m</span></span>
          <input type="range" min={5} max={40} step={1} value={torque} onChange={(e) => setTorque(+e.target.value)} className="mt-2 w-full accent-[var(--color-rose)]" aria-label="Push torque" />
        </label>

        <label className="block">
          <span className="flex justify-between text-sm font-medium text-foreground"><span>Floor friction</span><span className="text-muted-foreground">{friction === 0 ? 'None (ideal)' : friction.toFixed(2)}</span></span>
          <input type="range" min={0} max={0.6} step={0.01} value={friction} onChange={(e) => setFriction(+e.target.value)} className="mt-2 w-full accent-[var(--color-rose)]" aria-label="Floor friction" />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <Stat label="Inertia (I)" value={I.toFixed(2)} unit="kg·m²" />
          <Stat label="Speed (ω)" value={radToRevPerSec(w).toFixed(2)} unit="turns/s" />
          <Stat label="Momentum (L)" value={readout.L.toFixed(2)} unit="kg·m²/s" />
          <Stat label="Turns" value={readout.turns.toFixed(1)} unit="" />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Push off, then pull the arms in. L = I · ω stays the same, so when I gets smaller, ω has to get bigger. Friction is the only thing that slowly drains L.
        </p>
      </div>
    </div>
  );
}
