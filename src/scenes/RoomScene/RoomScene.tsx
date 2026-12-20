import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import type { ChapterId } from '../../types';
import { useIsMobile } from '../../hooks/useDeviceCapability';

export type RoomObjectId =
  | 'laptop'
  | 'calendar'
  | 'posters'
  | 'books'
  | 'graduation'
  | 'notebook'
  | 'photographs'
  | 'certificate';

interface RoomSceneProps {
  onSelectTarget: (chapter: ChapterId, label: string) => void;
}

const CAMERA_TARGETS: Record<RoomObjectId, [number, number, number]> = {
  laptop: [0, 0.35, 2.3],
  calendar: [-1.2, 1.35, 1.4],
  posters: [0.05, 1.4, 1.4],
  books: [1.35, 0.25, 2.3],
  graduation: [2.25, 1.25, 1.6],
  notebook: [0.75, 0.25, 2.4],
  photographs: [-1.35, 0.45, 2.1],
  certificate: [1.38, 1.32, 1.4],
};

export const RoomScene: React.FC<RoomSceneProps> = ({ onSelectTarget }) => {
  const [hovered, setHovered] = useState<RoomObjectId | null>(null);
  const [focusTarget, setFocusTarget] = useState<[number, number, number] | null>(null);
  const portraitTex = useTexture(zakkiPortrait);
  const isMobile = useIsMobile();
  const dustRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const dustCount = isMobile ? 60 : 140;
  const dustGeo = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = Math.random() * 2.6 - 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [dustCount]);

  useEffect(() => {
    return () => {
      dustGeo.dispose();
    };
  }, [dustGeo]);

  useFrame((state, delta) => {
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.02;
      dustRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
    }
    if (focusTarget) {
      camera.position.lerp(
        new THREE.Vector3(focusTarget[0], focusTarget[1], focusTarget[2]),
        delta * 4.5
      );
    }
  });

  const makeHandlers = (id: RoomObjectId, chapter: ChapterId, label: string) => ({
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      setHovered(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHovered(null);
      document.body.style.cursor = 'auto';
    },
    onClick: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      document.body.style.cursor = 'auto';
      setFocusTarget(CAMERA_TARGETS[id]);
      setTimeout(() => {
        setFocusTarget(null);
        onSelectTarget(chapter, label);
      }, 420);
    },
  });

  return (
    <>
      <color attach="background" args={['#0d0c0b']} />
      <fog attach="fog" args={['#0d0c0b', 7.5, 17]} />

      {/* Warm window sunlight & ambient lighting */}
      <ambientLight intensity={0.44} color="#f5e9d6" />
      <directionalLight
        position={[-4.5, 4.5, 3.2]}
        intensity={1.7}
        color="#f3d6a8"
        castShadow={!isMobile}
      />
      <pointLight position={[-1.6, 1.4, 0.5]} intensity={2.0} color="#c6a77b" distance={5} />

      <OrbitControls
        enablePan={false}
        minDistance={3.2}
        maxDistance={7.0}
        minPolarAngle={Math.PI / 4.2}
        maxPolarAngle={Math.PI / 2.15}
        minAzimuthAngle={-Math.PI / 3.5}
        maxAzimuthAngle={Math.PI / 3.5}
        enableDamping
        dampingFactor={0.06}
      />

      {/* Ambient Dust Particles */}
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          color="#ead7b7"
          size={0.025}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Room Architecture: Back Wall, Left Sunlit Window Wall, Floor */}
      <mesh position={[0, 1.2, -1.35]} receiveShadow>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#171614" roughness={0.92} />
      </mesh>
      <mesh position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#100f0e" roughness={0.9} />
      </mesh>

      {/* Window with warm sunlight on left */}
      <group position={[-3.3, 1.15, -0.3]} rotation={[0, Math.PI / 3.2, 0]}>
        <mesh>
          <boxGeometry args={[1.6, 2.0, 0.06]} />
          <meshStandardMaterial color="#241f1a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.38, 1.78]} />
          <meshStandardMaterial
            color="#f5dfb9"
            emissive="#c6a77b"
            emissiveIntensity={0.75}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Wooden Desk */}
      <group position={[0, -0.25, 0]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.1, 1.85]} />
          <meshStandardMaterial color="#4b3626" roughness={0.62} metalness={0.05} />
        </mesh>
        {[
          [-1.95, -0.45, -0.75],
          [1.95, -0.45, -0.75],
          [-1.95, -0.45, 0.75],
          [1.95, -0.45, 0.75],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[0.09, 0.8, 0.09]} />
            <meshStandardMaterial color="#1f1e1c" roughness={0.7} metalness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Bookshelf on right */}
      <group position={[2.85, 0.3, -0.85]} rotation={[0, -0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.95, 2.4, 0.42]} />
          <meshStandardMaterial color="#2c2118" roughness={0.75} />
        </mesh>
        {[-0.5, 0.25, 0.9].map((y, idx) => (
          <mesh key={idx} position={[-0.1, y, 0.05]}>
            <boxGeometry args={[0.65, 0.24, 0.26]} />
            <meshStandardMaterial
              color={idx === 1 ? '#5b3a2e' : '#2f3d44'}
              roughness={0.7}
            />
          </mesh>
        ))}
      </group>

      {/* Desk Plant */}
      <group position={[-1.88, -0.1, 0.45]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.1, 0.22, 16]} />
          <meshStandardMaterial color="#2b2927" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <dodecahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#3c5a3e" roughness={0.75} />
        </mesh>
      </group>

      {/* 1. Laptop -> Developer Projects */}
      <group position={[0, -0.17, 0.08]} {...makeHandlers('laptop', 'developer', 'Developer Projects')}>
        <mesh castShadow>
          <boxGeometry args={[1.05, 0.03, 0.7]} />
          <meshStandardMaterial
            color={hovered === 'laptop' ? '#c6a77b' : '#2a2b2e'}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <group position={[0, 0.34, -0.33]} rotation={[-0.22, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.05, 0.66, 0.025]} />
            <meshStandardMaterial color="#18191b" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.96, 0.58]} />
            <meshStandardMaterial
              color="#14181f"
              emissive="#c6a77b"
              emissiveIntensity={hovered === 'laptop' ? 0.4 : 0.14}
            />
          </mesh>
        </group>
        {hovered === 'laptop' && (
          <Html position={[0, 0.85, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Laptop · Developer Projects
            </div>
          </Html>
        )}
      </group>

      {/* 2. Notebook -> Personal Reflections / Timeline */}
      <group
        position={[0.75, -0.18, 0.35]}
        rotation={[0, -0.22, 0]}
        {...makeHandlers('notebook', 'timeline', 'Personal Reflections')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.035, 0.5]} />
          <meshStandardMaterial
            color={hovered === 'notebook' ? '#c6a77b' : '#252321'}
            roughness={0.75}
          />
        </mesh>
        {hovered === 'notebook' && (
          <Html position={[0, 0.28, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Notebook · Personal Reflections
            </div>
          </Html>
        )}
      </group>

      {/* 3. Photographs / Framed Portrait -> Memory Gallery */}
      <group
        position={[-1.35, 0.16, -0.32]}
        rotation={[0, 0.28, 0]}
        {...makeHandlers('photographs', 'capsule', 'Memory Gallery')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.64, 0.78, 0.04]} />
          <meshStandardMaterial
            color={hovered === 'photographs' ? '#c6a77b' : '#3a2b1f'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[0.54, 0.68]} />
          <meshStandardMaterial map={portraitTex} roughness={0.4} />
        </mesh>
        {hovered === 'photographs' && (
          <Html position={[0, 0.55, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Photographs · Memory Gallery
            </div>
          </Html>
        )}
      </group>

      {/* 4. Books -> Education Chapter */}
      <group
        position={[1.45, -0.1, 0.12]}
        rotation={[0, -0.18, 0]}
        {...makeHandlers('books', 'education-career', 'Education Chapter')}
      >
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.58, 0.09, 0.42]} />
          <meshStandardMaterial color={hovered === 'books' ? '#c6a77b' : '#2f3d44'} roughness={0.75} />
        </mesh>
        <mesh position={[0.02, 0.085, -0.02]} rotation={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.54, 0.08, 0.38]} />
          <meshStandardMaterial color="#5b3a2e" roughness={0.75} />
        </mesh>
        {/* Graduation Mortarboard Memorabilia on top */}
        <mesh position={[0, 0.17, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[0.38, 0.025, 0.38]} />
          <meshStandardMaterial color="#1d1c1b" roughness={0.6} />
        </mesh>
        {hovered === 'books' && (
          <Html position={[0, 0.42, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Books &amp; Graduation · Education
            </div>
          </Html>
        )}
      </group>

      {/* 5. Wall Calendar (2026) -> Timeline */}
      <group
        position={[-1.25, 1.35, -1.3]}
        {...makeHandlers('calendar', 'timeline', '2026 Timeline')}
      >
        <mesh>
          <boxGeometry args={[0.85, 0.98, 0.03]} />
          <meshStandardMaterial
            color={hovered === 'calendar' ? '#f5f1ea' : '#e6dfd3'}
            roughness={0.8}
          />
        </mesh>
        <mesh position={[0, 0.34, 0.018]}>
          <planeGeometry args={[0.78, 0.22]} />
          <meshStandardMaterial color="#c6a77b" roughness={0.5} />
        </mesh>
        {hovered === 'calendar' && (
          <Html position={[0, 0.65, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Calendar · 2026 Timeline
            </div>
          </Html>
        )}
      </group>

      {/* 6. College Event Posters -> Event Memories */}
      <group
        position={[0.05, 1.4, -1.3]}
        {...makeHandlers('posters', 'people', 'College Event Memories')}
      >
        <mesh position={[-0.36, 0, 0]}>
          <boxGeometry args={[0.56, 0.76, 0.025]} />
          <meshStandardMaterial
            color={hovered === 'posters' ? '#c6a77b' : '#242220'}
            roughness={0.7}
          />
        </mesh>
        <mesh position={[0.36, -0.05, 0]}>
          <boxGeometry args={[0.56, 0.76, 0.025]} />
          <meshStandardMaterial
            color={hovered === 'posters' ? '#c6a77b' : '#2d2620'}
            roughness={0.7}
          />
        </mesh>
        {hovered === 'posters' && (
          <Html position={[0, 0.58, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              College Posters · Event Memories
            </div>
          </Html>
        )}
      </group>

      {/* 7. Graduation / Certificate Frame -> BCA Journey */}
      <group
        position={[1.38, 1.32, -1.3]}
        {...makeHandlers('graduation', 'education-career', 'BCA Journey')}
      >
        <mesh>
          <boxGeometry args={[0.78, 0.62, 0.03]} />
          <meshStandardMaterial
            color={hovered === 'graduation' ? '#c6a77b' : '#3d2e20'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.66, 0.5]} />
          <meshStandardMaterial color="#f5f1ea" roughness={0.8} />
        </mesh>
        {hovered === 'graduation' && (
          <Html position={[0, 0.48, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Graduation Frame · BCA Journey
            </div>
          </Html>
        )}
      </group>

      {!isMobile && (
        <ContactShadows position={[0, -1.04, 0]} opacity={0.55} scale={9} blur={2.2} far={3} />
      )}
    </>
  );
};
