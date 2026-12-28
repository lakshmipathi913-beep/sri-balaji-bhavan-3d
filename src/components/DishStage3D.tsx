import React, { Component, ErrorInfo, ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { AddonItem, DishItem } from '../types';

interface DishStage3DProps {
  dish: DishItem;
  portionScale: number;
  selectedAddons: AddonItem[];
  compact?: boolean;
  showHint?: boolean;
  autoRotate?: boolean;
  plateStyle?: 'leaf' | 'brass';
}

/* Error boundary so non-WebGL browsers gracefully render the dish photograph */
class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback already displayed
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* Soft rising steam wisps above hot tiffins */
const SteamWisps: React.FC<{ count?: number; yBase?: number; radius?: number }> = ({
  count = 7,
  yBase = 0.55,
  radius = 0.35,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        angle: (i / count) * Math.PI * 2,
        speed: 0.28 + (i % 3) * 0.12,
        offset: i * 0.42,
        r: (0.08 + (i % 2) * 0.05) * radius + 0.05,
        size: 0.11 + (i % 3) * 0.04,
      })),
    [count, radius]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, idx) => {
      const p = particles[idx];
      const cycle = ((t * p.speed + p.offset) % 1.4) / 1.4;
      child.position.y = yBase + cycle * 1.15;
      child.position.x = Math.cos(p.angle + t * 0.4) * p.r * (1 + cycle * 0.6);
      child.position.z = Math.sin(p.angle + t * 0.4) * p.r * (1 + cycle * 0.6);
      const s = p.size * (0.6 + cycle * 1.1);
      child.scale.set(s, s * 1.35, s);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.24;
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#fff9f0" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

/* Procedural ribbed banana leaf platter */
const BananaLeafPlatter: React.FC = () => {
  return (
    <group position={[0, -0.02, 0]}>
      {/* Dark wooden base board */}
      <mesh receiveShadow position={[0, -0.08, 0]}>
        <cylinderGeometry args={[1.95, 2.02, 0.12, 48]} />
        <meshStandardMaterial color="#3c2a1e" roughness={0.78} metalness={0.05} />
      </mesh>
      {/* Brass rim accent ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <torusGeometry args={[1.96, 0.025, 12, 64]} />
        <meshStandardMaterial color="#c9972c" roughness={0.3} metalness={0.85} />
      </mesh>
      {/* Oval banana leaf */}
      <mesh receiveShadow position={[0, 0.01, 0]} scale={[1.18, 0.08, 0.88]}>
        <sphereGeometry args={[1.45, 42, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#2f7d3a" roughness={0.42} metalness={0.04} />
      </mesh>
      {/* Central leaf spine */}
      <mesh position={[0, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.016, 3.2, 10]} />
        <meshStandardMaterial color="#60aa4e" roughness={0.48} />
      </mesh>
      {/* Subtle leaf vein ribs */}
      {[-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((x) => (
        <React.Fragment key={x}>
          <mesh position={[x, 0.115, -0.45]} rotation={[0.04, 0.3, Math.PI / 2]}>
            <cylinderGeometry args={[0.008, 0.005, 0.95, 6]} />
            <meshStandardMaterial color="#4a9a47" roughness={0.5} />
          </mesh>
          <mesh position={[x, 0.115, 0.45]} rotation={[-0.04, -0.3, Math.PI / 2]}>
            <cylinderGeometry args={[0.008, 0.005, 0.95, 6]} />
            <meshStandardMaterial color="#4a9a47" roughness={0.5} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
};

/* Traditional stainless steel / temple brass thali plate */
const BrassThaliPlatter: React.FC = () => (
  <group position={[0, 0.02, 0]}>
    <mesh receiveShadow position={[0, -0.02, 0]}>
      <cylinderGeometry args={[1.78, 1.62, 0.1, 64]} />
      <meshStandardMaterial color="#d4a644" roughness={0.26} metalness={0.86} />
    </mesh>
    <mesh receiveShadow position={[0, 0.035, 0]}>
      <cylinderGeometry args={[1.66, 1.62, 0.04, 64]} />
      <meshStandardMaterial color="#e0ba60" roughness={0.22} metalness={0.82} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
      <torusGeometry args={[1.74, 0.055, 16, 64]} />
      <meshStandardMaterial color="#c9972c" roughness={0.24} metalness={0.9} />
    </mesh>
  </group>
);

/* Reusable small steel/brass katori bowl */
const Katori: React.FC<{
  position: [number, number, number];
  fillColor: string;
  scale?: number;
  brass?: boolean;
  garnish?: 'mustard' | 'pepper' | 'cashew' | 'podi';
}> = ({ position, fillColor, scale = 1, brass = false, garnish }) => (
  <group position={position} scale={scale}>
    <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
      <cylinderGeometry args={[0.31, 0.22, 0.24, 32]} />
      <meshStandardMaterial
        color={brass ? '#d4a644' : '#d7dde2'}
        roughness={brass ? 0.25 : 0.2}
        metalness={0.88}
      />
    </mesh>
    {/* Rim */}
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.24, 0]}>
      <torusGeometry args={[0.31, 0.018, 10, 32]} />
      <meshStandardMaterial color={brass ? '#c9972c' : '#e6eaee'} roughness={0.2} metalness={0.92} />
    </mesh>
    {/* Filling */}
    <mesh position={[0, 0.215, 0]} receiveShadow>
      <cylinderGeometry args={[0.275, 0.275, 0.04, 28]} />
      <meshStandardMaterial color={fillColor} roughness={garnish === 'podi' ? 0.85 : 0.35} />
    </mesh>
    {/* Garnishes */}
    {garnish === 'mustard' && (
      <group position={[0, 0.24, 0]}>
        {[
          [0.08, 0.04],
          [-0.07, 0.09],
          [0.02, -0.09],
          [-0.12, -0.02],
          [0.14, -0.05],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0, z]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshStandardMaterial color="#1f1814" roughness={0.7} />
          </mesh>
        ))}
        {/* Curry leaf */}
        <mesh position={[-0.02, 0.01, 0.01]} rotation={[-0.1, 0.5, 0.1]} scale={[1.8, 0.25, 0.9]}>
          <sphereGeometry args={[0.045, 10, 8]} />
          <meshStandardMaterial color="#1f6e33" roughness={0.55} />
        </mesh>
      </group>
    )}
    {garnish === 'pepper' && (
      <group position={[0, 0.24, 0]}>
        {[
          [0.05, -0.05],
          [-0.08, 0.03],
          [0.02, 0.09],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0, z]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color="#2a4f23" roughness={0.6} />
          </mesh>
        ))}
      </group>
    )}
  </group>
);

/* 3D Masala Dosa */
const MasalaDosaMesh: React.FC = () => (
  <group position={[-0.12, 0.22, 0.02]}>
    {/* Golden tapered crisp dosa cone */}
    <mesh castShadow receiveShadow rotation={[0, 0.2, Math.PI / 2 - 0.12]} position={[0, 0.24, 0]}>
      <cylinderGeometry args={[0.14, 0.44, 2.35, 36, 1, true]} />
      <meshStandardMaterial
        color="#cf862c"
        roughness={0.58}
        metalness={0.04}
        side={THREE.DoubleSide}
      />
    </mesh>
    {/* Roasted brown seam accent */}
    <mesh castShadow rotation={[0, 0.2, Math.PI / 2 - 0.12]} position={[0.06, 0.26, 0.13]}>
      <cylinderGeometry args={[0.09, 0.34, 2.1, 20, 1, true, 0, Math.PI * 0.45]} />
      <meshStandardMaterial color="#9c5519" roughness={0.65} side={THREE.DoubleSide} />
    </mesh>
    {/* Potato masala peek inside wide end */}
    <mesh castShadow position={[1.05, 0.26, 0.2]} scale={[0.9, 0.85, 1.05]}>
      <sphereGeometry args={[0.31, 20, 16]} />
      <meshStandardMaterial color="#e6ad2a" roughness={0.78} />
    </mesh>
    {/* Accompanying default katoris */}
    <Katori position={[0.65, -0.11, -0.78]} fillColor="#f6f1e6" scale={0.86} garnish="mustard" />
    <Katori position={[-0.68, -0.11, -0.78]} fillColor="#b85a1c" scale={0.86} brass garnish="pepper" />
    <SteamWisps count={6} yBase={0.52} radius={0.6} />
  </group>
);

/* 3D Steamed Idli (3 fluffy rice cakes) */
const IdliMesh: React.FC = () => (
  <group position={[0, 0.12, 0.08]}>
    {[
      [-0.44, 0.18, 0.12],
      [0.44, 0.18, 0.12],
      [0, 0.28, -0.34],
    ].map(([x, y, z], i) => (
      <mesh key={i} castShadow receiveShadow position={[x, y, z]} scale={[1, 0.46, 1]}>
        <sphereGeometry args={[0.42, 28, 22]} />
        <meshStandardMaterial color="#f7f4ec" roughness={0.88} metalness={0.0} />
      </mesh>
    ))}
    <Katori position={[0.62, 0, -0.82]} fillColor="#c85d1a" scale={0.86} brass garnish="pepper" />
    <Katori position={[-0.62, 0, -0.82]} fillColor="#f5f0e5" scale={0.84} garnish="mustard" />
    <SteamWisps count={7} yBase={0.46} radius={0.45} />
  </group>
);

/* 3D Medu Vada (crispy golden fritters) */
const VadaMesh: React.FC = () => (
  <group position={[0, 0.12, 0.06]}>
    {[
      { pos: [-0.36, 0.18, 0.14] as [number, number, number], rot: [Math.PI / 2, 0, 0.2] as [number, number, number] },
      { pos: [0.36, 0.2, 0.08] as [number, number, number], rot: [Math.PI / 2 - 0.12, 0.08, -0.2] as [number, number, number] },
    ].map((v, i) => (
      <group key={i} position={v.pos} rotation={v.rot}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[0.31, 0.17, 22, 36]} />
          <meshStandardMaterial color="#be6e20" roughness={0.68} metalness={0.03} />
        </mesh>
        {/* Black peppercorn specks */}
        {[0, 1.4, 2.7, 4.1, 5.2].map((a, j) => (
          <mesh key={j} position={[Math.cos(a) * 0.31, Math.sin(a) * 0.31, 0.16]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#2a1c12" roughness={0.8} />
          </mesh>
        ))}
      </group>
    ))}
    <Katori position={[0.0, 0, -0.78]} fillColor="#f6f1e6" scale={0.92} garnish="mustard" />
    <SteamWisps count={5} yBase={0.48} radius={0.4} />
  </group>
);

/* 3D Ghee Pongal in Temple Brass Bowl */
const PongalMesh: React.FC = () => (
  <group position={[0, 0.12, 0]}>
    {/* Large brass serving bowl */}
    <mesh castShadow receiveShadow position={[0, 0.24, 0]}>
      <cylinderGeometry args={[0.72, 0.52, 0.48, 42]} />
      <meshStandardMaterial color="#d4a644" roughness={0.25} metalness={0.88} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.48, 0]}>
      <torusGeometry args={[0.72, 0.032, 14, 48]} />
      <meshStandardMaterial color="#c9972c" roughness={0.2} metalness={0.92} />
    </mesh>
    {/* Creamy saffron ghee pongal mound */}
    <mesh castShadow receiveShadow position={[0, 0.44, 0]} scale={[1, 0.48, 1]}>
      <sphereGeometry args={[0.65, 32, 20]} />
      <meshStandardMaterial color="#edd17a" roughness={0.42} metalness={0.05} />
    </mesh>
    {/* Glistening ghee puddle */}
    <mesh position={[0.05, 0.72, 0.04]}>
      <cylinderGeometry args={[0.22, 0.24, 0.02, 24]} />
      <meshStandardMaterial color="#f5bd2e" roughness={0.12} metalness={0.15} />
    </mesh>
    {/* Roasted cashews */}
    {[
      [0.18, 0.68, -0.18, 0.5],
      [-0.22, 0.66, 0.15, -0.4],
      [0.05, 0.71, 0.24, 1.1],
      [-0.12, 0.69, -0.22, 0.8],
    ].map(([x, y, z, r], i) => (
      <mesh key={i} castShadow position={[x, y, z]} rotation={[0.4, r, 0.2]}>
        <torusGeometry args={[0.055, 0.028, 10, 14, Math.PI * 1.1]} />
        <meshStandardMaterial color="#d4933f" roughness={0.48} />
      </mesh>
    ))}
    {/* Peppercorns */}
    {[
      [0.34, 0.6, 0.12],
      [-0.3, 0.61, -0.12],
      [0.02, 0.73, -0.04],
    ].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[0.024, 8, 8]} />
        <meshStandardMaterial color="#231914" roughness={0.7} />
      </mesh>
    ))}
    <SteamWisps count={7} yBase={0.82} radius={0.4} />
  </group>
);

/* 3D Traditional Brass Davara & Tumbler Filter Coffee */
const FilterCoffeeMesh: React.FC = () => (
  <group position={[0, 0.12, 0]}>
    {/* Davara (wide saucer bowl) */}
    <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
      <cylinderGeometry args={[0.64, 0.44, 0.3, 40]} />
      <meshStandardMaterial color="#d4a644" roughness={0.22} metalness={0.9} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.31, 0]}>
      <torusGeometry args={[0.64, 0.032, 14, 48]} />
      <meshStandardMaterial color="#e3bd64" roughness={0.18} metalness={0.94} />
    </mesh>
    {/* Tumbler standing in davara */}
    <mesh castShadow receiveShadow position={[0, 0.56, 0]}>
      <cylinderGeometry args={[0.38, 0.28, 0.88, 40]} />
      <meshStandardMaterial color="#d9ab47" roughness={0.2} metalness={0.92} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.0, 0]}>
      <torusGeometry args={[0.38, 0.024, 14, 40]} />
      <meshStandardMaterial color="#e9c873" roughness={0.16} metalness={0.95} />
    </mesh>
    {/* Frothy coffee foam crown */}
    <mesh position={[0, 0.96, 0]}>
      <cylinderGeometry args={[0.355, 0.355, 0.06, 36]} />
      <meshStandardMaterial color="#c89a67" roughness={0.72} />
    </mesh>
    <mesh position={[0, 0.99, 0]} scale={[1, 0.28, 1]}>
      <sphereGeometry args={[0.32, 24, 16]} />
      <meshStandardMaterial color="#efe0cc" roughness={0.86} />
    </mesh>
    <SteamWisps count={6} yBase={1.08} radius={0.22} />
  </group>
);

/* 3D Coconut Chutney Katori */
const ChutneyMesh: React.FC = () => (
  <group position={[0, 0.14, 0]}>
    <Katori position={[0, 0, 0]} fillColor="#faf6ec" scale={2.15} garnish="mustard" />
  </group>
);

/* Animated Add-on Props around the platter */
const AddonProp3D: React.FC<{ addon: AddonItem; index: number }> = ({ addon, index }) => {
  const ref = useRef<THREE.Group>(null);
  const positions: [number, number, number][] = [
    [-1.42, 0.1, 0.82],
    [1.42, 0.1, 0.82],
    [-1.45, 0.1, -0.78],
    [1.45, 0.1, -0.78],
    [0, 0.1, 1.38],
    [-0.95, 0.1, 1.25],
    [0.95, 0.1, 1.25],
    [0, 0.1, -1.35],
  ];
  const targetPos = positions[index % positions.length];

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
    ref.current.position.y = targetPos[1] + Math.sin(t * 2 + index) * 0.015;
  });

  return (
    <group ref={ref} position={targetPos} scale={[0.01, 0.01, 0.01]}>
      {addon.kind === 'coffee' ? (
        <group scale={0.55}>
          <FilterCoffeeMesh />
        </group>
      ) : addon.kind === 'vada' ? (
        <mesh castShadow receiveShadow position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0.3]}>
          <torusGeometry args={[0.24, 0.12, 16, 26]} />
          <meshStandardMaterial color="#be6e20" roughness={0.68} />
        </mesh>
      ) : addon.kind === 'idli' ? (
        <group>
          <mesh castShadow position={[-0.14, 0.14, 0]} scale={[1, 0.48, 1]}>
            <sphereGeometry args={[0.24, 18, 14]} />
            <meshStandardMaterial color="#f7f4ec" roughness={0.86} />
          </mesh>
          <mesh castShadow position={[0.16, 0.22, 0.08]} scale={[1, 0.48, 1]}>
            <sphereGeometry args={[0.24, 18, 14]} />
            <meshStandardMaterial color="#f7f4ec" roughness={0.86} />
          </mesh>
        </group>
      ) : addon.kind === 'pongal' ? (
        <Katori position={[0, 0, 0]} fillColor="#edd17a" scale={1.1} brass garnish="pepper" />
      ) : addon.kind === 'sambar' ? (
        <Katori position={[0, 0, 0]} fillColor="#c05719" scale={1.0} brass garnish="pepper" />
      ) : addon.kind === 'allam' ? (
        <Katori position={[0, 0, 0]} fillColor="#9d4822" scale={0.95} />
      ) : addon.kind === 'podi' ? (
        <Katori position={[0, 0, 0]} fillColor="#8f3618" scale={0.95} garnish="podi" />
      ) : (
        <Katori position={[0, 0, 0]} fillColor="#faf6ec" scale={0.95} garnish="mustard" />
      )}
      <Html position={[0, 0.62, 0]} center distanceFactor={6}>
        <div className="addon-3d-tag">{addon.name}</div>
      </Html>
    </group>
  );
};

/* Main Animated Dish Assembly */
const DishAssembly: React.FC<{
  dish: DishItem;
  portionScale: number;
  selectedAddons: AddonItem[];
  plateStyle: 'leaf' | 'brass';
}> = ({ dish, portionScale, selectedAddons, plateStyle }) => {
  const heroRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!heroRef.current) return;
    const s = heroRef.current.scale;
    s.x = THREE.MathUtils.lerp(s.x, portionScale, 0.1);
    s.y = THREE.MathUtils.lerp(s.y, portionScale, 0.1);
    s.z = THREE.MathUtils.lerp(s.z, portionScale, 0.1);
  });

  return (
    <group position={[0, -0.35, 0]}>
      {plateStyle === 'leaf' ? <BananaLeafPlatter /> : <BrassThaliPlatter />}

      <group ref={heroRef}>
        <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.04}>
          {dish.modelKey === 'dosa' && <MasalaDosaMesh />}
          {dish.modelKey === 'idli' && <IdliMesh />}
          {dish.modelKey === 'vada' && <VadaMesh />}
          {dish.modelKey === 'pongal' && <PongalMesh />}
          {dish.modelKey === 'coffee' && <FilterCoffeeMesh />}
          {dish.modelKey === 'chutney' && <ChutneyMesh />}
        </Float>
      </group>

      {selectedAddons.map((addon, idx) => (
        <AddonProp3D key={addon.id} addon={addon} index={idx} />
      ))}
    </group>
  );
};

export const DishStage3D: React.FC<DishStage3DProps> = ({
  dish,
  portionScale,
  selectedAddons,
  compact = false,
  showHint = true,
  autoRotate = true,
  plateStyle = 'leaf',
}) => {
  const fallback = (
    <div className="stage-fallback">
      <img src={dish.img} alt={dish.name} />
    </div>
  );

  return (
    <div className={`dish-stage-3d ${compact ? 'compact' : ''}`}>
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: compact ? [0, 2.7, 3.8] : [0, 2.9, 4.35], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.78} color="#fff7ec" />
          <directionalLight
            castShadow
            position={[4.2, 6.4, 3.5]}
            intensity={1.55}
            color="#fff1dc"
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-3.5, 3.2, -2.5]} intensity={0.55} color="#ffdba1" />
          <Environment preset="studio" />

          <DishAssembly
            dish={dish}
            portionScale={portionScale}
            selectedAddons={selectedAddons}
            plateStyle={plateStyle}
          />

          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.42}
            scale={7}
            blur={2.1}
            far={4}
            color="#2b1e14"
          />

          <OrbitControls
            enablePan={false}
            minDistance={2.4}
            maxDistance={6.6}
            maxPolarAngle={Math.PI / 2.25}
            minPolarAngle={0.35}
            autoRotate={autoRotate}
            autoRotateSpeed={0.9}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {showHint && (
        <div className="stage-hint" aria-hidden="true">
          Drag to rotate 360° • Scroll to zoom
        </div>
      )}
    </div>
  );
};
