import { useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const N = 5;
const R = 7;
const angle = (i: number) => (i / N) * Math.PI * 2;
const posOf = (i: number): [number, number, number] => [Math.cos(angle(i)) * R, 0, Math.sin(angle(i)) * R];
const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Rig({ active, wide }: { active: number; wide: boolean }) {
  const look = useRef(new THREE.Vector3(R, 0, 0));
  const goal = useMemo(() => new THREE.Vector3(), []);
  const aim = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, pointer }, dt) => {
    const a = angle(active);
    const k = 1 - Math.pow(0.02, dt);
    const dist = R + (active === 0 ? 9 : 5.5);
    goal.set(Math.cos(a) * dist + pointer.x * 1.2, 2.4 + pointer.y * 0.8, Math.sin(a) * dist);
    camera.position.lerp(goal, k);
    aim.set(...posOf(active));
    // Desktop: em "Sobre" a forma fica na coluna esquerda, ao lado do texto.
    const side = wide && active === 1 ? 2.8 : 0;
    aim.x += Math.sin(a) * side;
    aim.z -= Math.cos(a) * side;
    if (!wide && active !== 0) aim.y -= 1.6;
    look.current.lerp(aim, k);
    camera.lookAt(look.current);
  });
  return null;
}

function Station({ index, active, color, onSelect, children }: {
  index: number; active: boolean; color: string; onSelect: (i: number) => void; children: ReactNode;
}) {
  const spin = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (spin.current && !still) spin.current.rotation.y += dt * (active ? 0.7 : 0.3); });
  return (
    <Float speed={still ? 0 : 1.5} floatIntensity={0.6}>
      <group
        position={posOf(index)}
        onClick={(e) => { e.stopPropagation(); onSelect(index); }}
        onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = ''; }}
      >
        <group ref={spin} scale={active ? 1.2 : 1}>
          <mesh>
            {children}
            <meshStandardMaterial color={color} flatShading roughness={0.45} metalness={0.2} />
            <Edges color="#9fb4c8" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function Scene({ active, wide, onSelect }: { active: number; wide: boolean; onSelect: (i: number) => void }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [R + 12, 2.4, 0], fov: 55 }} style={{ position: 'fixed', inset: 0, zIndex: 0 }} aria-hidden>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 8, 5]} intensity={1} />
      <Rig active={active} wide={wide} />
      <Station index={0} active={active === 0} color="#3a9be0" onSelect={onSelect}><icosahedronGeometry args={[1.4, 0]} /></Station>
      <Station index={1} active={active === 1} color="#3a9be0" onSelect={onSelect}><octahedronGeometry args={[1.3, 0]} /></Station>
      <Station index={2} active={active === 2} color="#3a9be0" onSelect={onSelect}><dodecahedronGeometry args={[1.2, 0]} /></Station>
      <Station index={3} active={active === 3} color="#e09a3a" onSelect={onSelect}><boxGeometry args={[1.7, 1.7, 1.7]} /></Station>
      <Station index={4} active={active === 4} color="#3a9be0" onSelect={onSelect}><torusKnotGeometry args={[0.8, 0.28, 80, 10]} /></Station>
      <gridHelper args={[40, 40, '#2a6aa0', '#2a6aa0']} position={[0, -2.2, 0]} />
      {!still && <Stars radius={40} depth={20} count={1000} factor={3} fade />}
    </Canvas>
  );
}
