import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";

function AnimatedSphere() {
  const meshRef = useRef();

  useFrame(({ mouse }) => {
    if (!meshRef.current) return;

    const scrollY = window.scrollY;

    meshRef.current.rotation.y = scrollY * 0.002 + mouse.x * 0.5;
    meshRef.current.rotation.x = scrollY * 0.001 + mouse.y * 0.3;

    meshRef.current.position.x = mouse.x * 0.5;
    meshRef.current.position.y = -scrollY * 0.002 + mouse.y * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.8}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.4, 128, 128]} />
        <MeshDistortMaterial
          color="#7C3AED"
          distort={0.35}
          speed={2}
          roughness={0}
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 2, 3]} intensity={2} />
      <AnimatedSphere />
    </Canvas>
  );
}