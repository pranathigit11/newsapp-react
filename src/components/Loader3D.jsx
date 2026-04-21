import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Icosahedron } from '@react-three/drei';

/**
 * Spinning3DLoader — A rotating icosahedron used as a premium loading indicator
 */
function SpinningShape() {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.8;
      meshRef.current.rotation.y = clock.getElapsedTime() * 1.2;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 1]}>
      <MeshDistortMaterial
        color="#6c63ff"
        distort={0.4}
        speed={2}
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.8}
      />
    </Icosahedron>
  );
}

/**
 * Loader3D — 3D loading screen with spinning icosahedron
 */
const Loader3D = ({ text = 'Loading...' }) => {
  return (
    <div className="page-loader" role="status" aria-label="Loading content">
      <div style={{ width: 80, height: 80 }}>
        <Canvas
          camera={{ position: [0, 0, 3] }}
          dpr={[1, 1.5]}
          gl={{ alpha: true }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#6c63ff" />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#e942f5" />
          <SpinningShape />
        </Canvas>
      </div>
      <p className="page-loader__text">{text}</p>
    </div>
  );
};

export default Loader3D;
