import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  Sparkles,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';
import SceneErrorBoundary from './SceneErrorBoundary';
import { ProceduralSofa } from './ProceduralFurniture';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const HERO_SOFA_FINISH = {
  woodHex: '#7A4B2A',
  accentHex: '#52311A',
  fabricHex: '#EDE2D3',
  metalHex: '#D4A24C',
};

function StudioSofaModel({ mouseRef, reduced }) {
  const groupRef = useRef();
  const gltf = useGLTF('/models/GlamVelvetSofa.glb');

  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const mat = obj.material.clone();
        const matName = (mat.name || '').toLowerCase();
        if (matName.includes('legs')) {
          mat.color = new THREE.Color('#7A4B2A');
          mat.roughness = 0.36;
        } else if (matName.includes('feet')) {
          mat.color = new THREE.Color('#D4A24C');
          mat.metalness = 0.8;
          mat.roughness = 0.25;
        } else if (matName.includes('fabric')) {
          mat.color = new THREE.Color('#E8DCCB');
          mat.roughness = 0.82;
        }
        mat.needsUpdate = true;
        obj.material = mat;
      }
    });
    return clone;
  }, [gltf.scene]);

  useFrame((_, delta) => {
    if (!groupRef.current || reduced) return;
    groupRef.current.rotation.y += delta * 0.14;
    const targetTiltX = (mouseRef.current?.y || 0) * 0.05;
    const targetTiltZ = -(mouseRef.current?.x || 0) * 0.05;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetTiltX, 0.06);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetTiltZ, 0.06);
  });

  return (
    <Float speed={reduced ? 0 : 1.15} rotationIntensity={0.05} floatIntensity={0.14}>
      <group ref={groupRef} position={[0, -0.52, 0]} scale={1.28}>
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

function ProceduralSofaFallback({ reduced }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current && !reduced) ref.current.rotation.y += delta * 0.16;
  });
  return (
    <group ref={ref} scale={0.95}>
      <ProceduralSofa finish={HERO_SOFA_FINISH} />
    </group>
  );
}

export default function HeroSofaScene() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile || reduced) return undefined;
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile, reduced]);

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <SceneErrorBoundary
        fallback={
          <img
            src="/images/hero-living.webp"
            alt="Wood Master Furniture bespoke lounge sofa"
            className="h-full w-full rounded-3xl object-cover shadow-xl"
          />
        }
      >
        <Canvas
          shadows
          dpr={isMobile ? [1, 1.35] : [1, 2]}
          camera={{ position: [2.6, 1.35, 3.9], fov: 35 }}
          gl={{ antialias: true, alpha: true, toneMappingExposure: 1.05 }}
        >
          <ambientLight intensity={0.8} color="#FFF8EF" />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.75}
            color="#FFF3E0"
            castShadow
          />
          <pointLight position={[-3.5, 2.2, -2]} intensity={0.65} color="#FBE9DA" />
          <pointLight position={[3.2, 1.5, -2.5]} intensity={0.85} color="#D4A24C" />

          <Suspense fallback={<ProceduralSofaFallback reduced={reduced} />}>
            <StudioSofaModel mouseRef={mouseRef} reduced={reduced} />
            <Environment preset="apartment" />
          </Suspense>

          {!reduced && (
            <Sparkles
              count={isMobile ? 14 : 28}
              scale={[5.5, 3.0, 5.5]}
              size={isMobile ? 1.5 : 2.0}
              speed={0.26}
              opacity={0.4}
              color="#D4A24C"
            />
          )}

          <ContactShadows
            position={[0, -0.54, 0]}
            opacity={0.36}
            scale={7.2}
            blur={2.5}
            far={3.5}
            color="#7A4B2A"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.02}
            dampingFactor={0.07}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}

useGLTF.preload('/models/GlamVelvetSofa.glb');
