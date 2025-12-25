import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";

function Cube() {
  const ref = useRef();
  const { viewport } = useThree();

  // Responsive scale
  const scale = viewport.width < 5 ? 1.2 : 1.6;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Rotate
    ref.current.rotation.x += delta * 0.8;
    ref.current.rotation.y += delta;

    // Move (center to around)
    ref.current.position.x = Math.sin(t) * 0.4;
    ref.current.position.y = Math.cos(t) * 0.25;
  });

  return (
    <mesh ref={ref} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function App() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ width: "100vw", height: "100vh" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} />

      <OrbitControls enableDamping dampingFactor={0.1} />

      <Cube />
    </Canvas>
  );
}
