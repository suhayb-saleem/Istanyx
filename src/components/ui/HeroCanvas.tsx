"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Lightformer, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ─── Mouse position context ─── */
const mouseState = { x: 0, y: 0 };

/* ─── Shared interaction state (mutable, no re-renders) ─── */
const interactionState = {
  hovered: false,
  dragging: false,
  dragStart: { x: 0, y: 0 },
  dragDelta: { x: 0, y: 0 },  // current frame drag delta
  dragVelocity: { x: 0, y: 0 }, // momentum after release
  clickPulses: [] as number[],
};

/* ─── Deterministic pseudo-random ─── */
function pseudoRandom(seed: number) {
  return Math.abs(Math.sin(seed) * 10000) % 1;
}

/* ─── Data Nodes — small floating octahedra ─── */
function DataNode({ position, scale = 0.06 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const seed = useMemo(() => position[0] * 7 + position[1] * 13 + position[2] * 19, [position]);
  const speedY = useMemo(() => 0.25 + pseudoRandom(seed) * 0.35, [seed]);
  const speedX = useMemo(() => 0.15 + pseudoRandom(seed + 1) * 0.25, [seed]);
  const speedZ = useMemo(() => 0.2 + pseudoRandom(seed + 2) * 0.3, [seed]);
  const offsetY = useMemo(() => pseudoRandom(seed + 3) * Math.PI * 2, [seed]);
  const offsetX = useMemo(() => pseudoRandom(seed + 4) * Math.PI * 2, [seed]);
  const offsetZ = useMemo(() => pseudoRandom(seed + 5) * Math.PI * 2, [seed]);

  useFrame((_state, delta) => {
    if (ref.current) {
      timeRef.current += delta;
      // Multi-axis organic floating
      ref.current.position.y = position[1] + Math.sin(timeRef.current * speedY + offsetY) * 0.12;
      ref.current.position.x = position[0] + Math.cos(timeRef.current * speedX + offsetX) * 0.08;
      ref.current.position.z = position[2] + Math.sin(timeRef.current * speedZ + offsetZ) * 0.08;
      
      // Multi-axis rotation
      ref.current.rotation.x += delta * (0.15 + pseudoRandom(seed) * 0.25);
      ref.current.rotation.y += delta * (0.2 + pseudoRandom(seed + 1) * 0.25);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[scale, 0]} />
      <meshStandardMaterial
        color="#2BAA7A"
        emissive="#2BAA7A"
        emissiveIntensity={1.5}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

/* ─── Segmented Orbital Ring — interactive on hover ─── */
function SegmentedRing({
  radius,
  rotationSpeed,
  tilt,
  thickness = 0.02,
  color = "#D6B36A",
  emissiveIntensity = 0.3,
  segments = 8,
  gapRatio = 0.15,
}: {
  radius: number;
  rotationSpeed: number;
  tilt: [number, number, number];
  thickness?: number;
  color?: string;
  emissiveIntensity?: number;
  segments?: number;
  gapRatio?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const torusMat = useRef<THREE.MeshStandardMaterial>(null);
  const currentSpeed = useRef(rotationSpeed);
  const currentEmissive = useRef(emissiveIntensity);
  const currentOpacity = useRef(0.35);

  const timeRef = useRef(0);
  const seed = useMemo(() => radius * 11 + rotationSpeed * 17, [radius, rotationSpeed]);

  useFrame((_state, delta) => {
    timeRef.current += delta;
    const isHovered = interactionState.hovered;

    // Smoothly interpolate speed: 3.5x boost on hover (using delta-aware lerp)
    const targetSpeed = isHovered ? rotationSpeed * 3.5 : rotationSpeed;
    currentSpeed.current += (targetSpeed - currentSpeed.current) * 5 * delta;

    // Smoothly interpolate glow: brighter on hover
    const targetEmissive = isHovered ? emissiveIntensity * 2.5 : emissiveIntensity;
    currentEmissive.current += (targetEmissive - currentEmissive.current) * 6 * delta;

    // Ring opacity boost on hover
    const targetOpacity = isHovered ? 0.65 : 0.35;
    currentOpacity.current += (targetOpacity - currentOpacity.current) * 6 * delta;

    if (groupRef.current) {
      groupRef.current.rotation.z += delta * currentSpeed.current;

      // Ambient magnetic sway: slow swaying wave (different phases for each ring)
      const swaySpeed = 0.4 + pseudoRandom(seed) * 0.3;
      const swayX = Math.sin(timeRef.current * swaySpeed + seed) * 0.035;
      const swayY = Math.cos(timeRef.current * swaySpeed * 0.8 + seed) * 0.035;

      // Mouse interactive tilt coordinates
      const mouseTiltX = isHovered ? mouseState.y * 0.16 : 0;
      const mouseTiltY = isHovered ? mouseState.x * 0.16 : 0;

      // Interpolate rotation.x, y smoothly
      const targetRotX = tilt[0] + swayX + mouseTiltX;
      const targetRotY = tilt[1] + swayY + mouseTiltY;

      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 4 * delta;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 4 * delta;
    }

    if (torusMat.current) {
      torusMat.current.emissiveIntensity = currentEmissive.current;
      torusMat.current.opacity = currentOpacity.current;
    }
  });

  const segmentAngle = (Math.PI * 2) / segments;
  const arcAngle = segmentAngle * (1 - gapRatio);

  const geometries = useMemo(() => {
    return Array.from({ length: segments }).map((_, i) => {
      const startAngle = i * segmentAngle;
      const curve = new THREE.EllipseCurve(0, 0, radius, radius, startAngle, startAngle + arcAngle, false, 0);
      const points = curve.getPoints(24);
      return new THREE.BufferGeometry().setFromPoints(
        points.map((p) => new THREE.Vector3(p.x, p.y, 0))
      );
    });
  }, [radius, segments, gapRatio, segmentAngle, arcAngle]);

  useEffect(() => {
    return () => {
      geometries.forEach((geo) => geo.dispose());
    };
  }, [geometries]);

  return (
    <group ref={groupRef} rotation={tilt}>
      {geometries.map((geometry, i) => (
        <line key={i}>
          <primitive object={geometry} attach="geometry" />
          <lineBasicMaterial
            attach="material"
            color={color}
            transparent
            opacity={0.6}
            linewidth={1}
          />
        </line>
      ))}
      {/* Solid torus for emissive glow — reactive */}
      <mesh>
        <torusGeometry args={[radius, thickness, 12, 64]} />
        <meshStandardMaterial
          ref={torusMat}
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.3}
          metalness={0.9}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

/* ─── Energy Pulse System — idle + click-triggered ─── */
const MAX_CLICK_PULSES = 5;

function EnergyPulse() {
  const idleRef1 = useRef<THREE.Mesh>(null);
  const idleRef2 = useRef<THREE.Mesh>(null);
  const clickMeshes = useRef<THREE.Mesh[]>([]);
  const timeRef = useRef(0);
  const processedClicks = useRef(0);

  useFrame((_state, delta) => {
    timeRef.current += delta;

    // Easing out cubic curve for organic, cinematic pulse dissipation
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    // ── Idle ambient pulses (always running) ──
    if (idleRef1.current) {
      const t1 = (timeRef.current * 0.12) % 1; // Slightly slower, more breathing-like
      const easedT = easeOutCubic(t1);
      const scale = 0.28 + easedT * 1.1;
      idleRef1.current.scale.setScalar(scale);
      (idleRef1.current.material as THREE.MeshStandardMaterial).opacity = (1 - easedT) * 0.05;
    }
    if (idleRef2.current) {
      const t2 = ((timeRef.current * 0.12 + 0.5) % 1);
      const easedT = easeOutCubic(t2);
      const scale = 0.28 + easedT * 1.1;
      idleRef2.current.scale.setScalar(scale);
      (idleRef2.current.material as THREE.MeshStandardMaterial).opacity = (1 - easedT) * 0.04;
    }

    // ── Click-triggered pulses ──
    const pulses = interactionState.clickPulses;
    const now = performance.now() / 1000;

    // Process new clicks by assigning to mesh slots
    while (processedClicks.current < pulses.length) {
      processedClicks.current++;
    }

    // Animate active click pulse meshes
    clickMeshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const clickTime = pulses[pulses.length - MAX_CLICK_PULSES + i];
      if (!clickTime) {
        mesh.scale.setScalar(0);
        return;
      }
      const elapsed = now - clickTime;
      const duration = 1.2;
      if (elapsed > duration) {
        mesh.scale.setScalar(0);
        return;
      }
      const t = elapsed / duration;
      const easedT = easeOutCubic(t);
      const scale = 0.24 + easedT * 1.2;
      mesh.scale.setScalar(scale);
      (mesh.material as THREE.MeshStandardMaterial).opacity = (1 - easedT) * 0.15;
    });

    // Clean old pulses
    if (pulses.length > MAX_CLICK_PULSES * 2) {
      interactionState.clickPulses = pulses.slice(-MAX_CLICK_PULSES);
      processedClicks.current = interactionState.clickPulses.length;
    }
  });

  return (
    <group>
      {/* Idle ambient pulses */}
      <mesh ref={idleRef1}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#2BAA7A"
          emissive="#2BAA7A"
          emissiveIntensity={0.5}
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={idleRef2}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#D6B36A"
          emissive="#D6B36A"
          emissiveIntensity={0.3}
          transparent
          opacity={0.03}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Click-triggered pulse meshes (pool of 5) */}
      {Array.from({ length: MAX_CLICK_PULSES }).map((_, i) => (
        <mesh
          key={`click-pulse-${i}`}
          ref={(el) => { if (el) clickMeshes.current[i] = el; }}
          scale={0}
        >
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color="#2BAA7A"
            emissive="#2BAA7A"
            emissiveIntensity={1.6}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Scanning Beams — prominent rotating light sweeps ─── */
function ScanningBeams() {
  const group = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const light1Ref = useRef<THREE.SpotLight>(null);
  const light2Ref = useRef<THREE.SpotLight>(null);
  const mat1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const mat2Ref = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_state, delta) => {
    timeRef.current += delta;
    if (group.current) {
      // Slow pendulum sweep back and forth
      group.current.rotation.y = Math.sin(timeRef.current * 0.15) * 0.8;
      // Subtle X-axis pitch oscillation for organic 3D scanning motion
      group.current.rotation.x = Math.cos(timeRef.current * 0.2) * 0.15;
    }

    if (light1Ref.current) {
      light1Ref.current.intensity = 4.0 + Math.sin(timeRef.current * 1.8) * 1.2;
    }
    if (light2Ref.current) {
      light2Ref.current.intensity = 3.0 + Math.cos(timeRef.current * 1.4) * 0.8;
    }

    if (mat1Ref.current) {
      mat1Ref.current.opacity = 0.12 + Math.sin(timeRef.current * 1.8) * 0.06;
      mat1Ref.current.emissiveIntensity = 2.0 + Math.sin(timeRef.current * 1.8) * 0.5;
    }
    if (mat2Ref.current) {
      mat2Ref.current.opacity = 0.08 + Math.cos(timeRef.current * 1.4) * 0.04;
      mat2Ref.current.emissiveIntensity = 1.5 + Math.cos(timeRef.current * 1.4) * 0.4;
    }
  });

  return (
    <group ref={group}>
      {/* Primary scanning beam */}
      <spotLight
        ref={light1Ref}
        position={[0, 0, 0]}
        target-position={[3, 1, 0]}
        angle={0.06}
        penumbra={0.9}
        intensity={4}
        color="#2BAA7A"
        distance={8}
      />
      {/* Secondary scanning beam — opposite direction */}
      <spotLight
        ref={light2Ref}
        position={[0, 0, 0]}
        target-position={[-3, -0.5, 1]}
        angle={0.04}
        penumbra={0.95}
        intensity={3}
        color="#D6B36A"
        distance={6}
      />
      {/* Visible beam geometry */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[1.5, 0.5, 0]}>
        <cylinderGeometry args={[0, 0.008, 3, 4]} />
        <meshStandardMaterial
          ref={mat1Ref}
          color="#2BAA7A"
          emissive="#2BAA7A"
          emissiveIntensity={2}
          transparent
          opacity={0.15}
        />
      </mesh>
      <mesh rotation={[0, Math.PI, Math.PI / 2.5]} position={[-1.2, -0.3, 0.5]}>
        <cylinderGeometry args={[0, 0.006, 2.5, 4]} />
        <meshStandardMaterial
          ref={mat2Ref}
          color="#D6B36A"
          emissive="#D6B36A"
          emissiveIntensity={1.5}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

/* ─── Inner Core — enhanced with transmission and glow ─── */
function InnerCore() {
  const ref = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const innerGlowRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    timeRef.current += delta;
    if (ref.current) {
      ref.current.rotation.y += 0.003;
      ref.current.rotation.x += 0.001;
    }
    if (glowRef.current) {
      const pulse = 0.85 + Math.sin(timeRef.current * 0.8) * 0.15;
      glowRef.current.scale.setScalar(pulse);
    }
    if (innerGlowRef.current) {
      const innerPulse = 0.9 + Math.sin(timeRef.current * 1.2 + 1) * 0.1;
      innerGlowRef.current.scale.setScalar(innerPulse);
      (innerGlowRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.8 + Math.sin(timeRef.current * 0.6) * 0.4;
    }
  });

  return (
    <group>
      {/* Primary core — dark metallic processor */}
      <mesh ref={ref} scale={0.5}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#081A17"
          roughness={0.05}
          metalness={1}
          reflectivity={1}
          envMapIntensity={3}
        />
      </mesh>

      {/* Wireframe pulse shell */}
      <mesh ref={glowRef} scale={0.55}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#0F3D34"
          emissive="#2BAA7A"
          emissiveIntensity={0.6}
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>

      {/* Inner glowing core — bright emissive sphere */}
      <mesh ref={innerGlowRef} scale={0.25}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#2BAA7A"
          emissive="#2BAA7A"
          emissiveIntensity={1}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Core point light */}
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#2BAA7A" distance={4} />
    </group>
  );
}

/* ─── Segmented Outer Shell — floating panels with gaps ─── */
function SegmentedShell() {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const panels = useMemo(() => {
    const result: { position: [number, number, number]; rotation: [number, number, number]; scale: [number, number, number] }[] = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i + 1) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      result.push({
        position: [
          Math.sin(phi) * Math.cos(theta) * 0.95,
          Math.sin(phi) * Math.sin(theta) * 0.95,
          Math.cos(phi) * 0.95,
        ],
        rotation: [phi, theta, 0],
        scale: [0.28 + pseudoRandom(i * 3.14) * 0.12, 0.28 + pseudoRandom(i * 2.71) * 0.12, 0.01],
      });
    }
    return result;
  }, []);

  useFrame((_state, delta) => {
    timeRef.current += delta;
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.06;
      groupRef.current.rotation.x += delta * 0.03;

      const children = groupRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh;
        if (mesh && panels[i]) {
          const basePos = panels[i].position;
          const breathingAmp = 0.06;
          const breathingSpeed = 1.0;
          const phaseOffset = i * 0.3;
          const factor = 1.0 + Math.sin(timeRef.current * breathingSpeed + phaseOffset) * breathingAmp;
          
          mesh.position.set(
            basePos[0] * factor,
            basePos[1] * factor,
            basePos[2] * factor
          );
        }
      }
    }
  });

  return (
    <group ref={groupRef}>
      {panels.map((panel, i) => (
        <mesh key={i} position={panel.position} rotation={panel.rotation} scale={panel.scale}>
          <planeGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#0F3D34"
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.08 + pseudoRandom(i + 7) * 0.06}
            envMapIntensity={1.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ─── The Full Intelligence Core Assembly — drag-to-rotate ─── */
function IntelligenceCore() {
  const groupRef = useRef<THREE.Group>(null);
  const autoRotY = useRef(0);
  const dragRotation = useRef({ x: 0, y: 0 });
  const velocityDecay = useRef({ x: 0, y: 0 });

  const dataNodes = useMemo(() => {
    const nodes: [number, number, number][] = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const r = 1.3 + pseudoRandom(i * 1.618) * 0.4;
      const y = (pseudoRandom(i * 2.718) - 0.5) * 0.8;
      nodes.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
    }
    return nodes;
  }, []);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const isDragging = interactionState.dragging;

    if (isDragging) {
      // Apply drag delta to rotation
      dragRotation.current.y += interactionState.dragDelta.x * 0.008;
      dragRotation.current.x += interactionState.dragDelta.y * 0.008;
      // Track velocity for momentum
      velocityDecay.current.x = interactionState.dragDelta.y * 0.008;
      velocityDecay.current.y = interactionState.dragDelta.x * 0.008;
      // Consume delta
      interactionState.dragDelta.x = 0;
      interactionState.dragDelta.y = 0;
    } else {
      // Apply momentum with friction
      dragRotation.current.x += velocityDecay.current.x;
      dragRotation.current.y += velocityDecay.current.y;
      velocityDecay.current.x *= 0.95;
      velocityDecay.current.y *= 0.95;
      // Kill tiny velocities
      if (Math.abs(velocityDecay.current.x) < 0.0001) velocityDecay.current.x = 0;
      if (Math.abs(velocityDecay.current.y) < 0.0001) velocityDecay.current.y = 0;

      // Idle auto-rotation (only when no momentum)
      const momentumMag = Math.abs(velocityDecay.current.x) + Math.abs(velocityDecay.current.y);
      if (momentumMag < 0.001) {
        autoRotY.current += delta * 0.04;
      }
    }

    // Add slow, gentle X and Z axis floating magnetic sway to the core
    const time = _state.clock.getElapsedTime();
    const swayX = Math.sin(time * 0.3) * 0.05;
    const swayZ = Math.cos(time * 0.25) * 0.04;

    groupRef.current.rotation.x = dragRotation.current.x + swayX;
    groupRef.current.rotation.y = dragRotation.current.y + autoRotY.current;
    groupRef.current.rotation.z = swayZ;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.7}>
      <group ref={groupRef}>
        <InnerCore />
        <SegmentedShell />
        <EnergyPulse />
        <ScanningBeams />

        {/* Segmented orbital rings — architectural */}
        <SegmentedRing radius={1.2} rotationSpeed={0.12} tilt={[0.3, 0, 0]} color="#D6B36A" emissiveIntensity={0.4} thickness={0.012} segments={10} gapRatio={0.12} />
        <SegmentedRing radius={1.45} rotationSpeed={-0.08} tilt={[0.8, 0.5, 0.2]} color="#2BAA7A" emissiveIntensity={0.5} thickness={0.01} segments={8} gapRatio={0.18} />
        <SegmentedRing radius={1.7} rotationSpeed={0.06} tilt={[-0.4, 0.2, 0.6]} color="#D6B36A" emissiveIntensity={0.2} thickness={0.008} segments={12} gapRatio={0.1} />
        <SegmentedRing radius={1.9} rotationSpeed={-0.04} tilt={[0.1, -0.3, 0.8]} color="#5B3C88" emissiveIntensity={0.15} thickness={0.006} segments={16} gapRatio={0.2} />

        {dataNodes.map((pos, i) => (
          <DataNode key={i} position={pos} scale={0.04 + pseudoRandom(i + 3) * 0.03} />
        ))}
      </group>
    </Float>
  );
}

/* ─── Camera Parallax — mouse-reactive camera movement ─── */
function CameraRig() {
  const target = useRef(new THREE.Vector3(0, 0, 6.8));
  const current = useRef(new THREE.Vector3(0, 0, 6.8));

  useFrame((state, delta) => {
    // Subtle camera offset based on mouse position combined with a slow clock-based drift
    const time = state.clock.getElapsedTime();
    const driftX = Math.sin(time * 0.18) * 0.15;
    const driftY = Math.cos(time * 0.13) * 0.1;

    target.current.x = mouseState.x * 0.3 + driftX;
    target.current.y = mouseState.y * 0.2 + driftY;
    target.current.z = 6.8;

    // Smooth spring interpolation (frame rate independent lerping)
    const lerpFactor = 1 - Math.exp(-2.5 * delta);
    current.current.x += (target.current.x - current.current.x) * lerpFactor;
    current.current.y += (target.current.y - current.current.y) * lerpFactor;

    state.camera.position.x = current.current.x;
    state.camera.position.y = current.current.y;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── Scene ─── */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} color="#F5F1E8" />
      <directionalLight position={[5, 8, 5]} intensity={1.0} color="#2BAA7A" />
      <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#5B3C88" />
      <spotLight position={[0, 6, 0]} angle={0.4} penumbra={1} intensity={2} color="#D6B36A" />

      <CameraRig />
      <IntelligenceCore />

      <Environment resolution={128}>
        <group rotation={[-Math.PI / 4, -0.3, 0]}>
          <Lightformer intensity={3} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[10, 2, 1]} />
          <Lightformer intensity={1.5} rotation-y={Math.PI / 2} position={[5, -1, -1]} scale={[10, 2, 1]} />
        </group>
      </Environment>
    </>
  );
}

/* ─── Default Export for dynamic() import ─── */
export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "200px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Track mouse movement
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to 1
      mouseState.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const lastPointer = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragMoved = useRef(false);

  const handlePointerEnter = () => { interactionState.hovered = true; };
  const handlePointerLeave = () => {
    interactionState.hovered = false;
    if (isDragging.current) {
      isDragging.current = false;
      interactionState.dragging = false;
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragMoved.current = false;
    interactionState.dragging = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragMoved.current = true;
    interactionState.dragDelta.x += dx;
    interactionState.dragDelta.y += dy;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    interactionState.dragging = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    // Only fire click pulse if we didn't drag
    if (!dragMoved.current) {
      interactionState.clickPulses.push(performance.now() / 1000);
    }
  };

  return (
    <div ref={containerRef} className="w-full h-full absolute inset-0">
      {isVisible && (
        <Canvas
          camera={{ position: [0, 0, 6.8], fov: 48 }}
          dpr={[1, 1.25]}
          style={{ background: "transparent", cursor: interactionState.dragging ? "grabbing" : "grab" }}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
