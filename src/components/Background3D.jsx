import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function FloatingShape({ position, geometry, color, speed, distort, scale }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
  });
  return (
    <Float speed={speed * 2} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry}
        <MeshDistortMaterial color={color} transparent opacity={0.12} roughness={0.3} metalness={0.9} distort={distort} speed={1.5} />
      </mesh>
    </Float>
  );
}

function WireShape({ position, geometry, color, speed, scale }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.15;
    ref.current.rotation.z = state.clock.elapsedTime * speed * 0.1;
  });
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry}
        <meshBasicMaterial color={color} wireframe transparent opacity={0.06} />
      </mesh>
    </Float>
  );
}

function Particles({ count = 250 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { p[i * 3] = (Math.random() - 0.5) * 20; p[i * 3 + 1] = (Math.random() - 0.5) * 20; p[i * 3 + 2] = (Math.random() - 0.5) * 20; }
    return p;
  }, [count]);

  const colors = useMemo(() => {
    const c = new Float32Array(count * 3);
    const palette = [new THREE.Color("#5eead4"), new THREE.Color("#c084fc"), new THREE.Color("#fb7185"), new THREE.Color("#60a5fa")];
    for (let i = 0; i < count; i++) { const col = palette[Math.floor(Math.random() * palette.length)]; c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
    return c;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.015;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function MouseLight() {
  const light = useRef();
  const { viewport } = useThree();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const h = (e) => setMouse({ x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 });
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);

  useFrame(() => {
    if (!light.current) return;
    light.current.position.x = mouse.x * viewport.width * 0.5;
    light.current.position.y = mouse.y * viewport.height * 0.5;
  });

  return <pointLight ref={light} color="#5eead4" intensity={1.5} distance={8} />;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[5, 5, 5]} color="#5eead4" intensity={0.4} />
      <pointLight position={[-5, -3, 3]} color="#c084fc" intensity={0.3} />
      <pointLight position={[0, 3, -5]} color="#fb7185" intensity={0.2} />
      <MouseLight />
      <Particles count={250} />
      <Stars radius={15} depth={50} count={600} factor={2} saturation={0.3} fade speed={0.4} />

      <FloatingShape position={[-3.5, 1, -3]} geometry={<icosahedronGeometry args={[1.5, 1]} />} color="#5eead4" speed={0.25} distort={0.3} scale={1} />
      <FloatingShape position={[3, -1, -4]} geometry={<torusGeometry args={[1, 0.4, 16, 32]} />} color="#c084fc" speed={0.2} distort={0.2} scale={1.1} />
      <FloatingShape position={[0, 2.5, -5]} geometry={<octahedronGeometry args={[1, 0]} />} color="#fb7185" speed={0.3} distort={0.25} scale={0.8} />
      <FloatingShape position={[-2, -2, -3]} geometry={<dodecahedronGeometry args={[0.8, 0]} />} color="#60a5fa" speed={0.18} distort={0.35} scale={0.9} />

      <WireShape position={[2, 0, -2]} geometry={<icosahedronGeometry args={[2, 1]} />} color="#5eead4" speed={0.12} scale={0.7} />
      <WireShape position={[-4, 3, -5]} geometry={<torusKnotGeometry args={[0.8, 0.3, 64, 16]} />} color="#c084fc" speed={0.08} scale={0.6} />
    </>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <Scene />
      </Canvas>
    </div>
  );
}
