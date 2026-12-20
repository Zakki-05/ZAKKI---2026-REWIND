import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, useTexture } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import gsap from 'gsap';
import * as THREE from 'three';

import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import eventIcBuzzImg from '../../assets/images/event-icbuzz-26.jpg';
import eventIgniteImg from '../../assets/images/event-ignite-2k26.jpg';
import eventDreamItImg from '../../assets/images/event-dream-it-26.jpg';
import officeBehindImg from '../../assets/images/office-behind.jpg';
import campusSunsetImg from '../../assets/images/campus-sunset.jpg';
import { useIsMobile } from '../../hooks/useDeviceCapability';

export type RoomObjectId =
  | 'study-desk'
  | 'laptop'
  | 'college-photos'
  | 'bookshelf'
  | 'wall-calendar'
  | 'office-photo'
  | 'personal-diary'
  | 'window';

interface CameraPreset {
  pos: [number, number, number];
  target: [number, number, number];
}

export const ENTRANCE_CAMERA: CameraPreset = {
  pos: [2.7, 1.65, 4.35],
  target: [-0.25, 0.72, -0.45],
};

const OBJECT_CAMERAS: Record<RoomObjectId, CameraPreset> = {
  'study-desk': { pos: [0.4, 1.25, 2.1], target: [0, 0.55, -0.2] },
  laptop: { pos: [-0.15, 1.08, 1.25], target: [-0.15, 0.78, -0.25] },
  'college-photos': { pos: [-0.1, 1.55, 1.35], target: [-0.1, 1.55, -1.45] },
  bookshelf: { pos: [1.3, 1.35, 1.45], target: [2.35, 1.15, -1.1] },
  'wall-calendar': { pos: [-1.45, 1.52, 1.25], target: [-1.55, 1.52, -1.45] },
  'office-photo': { pos: [0.95, 1.18, 1.35], target: [0.92, 0.92, -0.55] },
  'personal-diary': { pos: [0.58, 1.15, 1.15], target: [0.55, 0.68, 0.08] },
  window: { pos: [-1.25, 1.45, 1.55], target: [-3.3, 1.35, -0.25] },
};

interface RoomSceneProps {
  selectedObject: RoomObjectId | null;
  onSelectObject: (id: RoomObjectId) => void;
}

function createWoodPlankTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#3b281b';
  ctx.fillRect(0, 0, 512, 512);
  const plankH = 64;
  for (let y = 0; y < 512; y += plankH) {
    const tone = (Math.random() - 0.5) * 14;
    ctx.fillStyle = `rgb(${58 + tone}, ${39 + tone * 0.7}, ${26 + tone * 0.5})`;
    ctx.fillRect(0, y, 512, plankH - 2);
    ctx.fillStyle = '#1d130c';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
    for (let g = 0; g < 18; g++) {
      ctx.fillStyle = 'rgba(20, 12, 7, 0.16)';
      ctx.fillRect(0, y + Math.random() * (plankH - 4), 512, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFurnitureWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#4e3523';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const s = 0.88 + Math.sin(y * 0.09) * 0.08 + (Math.random() - 0.5) * 0.06;
    ctx.fillStyle = `rgba(${Math.round(52 * s)}, ${Math.round(33 * s)}, ${Math.round(20 * s)}, 0.4)`;
    ctx.fillRect(0, y, 512, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlasterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#191816';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const v = 20 + Math.random() * 14;
    ctx.fillStyle = `rgba(${v}, ${v - 1}, ${v - 2}, 0.25)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCalendarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ede6da';
  ctx.fillRect(0, 0, 256, 320);
  ctx.fillStyle = '#8b1e1e';
  ctx.fillRect(0, 0, 256, 72);
  ctx.fillStyle = '#f5f1ea';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('2026', 128, 48);
  ctx.fillStyle = '#332f2a';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('MONTHLY ARCHIVE', 128, 98);
  ctx.fillStyle = '#b4aa9c';
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      ctx.fillRect(28 + c * 30, 122 + r * 32, 18, 15);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIdeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0c0f16';
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = '#131722';
  ctx.fillRect(0, 0, 108, 320);
  ctx.fillStyle = '#1a202e';
  ctx.fillRect(0, 0, 512, 24);
  const palette = ['#c6a77b', '#60a5fa', '#94a3b8', '#e2e8f0', '#b91c1c'];
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(126 + (i % 3) * 18, 42 + i * 18, 85 + ((i * 47) % 210), 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const RoomScene: React.FC<RoomSceneProps> = ({ selectedObject, onSelectObject }) => {
  const [hovered, setHovered] = useState<RoomObjectId | null>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const rainRef = useRef<THREE.Points>(null);
  const { camera } = useThree();
  const isMobile = useIsMobile();

  const [portraitTex, icbuzzTex, igniteTex, dreamItTex, officeTex, campusTex] = useTexture([
    zakkiPortrait,
    eventIcBuzzImg,
    eventIgniteImg,
    eventDreamItImg,
    officeBehindImg,
    campusSunsetImg,
  ]);

  const { floorTex, woodTex, plasterTex, calendarTex, ideTex } = useMemo(
    () => ({
      floorTex: createWoodPlankTexture(),
      woodTex: createFurnitureWoodTexture(),
      plasterTex: createPlasterTexture(),
      calendarTex: createCalendarTexture(),
      ideTex: createIdeTexture(),
    }),
    []
  );

  // Subtle rain streaks outside the window
  const rainCount = isMobile ? 60 : 150;
  const rainGeo = useMemo(() => {
    const pos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      pos[i * 3] = -3.85 - Math.random() * 0.9;
      pos[i * 3 + 1] = Math.random() * 3.2;
      pos[i * 3 + 2] = -1.6 + Math.random() * 2.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [rainCount]);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      woodTex.dispose();
      plasterTex.dispose();
      calendarTex.dispose();
      ideTex.dispose();
      rainGeo.dispose();
    };
  }, [floorTex, woodTex, plasterTex, calendarTex, ideTex, rainGeo]);

  // GSAP Camera transition when selecting or returning to entrance
  useEffect(() => {
    const preset = selectedObject ? OBJECT_CAMERAS[selectedObject] : ENTRANCE_CAMERA;
    gsap.to(camera.position, {
      x: preset.pos[0],
      y: preset.pos[1],
      z: preset.pos[2],
      duration: 0.95,
      ease: 'power3.inOut',
    });
    if (controlsRef.current) {
      gsap.to(controlsRef.current.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 0.95,
        ease: 'power3.inOut',
      });
    }
  }, [selectedObject, camera]);

  useFrame((_, delta) => {
    if (rainRef.current) {
      const attr = rainRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < rainCount; i++) {
        let y = attr.getY(i) - delta * 3.8;
        if (y < 0) y = 3.2;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }
  });

  const makeInteractive = (id: RoomObjectId) => ({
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
      onSelectObject(id);
    },
  });

  const LABELS: Record<RoomObjectId, string> = {
    'study-desk': 'Study Desk · Development Journey',
    laptop: 'Laptop · Projects & GitHub',
    'college-photos': 'College Photographs · Education',
    bookshelf: 'Bookshelf · Academic Journey',
    'wall-calendar': 'Wall Calendar · 2026 Timeline',
    'office-photo': 'Office Photograph · Colan Infotech',
    'personal-diary': 'Personal Diary · Reflections',
    window: 'Window · 2027 Transition',
  };

  return (
    <>
      <color attach="background" args={['#07080c']} />
      <fog attach="fog" args={['#07080c', 8, 19]} />

      {/* Cinematic Nighttime Lighting: Moonlight + Warm Desk Lamp + Soft Bounce */}
      <ambientLight intensity={0.28} color="#cfd9e8" />
      <directionalLight
        position={[-5.2, 4.2, 1.5]}
        intensity={1.35}
        color="#8fb1db"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      {/* Warm Desk Lamp Spot */}
      <spotLight
        position={[-1.08, 1.32, -0.32]}
        angle={0.85}
        penumbra={0.9}
        intensity={5.2}
        color="#f2c482"
        castShadow={!isMobile}
      />
      {/* Soft warm room fill */}
      <pointLight position={[1.8, 2.2, 2.4]} intensity={1.1} color="#e6ccb0" />

      <OrbitControls
        ref={controlsRef}
        target={ENTRANCE_CAMERA.target}
        enablePan={false}
        minDistance={1.1}
        maxDistance={6.6}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.08}
        minAzimuthAngle={-Math.PI / 2.5}
        maxAzimuthAngle={Math.PI / 2.2}
        enableDamping
        dampingFactor={0.06}
      />

      {/* ARCHITECTURAL ROOM SHELL */}
      {/* Hardwood Floor */}
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 8]} />
        <meshStandardMaterial map={floorTex} roughness={0.55} metalness={0.04} />
      </mesh>

      {/* Back Wall + Skirting */}
      <mesh position={[0, 1.8, -1.65]} receiveShadow>
        <planeGeometry args={[9, 3.6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.06, -1.63]}>
        <boxGeometry args={[9, 0.12, 0.04]} />
        <meshStandardMaterial color="#11100f" roughness={0.75} />
      </mesh>

      {/* Left Wall with Recessed Window Opening */}
      <mesh position={[-3.45, 1.8, -1.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1.4, 3.6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[-3.45, 1.8, 1.9]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[2.2, 3.6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[-3.45, 2.95, 0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[2.2, 1.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[-3.45, 0.35, 0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[2.2, 0.7]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>

      {/* Rain outside window */}
      <points ref={rainRef} geometry={rainGeo}>
        <pointsMaterial color="#a5bfd9" size={0.025} transparent opacity={0.45} depthWrite={false} />
      </points>

      {/* LARGE WINDOW WITH GLASS REFLECTIONS & CURTAINS -> 2027 Transition */}
      <group position={[-3.42, 1.5, 0.2]} rotation={[0, Math.PI / 2, 0]} {...makeInteractive('window')}>
        {/* Window Frame */}
        <mesh>
          <boxGeometry args={[2.1, 1.65, 0.08]} />
          <meshStandardMaterial color={hovered === 'window' ? '#c6a77b' : '#1b1917'} roughness={0.6} />
        </mesh>
        {/* Night Sky Outside */}
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[2.4, 1.9]} />
          <meshBasicMaterial color="#0b1220" />
        </mesh>
        {/* Reflective Glass Pane */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.95, 1.5]} />
          <meshPhysicalMaterial
            color="#9bb6d6"
            transmission={0.82}
            roughness={0.08}
            ior={1.5}
            reflectivity={0.9}
            transparent
            opacity={0.38}
          />
        </mesh>
        {/* Mullions */}
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.04, 1.52, 0.03]} />
          <meshStandardMaterial color="#181615" roughness={0.6} />
        </mesh>
        {/* Realistic Draped Curtains (Left & Right) */}
        {[-1.12, 1.12].map((cx, idx) => (
          <group key={idx} position={[cx, -0.22, 0.08]}>
            {[0, 1, 2].map((fold) => (
              <mesh key={fold} position={[(fold - 1) * 0.11, 0, (fold % 2) * 0.02]} castShadow>
                <cylinderGeometry args={[0.065, 0.075, 2.35, 12]} />
                <meshStandardMaterial color="#272421" roughness={0.94} />
              </mesh>
            ))}
          </group>
        ))}
        {hovered === 'window' && (
          <Html position={[0, 1.0, 0.1]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS.window}
            </div>
          </Html>
        )}
      </group>

      {/* BED WITH REALISTIC FABRIC MATERIALS (Back-Left/Center-Left area) */}
      <group position={[-2.15, 0, -0.78]}>
        {/* Wooden Bed Frame & Headboard */}
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.24, 1.6]} />
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.58, -0.76]} castShadow>
          <boxGeometry args={[1.68, 0.72, 0.08]} />
          <meshStandardMaterial color="#252220" roughness={0.88} />
        </mesh>
        {/* Mattress & Duvet */}
        <mesh position={[0, 0.36, 0.04]} castShadow receiveShadow>
          <boxGeometry args={[1.55, 0.18, 1.48]} />
          <meshStandardMaterial color="#cfc8bc" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.38, 0.22]} castShadow receiveShadow>
          <boxGeometry args={[1.58, 0.19, 1.12]} />
          <meshStandardMaterial color="#2c2926" roughness={0.95} />
        </mesh>
        {/* Pillows */}
        {[-0.38, 0.38].map((px, i) => (
          <mesh key={i} position={[px, 0.5, -0.52]} rotation={[0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.56, 0.12, 0.34]} />
            <meshStandardMaterial color="#dcd5c9" roughness={0.92} />
          </mesh>
        ))}
      </group>

      {/* WOODEN STUDY DESK -> Professional Development Journey */}
      <group position={[0.1, 0, -0.42]}>
        {/* Tabletop */}
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow {...makeInteractive('study-desk')}>
          <boxGeometry args={[2.1, 0.06, 0.96]} />
          <meshStandardMaterial
            map={woodTex}
            color={hovered === 'study-desk' ? '#d4b487' : '#ffffff'}
            roughness={0.55}
            metalness={0.05}
          />
        </mesh>
        {/* Drawer Cabinet on Right */}
        <mesh position={[0.74, 0.37, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.7, 0.86]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
        {/* Matte Metal Frame Legs */}
        {[-0.95, 0.95].map((lx, i) => (
          <mesh key={i} position={[lx, 0.36, 0]} castShadow>
            <boxGeometry args={[0.05, 0.72, 0.84]} />
            <meshStandardMaterial color="#18181b" metalness={0.45} roughness={0.5} />
          </mesh>
        ))}
        {hovered === 'study-desk' && (
          <Html position={[0, 0.95, 0.4]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS['study-desk']}
            </div>
          </Html>
        )}
      </group>

      {/* ERGONOMIC OFFICE CHAIR */}
      <group position={[0.05, 0, 0.42]} rotation={[0, 0.18, 0]}>
        {/* Base */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.28, 0.32, 0.04, 5]} />
          <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.38, 12]} />
          <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Cushion Seat */}
        <mesh position={[0, 0.46, 0]} castShadow>
          <boxGeometry args={[0.52, 0.08, 0.5]} />
          <meshStandardMaterial color="#1f1e1d" roughness={0.85} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.82, 0.23]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.48, 0.64, 0.07]} />
          <meshStandardMaterial color="#1c1b1a" roughness={0.85} />
        </mesh>
      </group>

      {/* REALISTIC DESK LAMP */}
      <group position={[-0.78, 0.77, -0.68]}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.12, 0.03, 20]} />
          <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.25, 0]} rotation={[0, 0, -0.15]}>
          <cylinderGeometry args={[0.015, 0.015, 0.5, 10]} />
          <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.08, 0.48, 0.06]} rotation={[0.35, 0, -0.5]}>
          <coneGeometry args={[0.12, 0.17, 18]} />
          <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>

      {/* LAPTOP -> Actual Development Projects, Screenshots & GitHub */}
      <group position={[-0.12, 0.78, -0.45]} {...makeInteractive('laptop')}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.018, 0.38]} />
          <meshStandardMaterial
            color={hovered === 'laptop' ? '#c6a77b' : '#27272a'}
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>
        <group position={[0, 0.18, -0.18]} rotation={[-0.2, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.36, 0.014]} />
            <meshStandardMaterial color="#18181b" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.009]}>
            <planeGeometry args={[0.52, 0.32]} />
            <meshBasicMaterial map={ideTex} />
          </mesh>
        </group>
        {hovered === 'laptop' && (
          <Html position={[0, 0.48, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS.laptop}
            </div>
          </Html>
        )}
      </group>

      {/* PERSONAL DIARY -> Personal Reflections */}
      <group
        position={[0.45, 0.785, -0.22]}
        rotation={[0, -0.22, 0]}
        {...makeInteractive('personal-diary')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.025, 0.32]} />
          <meshStandardMaterial
            color={hovered === 'personal-diary' ? '#c6a77b' : '#2c221d'}
            roughness={0.8}
          />
        </mesh>
        <mesh position={[0.04, 0.02, 0.02]} rotation={[0, 0.4, Math.PI / 2]}>
          <cylinderGeometry args={[0.006, 0.006, 0.18, 8]} />
          <meshStandardMaterial color="#c6a77b" metalness={0.7} roughness={0.3} />
        </mesh>
        {hovered === 'personal-diary' && (
          <Html position={[0, 0.22, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS['personal-diary']}
            </div>
          </Html>
        )}
      </group>

      {/* OFFICE PHOTOGRAPH (Framed on Desk) -> Professional Experience */}
      <group
        position={[0.76, 0.94, -0.68]}
        rotation={[0, -0.35, 0]}
        {...makeInteractive('office-photo')}
      >
        <mesh castShadow>
          <boxGeometry args={[0.36, 0.28, 0.025]} />
          <meshStandardMaterial
            color={hovered === 'office-photo' ? '#c6a77b' : '#2a2018'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.31, 0.23]} />
          <meshBasicMaterial map={officeTex} />
        </mesh>
        {hovered === 'office-photo' && (
          <Html position={[0, 0.25, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS['office-photo']}
            </div>
          </Html>
        )}
      </group>

      {/* BOOKSHELF -> Academic Journey */}
      <group position={[2.25, 0, -1.25]} rotation={[0, -0.25, 0]} {...makeInteractive('bookshelf')}>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 2.1, 0.36]} />
          <meshStandardMaterial
            map={woodTex}
            color={hovered === 'bookshelf' ? '#d4b487' : '#ffffff'}
            roughness={0.65}
          />
        </mesh>
        {[0.45, 1.05, 1.62].map((sy, row) => (
          <group key={row} position={[0, sy, 0.04]}>
            {[-0.32, -0.14, 0.05, 0.24].map((bx, col) => (
              <mesh key={col} position={[bx, 0.14, 0]} castShadow>
                <boxGeometry args={[0.09, 0.24 + ((col + row) % 3) * 0.03, 0.22]} />
                <meshStandardMaterial
                  color={['#2c3a40', '#5a382c', '#3c3934', '#7f2424'][(col + row) % 4]}
                  roughness={0.78}
                />
              </mesh>
            ))}
          </group>
        ))}
        {hovered === 'bookshelf' && (
          <Html position={[0, 2.3, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS.bookshelf}
            </div>
          </Html>
        )}
      </group>

      {/* WALL CALENDAR (2026) -> 2026 Monthly Timeline */}
      <group position={[-1.45, 1.56, -1.62]} {...makeInteractive('wall-calendar')}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.68, 0.025]} />
          <meshStandardMaterial color={hovered === 'wall-calendar' ? '#c6a77b' : '#26211c'} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.5, 0.62]} />
          <meshBasicMaterial map={calendarTex} />
        </mesh>
        {hovered === 'wall-calendar' && (
          <Html position={[0, 0.45, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS['wall-calendar']}
            </div>
          </Html>
        )}
      </group>

      {/* COLLEGE & PERSONAL PHOTOGRAPHS (Wall Frames) -> Education & Event Memories */}
      <group position={[0.05, 1.58, -1.62]} {...makeInteractive('college-photos')}>
        {/* Campus Collage Frame */}
        <mesh position={[-0.78, 0, 0]} castShadow>
          <boxGeometry args={[0.68, 0.46, 0.025]} />
          <meshStandardMaterial color={hovered === 'college-photos' ? '#c6a77b' : '#26211c'} roughness={0.6} />
        </mesh>
        <mesh position={[-0.78, 0, 0.015]}>
          <planeGeometry args={[0.62, 0.4]} />
          <meshBasicMaterial map={campusTex} />
        </mesh>

        {/* Portrait Frame */}
        <mesh position={[-0.12, 0.04, 0]} castShadow>
          <boxGeometry args={[0.42, 0.52, 0.025]} />
          <meshStandardMaterial color="#26211c" roughness={0.6} />
        </mesh>
        <mesh position={[-0.12, 0.04, 0.015]}>
          <planeGeometry args={[0.36, 0.46]} />
          <meshBasicMaterial map={portraitTex} />
        </mesh>

        {/* Event Photos */}
        <mesh position={[0.45, 0.14, 0]} castShadow>
          <boxGeometry args={[0.44, 0.34, 0.025]} />
          <meshStandardMaterial color="#26211c" roughness={0.6} />
        </mesh>
        <mesh position={[0.45, 0.14, 0.015]}>
          <planeGeometry args={[0.38, 0.28]} />
          <meshBasicMaterial map={igniteTex} />
        </mesh>

        <mesh position={[0.45, -0.26, 0]} castShadow>
          <boxGeometry args={[0.44, 0.32, 0.025]} />
          <meshStandardMaterial color="#26211c" roughness={0.6} />
        </mesh>
        <mesh position={[0.45, -0.26, 0.015]}>
          <planeGeometry args={[0.38, 0.26]} />
          <meshBasicMaterial map={icbuzzTex} />
        </mesh>

        <mesh position={[0.98, -0.05, 0]} castShadow>
          <boxGeometry args={[0.46, 0.32, 0.025]} />
          <meshStandardMaterial color="#26211c" roughness={0.6} />
        </mesh>
        <mesh position={[0.98, -0.05, 0.015]}>
          <planeGeometry args={[0.4, 0.26]} />
          <meshBasicMaterial map={dreamItTex} />
        </mesh>

        {hovered === 'college-photos' && (
          <Html position={[0.1, 0.45, 0]} center>
            <div className="whitespace-nowrap rounded-full bg-[#141414]/95 border border-[#C6A77B]/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA]">
              {LABELS['college-photos']}
            </div>
          </Html>
        )}
      </group>

      {!isMobile && (
        <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={9} blur={2.4} far={3} />
      )}
    </>
  );
};
