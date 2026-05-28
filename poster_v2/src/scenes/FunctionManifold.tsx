import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * FunctionManifold — visual metaphor for the SLR's central claim.
 *
 * Curved surface (z = f(x,y)) = the space of *true* expected-return functions g*.
 * Flat plane (z = a + bx + cy) = mechanistic/linear models (CAPM, factor, B-S).
 * Glowing point on the manifold = g* (the truth).
 * Marker on the plane = best linear approximation (high bias).
 * Trail of small spheres above the plane = ML reaches off-plane points (lower bias, opaque).
 */

const SIZE = 4;
const RES = 60;

function ManifoldSurface() {
  // Parametric surface: z = sin(x) * cos(y) * 0.6 + 0.15 * sin(2*x + y)
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, RES, RES);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 1.2) * Math.cos(y * 1.2) * 0.55
              + 0.18 * Math.sin(2 * x + y);
      pos.setZ(i, z);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geom} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        color="#5cabff"
        emissive="#1a3d6b"
        emissiveIntensity={0.25}
        metalness={0.15}
        roughness={0.55}
        wireframe={false}
        side={THREE.DoubleSide}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function ManifoldWire() {
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, RES, RES);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 1.2) * Math.cos(y * 1.2) * 0.55
              + 0.18 * Math.sin(2 * x + y);
      pos.setZ(i, z + 0.005);
    }
    return new THREE.WireframeGeometry(g);
  }, []);
  return (
    <lineSegments rotation={[-Math.PI / 2, 0, 0]}>
      <primitive object={geom} attach="geometry" />
      <lineBasicMaterial color="#88c5ff" transparent opacity={0.18} />
    </lineSegments>
  );
}

function LinearPlane() {
  // Plane: z = 0.2 - 0.05x + 0.08y  → best-fit linear approx to the manifold
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, 1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = 0.2 - 0.05 * x + 0.08 * y;
      pos.setZ(i, z);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geom} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        color="#4dd384"
        emissive="#0d4d2e"
        emissiveIntensity={0.3}
        metalness={0.1}
        roughness={0.6}
        side={THREE.DoubleSide}
        transparent
        opacity={0.32}
      />
    </mesh>
  );
}

function fOf(x: number, y: number) {
  return Math.sin(x * 1.2) * Math.cos(y * 1.2) * 0.55 + 0.18 * Math.sin(2 * x + y);
}
function gLinear(x: number, y: number) {
  return 0.2 - 0.05 * x + 0.08 * y;
}

function MLScatter() {
  // Sparse points hugging the manifold (ML lives off the linear plane)
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 14; i++) {
      const x = (Math.random() - 0.5) * (SIZE - 0.6);
      const y = (Math.random() - 0.5) * (SIZE - 0.6);
      const z = fOf(x, y) + (Math.random() - 0.5) * 0.04;
      pts.push([x, z + 0.02, -y]); // world y is up
    }
    return pts;
  }, []);

  return (
    <group>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color="#5cabff"
            emissive="#5cabff"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function TruthAndApprox() {
  // The "true g*" marker
  const gStar: [number, number, number] = [1.0, fOf(1.0, -0.5) + 0.05, 0.5];
  // The best linear approximation (same x,y, on the plane)
  const linApprox: [number, number, number] = [1.0, gLinear(1.0, -0.5) + 0.05, 0.5];

  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      const s = 1 + 0.15 * Math.sin(clock.elapsedTime * 2.5);
      ref.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      {/* g* truth marker (glowing orange) */}
      <mesh ref={ref} position={gStar}>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial color="#ff8466" emissive="#ff8466" emissiveIntensity={1.8} />
      </mesh>

      {/* Linear approx marker (green) */}
      <mesh position={linApprox}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#4dd384" emissive="#4dd384" emissiveIntensity={0.8} />
      </mesh>

      {/* Connector line — the bias gap */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(g) => {
            const pts = new Float32Array([
              gStar[0], gStar[1], gStar[2],
              linApprox[0], linApprox[1], linApprox[2],
            ]);
            g.setAttribute('position', new THREE.BufferAttribute(pts, 3));
          }}
        />
        <lineBasicMaterial color="#ff8466" linewidth={2} />
      </line>

      {/* Labels */}
      <Text position={[gStar[0] + 0.25, gStar[1] + 0.25, gStar[2]]} fontSize={0.18} color="#ff8466" anchorX="left">
        g* (truth)
      </Text>
      <Text position={[linApprox[0] + 0.25, linApprox[1] - 0.2, linApprox[2]]} fontSize={0.14} color="#4dd384" anchorX="left">
        linear approx
      </Text>
    </group>
  );
}

function AxisLabels() {
  return (
    <group>
      <Text position={[SIZE / 2 + 0.3, 0, 0]} fontSize={0.16} color="#8b9aab">x = z₁</Text>
      <Text position={[0, 0, -SIZE / 2 - 0.3]} fontSize={0.16} color="#8b9aab">y = z₂</Text>
      <Text position={[0, 1.0, SIZE / 2 + 0.3]} fontSize={0.16} color="#8b9aab">g(z)</Text>
    </group>
  );
}

export default function FunctionManifold() {
  return (
    <Canvas
      camera={{ position: [4.2, 3.2, 4.2], fov: 38 }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 5]} intensity={0.9} />
      <directionalLight position={[-4, 4, -4]} intensity={0.3} color="#5cabff" />

      <ManifoldSurface />
      <ManifoldWire />
      <LinearPlane />
      <MLScatter />
      <TruthAndApprox />
      <AxisLabels />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.6}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
}
