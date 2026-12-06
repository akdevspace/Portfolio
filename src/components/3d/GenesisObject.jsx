"use client";

import { useRef, useMemo, useEffect } from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";

import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
} from "@react-three/drei";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// Smooth transition helper
function smoothStep(edge0, edge1, value) {
  const x = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);

  return x * x * (3 - 2 * x);
}
// Deterministically sample points across a geometry's surface.
function sampleGeometrySurface(
  geometry,
  count,
  rotation = [0, 0, 0],
  seed = 1,
) {
  const position = geometry.attributes.position;
  const index = geometry.index;

  const triangles = [];
  const cumulativeAreas = [];

  let totalArea = 0;

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();

  const triangleCount = index ? index.count / 3 : position.count / 3;

  for (let i = 0; i < triangleCount; i++) {
    const ia = index ? index.getX(i * 3) : i * 3;
    const ib = index ? index.getX(i * 3 + 1) : i * 3 + 1;
    const ic = index ? index.getX(i * 3 + 2) : i * 3 + 2;

    a.fromBufferAttribute(position, ia);
    b.fromBufferAttribute(position, ib);
    c.fromBufferAttribute(position, ic);

    const area = new THREE.Triangle(a, b, c).getArea();

    if (area > 0) {
      totalArea += area;

      triangles.push([ia, ib, ic]);
      cumulativeAreas.push(totalArea);
    }
  }

  const euler = new THREE.Euler(...rotation);
  const matrix = new THREE.Matrix4().makeRotationFromEuler(euler);

  let randomSeed = seed;

  const random = () => {
    randomSeed = (randomSeed * 16807) % 2147483647;
    return (randomSeed - 1) / 2147483646;
  };

  const result = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const targetArea = random() * totalArea;

    let low = 0;
    let high = cumulativeAreas.length - 1;

    while (low < high) {
      const mid = Math.floor((low + high) / 2);

      if (cumulativeAreas[mid] < targetArea) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }

    const [ia, ib, ic] = triangles[low];

    a.fromBufferAttribute(position, ia);
    b.fromBufferAttribute(position, ib);
    c.fromBufferAttribute(position, ic);

    const r1 = Math.sqrt(random());
    const r2 = random();

    const point = new THREE.Vector3()
      .addScaledVector(a, 1 - r1)
      .addScaledVector(b, r1 * (1 - r2))
      .addScaledVector(c, r1 * r2);

    point.applyMatrix4(matrix);

    result[i * 3] = point.x;
    result[i * 3 + 1] = point.y;
    result[i * 3 + 2] = point.z;
  }

  return result;
}
function Sculpture({ progress }) {
  // OBJECT REFERENCES
  const group = useRef(null);
  const flash = useRef(null);
  const ring1 = useRef(null);
  const ring2 = useRef(null);
  const ring3 = useRef(null);

  const core = useRef(null);
  const wireframe = useRef(null);

  const particles = useRef(null);
  const particleMaterial = useRef(null);

  // POINTER
  const pointer = useRef({ x: 0, y: 0 });

  const { gl } = useThree();

  // INITIAL PARTICLE POSITIONS
  const particlePositions = useMemo(() => {
    const positions = [];

    const random = (seed) => {
      const value = Math.sin(seed * 127.1) * 43758.5453;
      return value - Math.floor(value);
    };

    for (let i = 0; i < 450; i++) {
      positions.push(
        (random(i * 3 + 1) - 0.5) * 9,
        (random(i * 3 + 2) - 0.5) * 7,
        (random(i * 3 + 3) - 0.5) * 5,
      );
    }

    return new Float32Array(positions);
  }, []);

  // PARTICLE DESTINATIONS — REAL GEOMETRY
  const particleTargets = useMemo(() => {
    const count = 450;

    const chaos = new Float32Array(count * 3);
    const orbital = new Float32Array(count * 3);
    const final = new Float32Array(count * 3);

    const random = (seed) => {
      const value = Math.sin(seed * 127.1) * 43758.5453;
      return value - Math.floor(value);
    };

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      // CHAOTIC DISTRIBUTION

      chaos[i * 3] = (random(i * 3 + 1) - 0.5) * 9;
      chaos[i * 3 + 1] = (random(i * 3 + 2) - 0.5) * 7;
      chaos[i * 3 + 2] = (random(i * 3 + 3) - 0.5) * 5;

      // ORBITAL DISTRIBUTION

      const y = 1 - (2 * (i + 0.5)) / count;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      orbital[i * 3] = Math.cos(theta) * radius * 2.7;
      orbital[i * 3 + 1] = y * 2.7;
      orbital[i * 3 + 2] = Math.sin(theta) * radius * 2.7;
    }

    // ACTUAL SCULPTURE GEOMETRIES

    const outerGeometry = new THREE.TorusGeometry(2.1, 0.055, 24, 180);
    const middleGeometry = new THREE.TorusGeometry(1.65, 0.04, 24, 180);
    const innerGeometry = new THREE.TorusGeometry(1.25, 0.035, 24, 180);

    const coreGeometry = new THREE.IcosahedronGeometry(0.78, 2);

    // Match the rotations of the actual sculpture meshes.

    const outerPoints = sampleGeometrySurface(
      outerGeometry,
      160,
      [0.8, 0.2, 0.3],
      101,
    );

    const middlePoints = sampleGeometrySurface(
      middleGeometry,
      130,
      [1.2, 0.8, 0.5],
      202,
    );

    const innerPoints = sampleGeometrySurface(
      innerGeometry,
      110,
      [0.2, 1.1, 1.4],
      303,
    );

    const corePoints = sampleGeometrySurface(coreGeometry, 50, [0, 0, 0], 404);

    // COMBINE ALL SURFACES

    const surfaces = [outerPoints, middlePoints, innerPoints, corePoints];

    let offset = 0;

    for (const surface of surfaces) {
      final.set(surface, offset);
      offset += surface.length;
    }

    // CLEAN UP TEMPORARY GEOMETRIES

    outerGeometry.dispose();
    middleGeometry.dispose();
    innerGeometry.dispose();
    coreGeometry.dispose();

    return { chaos, orbital, final };
  }, []);

  // POINTER TRACKING
  useEffect(() => {
    const canvas = gl.domElement;

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        pointer.current.x = 0;
        pointer.current.y = 0;
        return;
      }

      pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;

      pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [gl]);

  // ANIMATION ENGINE
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    const p = progress.current;

    // EVOLUTION STAGES

    const particleGather = smoothStep(0.15, 0.3, p);

    const particleStabilize = smoothStep(0.8, 0.95, p);

    const wireReveal = smoothStep(0.3, 0.45, p);

    const ringReveal = smoothStep(0.45, 0.65, p);

    const coreReveal = smoothStep(0.65, 0.8, p);

    // MAIN SCULPTURE ROTATION

    const targetRotationY = time * 0.035 + pointer.current.x * 0.18;

    const targetRotationX =
      Math.sin(time * 0.25) * 0.025 + pointer.current.y * 0.1;

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        targetRotationY,
        4,
        delta,
      );

      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        targetRotationX,
        4,
        delta,
      );
    }

    // CAMERA PARALLAX

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      pointer.current.x * 0.15,
      3,
      delta,
    );

    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      pointer.current.y * 0.1,
      3,
      delta,
    );

    state.camera.lookAt(0, 0, 0);

    // INDEPENDENT RING ANIMATION

    const ringMotion = 1 - particleStabilize;

    if (ring1.current) {
      ring1.current.rotation.y = 0.2 + Math.sin(time * 0.3) * 0.08 * ringMotion;

      ring1.current.rotation.x = 0.8 + Math.sin(time * 0.2) * 0.04 * ringMotion;

      ring1.current.rotation.z = 0.3;

      ring1.current.scale.setScalar(ringReveal);
    }

    if (ring2.current) {
      ring2.current.rotation.x =
        1.2 + Math.sin(time * 0.25) * 0.06 * ringMotion;

      ring2.current.rotation.y = 0.8;

      ring2.current.rotation.z =
        0.5 + Math.sin(time * 0.35) * 0.04 * ringMotion;

      ring2.current.scale.setScalar(ringReveal);
    }

    if (ring3.current) {
      ring3.current.rotation.x = 0.2;

      ring3.current.rotation.y = 1.1 + Math.sin(time * 0.3) * 0.05 * ringMotion;

      ring3.current.rotation.z = 1.4 + Math.sin(time * 0.2) * 0.04 * ringMotion;

      ring3.current.scale.setScalar(ringReveal);
    }

    // CRYSTALLINE CORE

    if (core.current) {
      const breathing = 1 + Math.sin(time * 0.8) * 0.015;

      core.current.scale.setScalar(coreReveal * breathing);
    }

    // WIREFRAME REVEAL

    if (wireframe.current) {
      wireframe.current.scale.setScalar(wireReveal);
    }

    // PARTICLE FORMATION

    if (particles.current) {
      const geometry = particles.current.geometry;

      const attribute = geometry.attributes.position;

      const currentPositions = attribute.array;

      const { chaos, orbital, final } = particleTargets;

      for (let i = 0; i < currentPositions.length; i++) {
        const orbitalPosition = THREE.MathUtils.lerp(
          chaos[i],
          orbital[i],
          particleGather,
        );

        const finalPosition = THREE.MathUtils.lerp(
          orbitalPosition,
          final[i],
          particleStabilize,
        );

        currentPositions[i] = finalPosition;
      }

      attribute.needsUpdate = true;
    }

    // PARTICLE OPACITY

    if (particleMaterial.current) {
      const fade = smoothStep(0.35, 0.75, p);

      particleMaterial.current.opacity = THREE.MathUtils.lerp(0.75, 0.18, fade);
    }

    // COMPLETION FLASH

    if (flash.current) {
      const flashProgress =
        smoothStep(0.76, 0.8, p) * (1 - smoothStep(0.82, 0.88, p));

      flash.current.scale.setScalar(1 + flashProgress * 18);

      flash.current.material.opacity = flashProgress * 0.85;
    }
  });

  return (
    <>
      {/* MAIN SCULPTURE */}

      <group ref={group}>
        {/* OUTER CHROME RING */}

        <mesh ref={ring1} rotation={[0.8, 0.2, 0.3]}>
          <torusGeometry args={[2.1, 0.055, 24, 180]} />

          <meshStandardMaterial
            color="#d9d9d9"
            metalness={1}
            roughness={0.13}
          />
        </mesh>

        {/* MIDDLE CHROME RING */}

        <mesh ref={ring2} rotation={[1.2, 0.8, 0.5]}>
          <torusGeometry args={[1.65, 0.04, 24, 180]} />

          <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.2} />
        </mesh>

        {/* INNER CHROME RING */}

        <mesh ref={ring3} rotation={[0.2, 1.1, 1.4]}>
          <torusGeometry args={[1.25, 0.035, 24, 180]} />

          <meshStandardMaterial
            color="#aeb4bc"
            metalness={1}
            roughness={0.16}
          />
        </mesh>

        {/* CRYSTALLINE CORE */}

        <mesh ref={core}>
          <icosahedronGeometry args={[0.78, 2]} />

          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0}
            roughness={0.025}
            transmission={1}
            thickness={1.8}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* INNER WIREFRAME */}

        <mesh ref={wireframe} scale={0}>
          <icosahedronGeometry args={[0.78, 1]} />

          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
        {/* PARTICLE FIELD */}

        <points ref={particles}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>

          <pointsMaterial
            ref={particleMaterial}
            color="#ffffff"
            size={0.025}
            transparent
            opacity={0.75}
            sizeAttenuation
          />
        </points>
      </group>
      <mesh ref={flash}>
        <sphereGeometry args={[0.12, 16, 16]} />

        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </mesh>
    </>
  );
}

// MUSEUM LIGHTING

function StudioLighting() {
  return (
    <>
      {/* DARK AMBIENT ENVIRONMENT */}
      <ambientLight intensity={0.18} />

      {/* PRIMARY ARTIFACT LIGHT */}
      <spotLight
        position={[0, 6, 3]}
        angle={0.48}
        penumbra={0.85}
        intensity={65}
        distance={18}
        decay={2}
      />

      {/* CHROME EDGE LIGHTS */}

      <directionalLight position={[-5, 3, 4]} intensity={1.5} />

      <directionalLight position={[5, 1, -4]} intensity={2} />

      {/* REFLECTION ENVIRONMENT */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={5}
          position={[0, 5, -2]}
          scale={[9, 3, 1]}
        />

        <Lightformer
          form="rect"
          intensity={4}
          position={[-5, 1, 2]}
          scale={[2, 7, 1]}
        />

        <Lightformer
          form="rect"
          intensity={4}
          position={[5, 2, 3]}
          scale={[2, 6, 1]}
        />

        <Lightformer
          form="rect"
          intensity={2}
          position={[0, -2, 3]}
          scale={[7, 1, 1]}
        />
      </Environment>

      {/* ATMOSPHERIC DEPTH */}
      <fog attach="fog" args={["#080808", 10, 23]} />
    </>
  );
}

// REFLECTIVE MUSEUM FLOOR

function MuseumFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.55, 0]}>
      <planeGeometry args={[100, 100]} />

      <MeshReflectorMaterial
        mirror={0.3}
        resolution={256}
        blur={[250, 100]}
        mixBlur={1}
        mixStrength={0.65}
        roughness={0.28}
        depthScale={0.15}
        minDepthThreshold={0.8}
        maxDepthThreshold={1}
        color="#171717"
        metalness={0.75}
      />
    </mesh>
  );
}

// MAIN COMPONENT

export default function GenesisObject() {
  const scrollRoot = useRef(null);

  const progress = useRef(0);

  // SCROLLTRIGGER CONTROLLER

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: scrollRoot.current,

      start: "top top",

      end: "bottom bottom",

      scrub: true,

      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      trigger.kill();
      cancelAnimationFrame(refreshId);
    };
  }, []);

  return (
    <section ref={scrollRoot} className="genesis-evolution">
      <div className="genesis-sticky">
        <Canvas
          camera={{
            position: [0, 0, 7],
            fov: 40,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
          }}
        >
          <StudioLighting />

          <MuseumFloor />

          <Sculpture progress={progress} />
        </Canvas>

        <div className="evolution-label">
          <span>ARTIFACT 001</span>
          <span>FORMATION IN PROGRESS</span>
        </div>
      </div>
    </section>
  );
}
