import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  OrbitControls,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';
import SceneErrorBoundary from './SceneErrorBoundary';
import {
  ProceduralBed,
  ProceduralDining,
  ProceduralKitchen,
  ProceduralSofa,
} from './ProceduralFurniture';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function SofaGLBModel({ finish, reduced }) {
  const gltf = useGLTF('/models/GlamVelvetSofa.glb');
  const groupRef = useRef();

  const cloned = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.material = obj.material.clone();
      }
    });
    return scene;
  }, [gltf.scene]);

  useEffect(() => {
    cloned.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const matName = (obj.material.name || '').toLowerCase();
      if (matName.includes('legs') || matName.includes('feet')) {
        obj.material.color = new THREE.Color(finish.woodHex);
        obj.material.roughness = 0.35;
      } else if (matName.includes('fabric')) {
        obj.material.color = new THREE.Color(finish.fabricHex);
      }
      obj.material.needsUpdate = true;
    });
  }, [cloned, finish]);

  useFrame((_, delta) => {
    if (groupRef.current && !reduced) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.55, 0]} scale={1.18}>
      <primitive object={cloned} />
    </group>
  );
}

function ActiveModel({ activeTab, finish, showHotspots, hotspots, reduced }) {
  const spinRef = useRef();
  useFrame((_, delta) => {
    if (spinRef.current && !reduced && activeTab !== 'sofa') {
      spinRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <Float speed={reduced ? 0 : 0.9} rotationIntensity={0.04} floatIntensity={0.1}>
      <group>
        {activeTab === 'sofa' && (
          <Suspense fallback={<ProceduralSofa finish={finish} />}>
            <SofaGLBModel finish={finish} reduced={reduced} />
          </Suspense>
        )}
        {activeTab !== 'sofa' && (
          <group ref={spinRef}>
            {activeTab === 'bed' && <ProceduralBed finish={finish} />}
            {activeTab === 'dining' && <ProceduralDining finish={finish} />}
            {activeTab === 'kitchen' && <ProceduralKitchen finish={finish} />}
          </group>
        )}

        {showHotspots &&
          hotspots?.map((spot, idx) => (
            <Html key={spot.id} position={spot.position} center distanceFactor={6.5}>
              <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E8DCCB] bg-white/95 px-2.5 py-1 text-[10px] font-medium text-[#2B1D16] shadow-md backdrop-blur-md">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand-gradient text-[8px] font-bold text-white">
                  {idx + 1}
                </span>
                {spot.label}
              </div>
            </Html>
          ))}
      </group>
    </Float>
  );
}

export default function ShowcaseScene({ activeTab, finish, showHotspots, hotspots }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <SceneErrorBoundary
        fallback={
          <div className="flex h-full items-center justify-center rounded-2xl bg-[#FAF6F0] text-sm text-[#2B1D16]">
            Interactive 3D viewer fallback active
          </div>
        }
      >
        <Canvas
          shadows
          dpr={isMobile ? [1, 1.35] : [1, 2]}
          camera={{ position: [2.8, 1.8, 3.6], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.78} color="#FFF8EE" />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.7}
            color="#FFF2E2"
            castShadow
          />
          <pointLight position={[-3, 2, -2]} intensity={0.5} color="#FBE9DA" />
          <pointLight position={[3, 2, -2]} intensity={0.55} color="#D4A24C" />

          <Suspense fallback={null}>
            <ActiveModel
              activeTab={activeTab}
              finish={finish}
              showHotspots={showHotspots}
              hotspots={hotspots}
              reduced={reduced}
            />
            <Environment preset="apartment" />
          </Suspense>

          <ContactShadows
            position={[0, -0.74, 0]}
            opacity={0.35}
            scale={8}
            blur={2.4}
            far={4}
            color="#7A4B2A"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.02}
            dampingFactor={0.08}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}

useGLTF.preload('/models/GlamVelvetSofa.glb');
