import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile } from '../../hooks/useDeviceCapability';

export const OpeningScene: React.FC = () => {
  const dustRef = useRef<THREE.Points>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? 120 : 280;

  const { geometry } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { geometry: geo };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    // Slow documentary camera push forward
    const t = state.clock.elapsedTime;
    const targetZ = 6.5 - Math.min(1.6, t * 0.045);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 0.8);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.18,
      delta * 1.2
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.1,
      delta * 1.2
    );
    state.camera.lookAt(0, 0, 0);

    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.015;
      dustRef.current.position.y = Math.sin(t * 0.18) * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} color="#f5e6cc" />
      <directionalLight position={[4, 5, 3]} intensity={1.2} color="#c6a77b" />
      <points ref={dustRef} geometry={geometry}>
        <pointsMaterial
          color="#e8d5b5"
          size={0.032}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
