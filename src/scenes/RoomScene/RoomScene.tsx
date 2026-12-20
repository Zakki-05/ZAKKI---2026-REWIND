import React, { useState } from 'react';
import { ContactShadows, Html, OrbitControls, useTexture } from '@react-three/drei';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import type { ChapterId } from '../../types';
import { useIsMobile } from '../../hooks/useDeviceCapability';

export type RoomObjectId =
  | 'laptop'
  | 'portrait'
  | 'calendar'
  | 'posters'
  | 'books'
  | 'certificate';

interface RoomSceneProps {
  onSelectTarget: (chapter: ChapterId, label: string) => void;
}

export const RoomScene: React.FC<RoomSceneProps> = ({ onSelectTarget }) => {
  const [hovered, setHovered] = useState<RoomObjectId | null>(null);
  const portraitTex = useTexture(zakkiPortrait);
  const isMobile = useIsMobile();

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
      onSelectTarget(chapter, label);
    },
  });

  return (
    <>
      <color attach="background" args={['#0d0c0b']} />
      <fog attach="fog" args={['#0d0c0b', 7, 16]} />

      {/* Warm window & desk lamp lighting */}
      <ambientLight intensity={0.42} color="#f5e9d6" />
      <directionalLight
        position={[4.5, 5.5, 3.5]}
        intensity={1.55}
        color="#f3d6a8"
        castShadow={!isMobile}
      />
      <pointLight position={[-1.6, 1.4, 0.5]} intensity={2.2} color="#c6a77b" distance={5} />

      <OrbitControls
        enablePan={false}
        minDistance={3.4}
        maxDistance={6.8}
        minPolarAngle={Math.PI / 4.2}
        maxPolarAngle={Math.PI / 2.15}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        enableDamping
        dampingFactor={0.06}
      />

      {/* Room Architecture: Back Wall & Floor */}
      <mesh position={[0, 1.2, -1.35]} receiveShadow>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#171614" roughness={0.92} />
      </mesh>
      <mesh position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#100f0e" roughness={0.9} />
      </mesh>

      {/* Wooden Desk */}
      <group position={[0, -0.25, 0]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.1, 1.85]} />
          <meshStandardMaterial color="#4b3626" roughness={0.62} metalness={0.05} />
        </mesh>
        {/* Desk Legs */}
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

      {/* 1. Laptop -> Projects */}
      <group position={[0, -0.17, 0.1]} {...makeHandlers('laptop', 'developer', 'Developer Journey')}>
        {/* Base */}
        <mesh castShadow>
          <boxGeometry args={[1.05, 0.03, 0.7]} />
          <meshStandardMaterial
            color={hovered === 'laptop' ? '#c6a77b' : '#2a2b2e'}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        {/* Screen */}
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
              emissiveIntensity={hovered === 'laptop' ? 0.35 : 0.12}
            />
          </mesh>
        </group>
        {hovered === 'laptop' && (
          <Html position={[0, 0.85, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Laptop · Open Projects
            </div>
          </Html>
        )}
      </group>

      {/* 2. Framed Portrait (Actual User Portrait) -> Documentary */}
      <group
        position={[-1.35, 0.16, -0.32]}
        rotation={[0, 0.28, 0]}
        {...makeHandlers('portrait', 'people', 'Personal Documentary')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.64, 0.78, 0.04]} />
          <meshStandardMaterial
            color={hovered === 'portrait' ? '#c6a77b' : '#3a2b1f'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[0.54, 0.68]} />
          <meshStandardMaterial map={portraitTex} roughness={0.4} />
        </mesh>
        {hovered === 'portrait' && (
          <Html position={[0, 0.55, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Portrait · People &amp; Story
            </div>
          </Html>
        )}
      </group>

      {/* 3. Books & Graduation Study Stack -> Education */}
      <group
        position={[1.38, -0.1, 0.12]}
        rotation={[0, -0.18, 0]}
        {...makeHandlers('books', 'education-career', 'Education & Career')}
      >
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.58, 0.09, 0.42]} />
          <meshStandardMaterial color={hovered === 'books' ? '#c6a77b' : '#2f3d44'} roughness={0.75} />
        </mesh>
        <mesh position={[0.02, 0.085, -0.02]} rotation={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.54, 0.08, 0.38]} />
          <meshStandardMaterial color="#5b3a2e" roughness={0.75} />
        </mesh>
        <mesh position={[-0.01, 0.165, 0.01]} rotation={[0, -0.08, 0]} castShadow>
          <boxGeometry args={[0.5, 0.07, 0.36]} />
          <meshStandardMaterial color="#c6a77b" roughness={0.65} />
        </mesh>
        {hovered === 'books' && (
          <Html position={[0, 0.4, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Books · Education &amp; Career
            </div>
          </Html>
        )}
      </group>

      {/* 4. Wall Calendar (2026) -> Timeline */}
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
              2026 Calendar · Open Timeline
            </div>
          </Html>
        )}
      </group>

      {/* 5. Event Posters -> College Events */}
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
              Event Posters · January 2026
            </div>
          </Html>
        )}
      </group>

      {/* 6. Achievement Frame -> Time Capsule */}
      <group
        position={[1.38, 1.32, -1.3]}
        {...makeHandlers('certificate', 'capsule', 'Digital Time Capsule')}
      >
        <mesh>
          <boxGeometry args={[0.78, 0.62, 0.03]} />
          <meshStandardMaterial
            color={hovered === 'certificate' ? '#c6a77b' : '#3d2e20'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.66, 0.5]} />
          <meshStandardMaterial color="#f5f1ea" roughness={0.8} />
        </mesh>
        {hovered === 'certificate' && (
          <Html position={[0, 0.48, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#151515]/95 border border-[#C6A77B]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              Archive Frame · Time Capsule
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
