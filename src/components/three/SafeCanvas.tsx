import React, { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useIsMobile, useWebGLSupport } from '../../hooks/useDeviceCapability';

interface SafeCanvasProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  fallback?: React.ReactNode;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const DefaultFallback: React.FC = () => (
  <div className="absolute inset-0 volumetric-blue opacity-70 pointer-events-none" />
);

export const SafeCanvas: React.FC<SafeCanvasProps> = ({
  children,
  cameraPosition = [0, 0, 7],
  fov = 45,
  className = 'absolute inset-0 h-full w-full',
  fallback = <DefaultFallback />,
}) => {
  const webglSupported = useWebGLSupport();
  const isMobile = useIsMobile();

  if (!webglSupported) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className={className}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            alpha: true,
          }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
