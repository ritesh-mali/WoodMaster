import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';

let cachedWoodTexture = null;

function getWoodGrainTexture() {
  if (cachedWoodTexture || typeof document === 'undefined') return cachedWoodTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c8c8c8';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * 512;
    const shade = 150 + Math.floor(Math.sin(i * 0.45) * 40 + (i % 7) * 5);
    ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave = Math.sin((x / 512) * Math.PI * 2 + i * 0.25) * 4;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cachedWoodTexture = tex;
  return tex;
}

export function ProceduralArmchair({ finish }) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  const woodColor = finish?.woodHex || '#7A4B2A';
  const fabricColor = finish?.fabricHex || '#E5D8C5';
  const metalColor = finish?.metalHex || '#D4A24C';

  return (
    <group position={[0, -0.58, 0]}>
      {/* Base solid wood plinth */}
      <RoundedBox args={[1.38, 0.1, 1.24]} radius={0.03} smoothness={4} position={[0, 0.42, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={woodColor} bumpMap={woodTex} bumpScale={0.015} roughness={0.42} metalness={0.08} />
      </RoundedBox>

      {/* Four angled solid wood legs */}
      {[
        [-0.56, 0.2, 0.5, 0.1, -0.08],
        [0.56, 0.2, 0.5, 0.1, 0.08],
        [-0.56, 0.2, -0.5, -0.1, -0.08],
        [0.56, 0.2, -0.5, -0.1, 0.08],
      ].map(([x, y, z, rx, rz], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[rx, 0, rz]} castShadow>
          <cylinderGeometry args={[0.045, 0.032, 0.44, 18]} />
          <meshStandardMaterial color={woodColor} roughness={0.38} metalness={0.12} />
        </mesh>
      ))}

      {/* Brass leg caps */}
      {[
        [-0.59, 0.02, 0.52],
        [0.59, 0.02, 0.52],
        [-0.59, 0.02, -0.52],
        [0.59, 0.02, -0.52],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <cylinderGeometry args={[0.036, 0.033, 0.06, 16]} />
          <meshStandardMaterial color={metalColor} roughness={0.25} metalness={0.85} />
        </mesh>
      ))}

      {/* Plush Seat Cushion */}
      <RoundedBox args={[1.24, 0.24, 1.12]} radius={0.08} smoothness={6} position={[0, 0.58, 0.02]} castShadow receiveShadow>
        <meshStandardMaterial color={fabricColor} roughness={0.82} metalness={0.02} />
      </RoundedBox>

      {/* Angled Sculpted Backrest */}
      <RoundedBox
        args={[1.26, 0.84, 0.22]}
        radius={0.08}
        smoothness={6}
        position={[0, 0.98, -0.48]}
        rotation={[-0.14, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={fabricColor} roughness={0.84} metalness={0.02} />
      </RoundedBox>

      {/* Wooden Armrest Rails */}
      {[-0.64, 0.64].map((x, idx) => (
        <group key={idx}>
          <RoundedBox args={[0.1, 0.09, 1.18]} radius={0.035} smoothness={4} position={[x, 0.84, -0.02]} castShadow>
            <meshStandardMaterial color={woodColor} bumpMap={woodTex} bumpScale={0.015} roughness={0.38} />
          </RoundedBox>
          <RoundedBox args={[0.08, 0.42, 0.09]} radius={0.02} smoothness={4} position={[x, 0.62, 0.48]} castShadow>
            <meshStandardMaterial color={woodColor} roughness={0.38} />
          </RoundedBox>
          <RoundedBox args={[0.08, 0.42, 0.09]} radius={0.02} smoothness={4} position={[x, 0.62, -0.5]} castShadow>
            <meshStandardMaterial color={woodColor} roughness={0.38} />
          </RoundedBox>
        </group>
      ))}

      {/* Lumbar Accent Pillow */}
      <RoundedBox
        args={[0.72, 0.34, 0.16]}
        radius={0.07}
        smoothness={5}
        position={[0, 0.82, -0.26]}
        rotation={[-0.25, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#FAF5EE" roughness={0.9} />
      </RoundedBox>
    </group>
  );
}

export function ProceduralSofa({ finish }) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  return (
    <group position={[0, -0.52, 0]}>
      {/* Base walnut/teak plinth */}
      <RoundedBox args={[2.65, 0.12, 1.05]} radius={0.03} smoothness={4} position={[0, 0.28, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.42} />
      </RoundedBox>
      {/* Tapered legs */}
      {[
        [-1.18, 0.13, 0.42],
        [1.18, 0.13, 0.42],
        [-1.18, 0.13, -0.42],
        [1.18, 0.13, -0.42],
        [0, 0.13, 0],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.025, 0.24, 16]} />
          <meshStandardMaterial color={finish.metalHex} roughness={0.3} metalness={0.75} />
        </mesh>
      ))}
      {/* 3 Seat Cushions */}
      {[-0.8, 0, 0.8].map((x, i) => (
        <RoundedBox key={i} args={[0.78, 0.22, 0.94]} radius={0.07} smoothness={5} position={[x, 0.44, 0.04]} castShadow receiveShadow>
          <meshStandardMaterial color={finish.fabricHex} roughness={0.85} />
        </RoundedBox>
      ))}
      {/* Backrest cushions */}
      {[-0.8, 0, 0.8].map((x, i) => (
        <RoundedBox key={i} args={[0.78, 0.56, 0.22]} radius={0.07} smoothness={5} position={[x, 0.78, -0.36]} rotation={[-0.12, 0, 0]} castShadow>
          <meshStandardMaterial color={finish.fabricHex} roughness={0.86} />
        </RoundedBox>
      ))}
      {/* Sculpted Armrests */}
      {[-1.26, 1.26].map((x, i) => (
        <RoundedBox key={i} args={[0.16, 0.48, 1.0]} radius={0.06} smoothness={5} position={[x, 0.56, 0]} castShadow>
          <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.4} />
        </RoundedBox>
      ))}
      {/* Accent Throw Pillows */}
      <RoundedBox args={[0.36, 0.36, 0.12]} radius={0.05} position={[-0.95, 0.68, -0.15]} rotation={[-0.2, 0.28, 0.08]} castShadow>
        <meshStandardMaterial color="#B8532B" roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[0.36, 0.36, 0.12]} radius={0.05} position={[0.95, 0.68, -0.15]} rotation={[-0.2, -0.28, -0.08]} castShadow>
        <meshStandardMaterial color="#D4A24C" roughness={0.85} />
      </RoundedBox>
    </group>
  );
}

export function ProceduralBed({ finish }) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  return (
    <group position={[0, -0.58, 0]} scale={0.92}>
      {/* Hydraulic wooden storage box */}
      <RoundedBox args={[2.15, 0.36, 2.35]} radius={0.03} smoothness={4} position={[0, 0.24, 0.1]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.018} roughness={0.44} />
      </RoundedBox>
      {/* Plinth shadow recess */}
      <mesh position={[0, 0.04, 0.1]}>
        <boxGeometry args={[2.0, 0.08, 2.2]} />
        <meshStandardMaterial color={finish.accentHex} roughness={0.6} />
      </mesh>
      {/* Fluted Acoustic Headboard */}
      <RoundedBox args={[2.85, 1.24, 0.14]} radius={0.03} smoothness={4} position={[0, 0.72, -1.12]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.02} roughness={0.4} />
      </RoundedBox>
      {/* Vertical Fluted Slats */}
      {Array.from({ length: 17 }).map((_, idx) => {
        const x = -1.28 + idx * 0.16;
        return (
          <mesh key={idx} position={[x, 0.74, -1.04]} castShadow>
            <boxGeometry args={[0.06, 1.14, 0.04]} />
            <meshStandardMaterial color={finish.accentHex} roughness={0.36} />
          </mesh>
        );
      })}
      {/* Warm LED halo behind headboard */}
      <mesh position={[0, 0.85, -1.2]}>
        <planeGeometry args={[2.6, 0.9]} />
        <meshStandardMaterial color="#D4A24C" emissive="#D4A24C" emissiveIntensity={0.38} transparent opacity={0.3} />
      </mesh>
      {/* Mattress */}
      <RoundedBox args={[1.98, 0.24, 2.18]} radius={0.07} smoothness={5} position={[0, 0.52, 0.1]} castShadow receiveShadow>
        <meshStandardMaterial color="#FAF6F0" roughness={0.85} />
      </RoundedBox>
      {/* Runner Blanket */}
      <RoundedBox args={[2.02, 0.06, 0.85]} radius={0.03} position={[0, 0.63, 0.65]} castShadow>
        <meshStandardMaterial color={finish.fabricHex} roughness={0.88} />
      </RoundedBox>
      {/* Pillows */}
      {[-0.48, 0.48].map((x, idx) => (
        <RoundedBox key={idx} args={[0.78, 0.16, 0.46]} radius={0.06} position={[x, 0.69, -0.72]} rotation={[0.18, 0, 0]} castShadow>
          <meshStandardMaterial color="#F3EADD" roughness={0.9} />
        </RoundedBox>
      ))}
      {/* Floating Bedside Tables */}
      {[-1.36, 1.36].map((x, idx) => (
        <group key={idx} position={[x, 0.36, -0.86]}>
          <RoundedBox args={[0.42, 0.22, 0.42]} radius={0.025} castShadow>
            <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.42} />
          </RoundedBox>
          <mesh position={[0, 0.18, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 0.14, 16]} />
            <meshStandardMaterial color={finish.metalHex} roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function ProceduralDining({ finish }) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  return (
    <group position={[0, -0.58, 0]} scale={0.95}>
      {/* Solid Chamfered Tabletop */}
      <RoundedBox args={[2.45, 0.09, 1.22]} radius={0.03} smoothness={4} position={[0, 0.76, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.32} metalness={0.05} />
      </RoundedBox>

      {/* Sculpted A-Frame / Tapered Legs */}
      {[
        [-0.95, 0.37, 0.42],
        [0.95, 0.37, 0.42],
        [-0.95, 0.37, -0.42],
        [0.95, 0.37, -0.42],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.048, 0.032, 0.74, 18]} />
          <meshStandardMaterial color={finish.accentHex} roughness={0.38} />
        </mesh>
      ))}

      {/* Centerpiece Bowl */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.1, 0.1, 24]} />
        <meshStandardMaterial color={finish.metalHex} roughness={0.22} metalness={0.78} />
      </mesh>

      {/* 4 Dining Chairs */}
      {[
        [-0.58, 0, -0.78, 0],
        [0.58, 0, -0.78, 0],
        [-0.58, 0, 0.78, Math.PI],
        [0.58, 0, 0.78, Math.PI],
      ].map(([x, y, z, ry], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[0, ry, 0]}>
          <RoundedBox args={[0.48, 0.07, 0.46]} radius={0.025} position={[0, 0.45, 0]} castShadow>
            <meshStandardMaterial color={finish.fabricHex} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.48, 0.42, 0.06]} radius={0.025} position={[0, 0.7, -0.2]} rotation={[-0.08, 0, 0]} castShadow>
            <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.012} roughness={0.4} />
          </RoundedBox>
          {[
            [-0.19, 0.22, 0.18],
            [0.19, 0.22, 0.18],
            [-0.19, 0.22, -0.18],
            [0.19, 0.22, -0.18],
          ].map(([lx, ly, lz], j) => (
            <mesh key={j} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.022, 0.016, 0.44, 12]} />
              <meshStandardMaterial color={finish.accentHex} roughness={0.4} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function ProceduralKitchen({ finish }) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  return (
    <group position={[0, -0.72, 0]} scale={0.86}>
      {/* Back Lower Counter */}
      <RoundedBox args={[2.8, 0.84, 0.72]} radius={0.02} position={[0, 0.42, -0.75]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.38} />
      </RoundedBox>
      {/* Side L-Return Counter */}
      <RoundedBox args={[0.72, 0.84, 1.5]} radius={0.02} position={[-1.04, 0.42, 0.34]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.woodHex} bumpMap={woodTex} bumpScale={0.015} roughness={0.38} />
      </RoundedBox>

      {/* Quartz Countertops */}
      <RoundedBox args={[2.86, 0.06, 0.76]} radius={0.015} position={[0, 0.86, -0.75]} castShadow receiveShadow>
        <meshStandardMaterial color="#F7F3EC" roughness={0.18} metalness={0.05} />
      </RoundedBox>
      <RoundedBox args={[0.76, 0.06, 1.54]} radius={0.015} position={[-1.04, 0.86, 0.34]} castShadow receiveShadow>
        <meshStandardMaterial color="#F7F3EC" roughness={0.18} metalness={0.05} />
      </RoundedBox>

      {/* Overhead Wall Cabinets */}
      <RoundedBox args={[2.76, 0.72, 0.42]} radius={0.02} position={[0, 1.66, -0.88]} castShadow>
        <meshStandardMaterial color={finish.fabricHex} roughness={0.3} metalness={0.08} />
      </RoundedBox>

      {/* Warm Under-Cabinet Profile LED */}
      <mesh position={[0, 1.29, -0.82]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 0.08]} />
        <meshStandardMaterial color="#D4A24C" emissive="#D4A24C" emissiveIntensity={1.0} />
      </mesh>

      {/* Island Counter */}
      <RoundedBox args={[1.45, 0.86, 0.78]} radius={0.025} position={[0.45, 0.43, 0.55]} castShadow receiveShadow>
        <meshStandardMaterial color={finish.accentHex} bumpMap={woodTex} bumpScale={0.014} roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[1.52, 0.06, 0.86]} radius={0.02} position={[0.45, 0.89, 0.55]} castShadow>
        <meshStandardMaterial color="#FAF6F0" roughness={0.15} />
      </RoundedBox>

      {/* Brass Cabinet Handles */}
      {[-0.95, -0.3, 0.35, 1.0].map((x, idx) => (
        <mesh key={idx} position={[x, 0.72, -0.37]} castShadow>
          <boxGeometry args={[0.26, 0.02, 0.02]} />
          <meshStandardMaterial color={finish.metalHex} roughness={0.22} metalness={0.85} />
        </mesh>
      ))}
    </group>
  );
}
