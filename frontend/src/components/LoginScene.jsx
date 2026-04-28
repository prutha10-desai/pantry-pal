import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Html, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

const Ingredient = ({ position, color, label, shape, recipe, ...props }) => {
  const mesh = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (mesh.current) {
        mesh.current.rotation.x += 0.01;
        mesh.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <group position={position} 
            onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
            onPointerOut={() => { document.body.style.cursor = 'auto'; setHover(false); }}
        >
            <mesh ref={mesh} scale={hovered ? 1.2 : 1}>
                {shape === 'sphere' && <sphereGeometry args={[0.5, 32, 32]} />}
                {shape === 'box' && <boxGeometry args={[0.7, 0.7, 0.7]} />}
                {shape === 'capsule' && <capsuleGeometry args={[0.3, 0.7, 4, 8]} />}
                <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
            </mesh>
            
            {hovered && (
                <Html distanceFactor={10}>
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-xl text-xs font-semibold whitespace-nowrap pointer-events-none transform -translate-y-full -translate-x-1/2 -mt-4">
                        <div className="text-primary-dark">{label}</div>
                        <div className="text-gray-500 font-normal">Try: {recipe}</div>
                    </div>
                </Html>
            )}
        </group>
    </Float>
  );
};

const LoginScene = () => {
    // Tomato, Onion, Egg, Cheese, Avocado, Mushroom
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        
        <Ingredient position={[-1.5, 1.5, 0]} color="#ef4444" label="Tomato" recipe="Tomato Pasta" shape="sphere" /> {/* Tomato */}
        <Ingredient position={[1.5, 1, 0]} color="#fbbf24" label="Cheese" recipe="Cheese Omelette" shape="box"  /> {/* Cheese - Box */}
        <Ingredient position={[-1, -1.5, 1]} color="#fef3c7" label="Egg" recipe="Egg Fried Rice" shape="capsule" /> {/* Egg - Ovalish */}
        <Ingredient position={[2, -1.5, -1]} color="#15803d" label="Avocado" recipe="Avocado Toast" shape="sphere" /> {/* Avocado */}
        <Ingredient position={[0, 0, 2]} color="#b91c1c" label="Onion" recipe="Caramelized Onions" shape="sphere" /> {/* Onion - Red Onion */} 
        <Ingredient position={[-2.5, -0.5, -2]} color="#d6d3d1" label="Mushroom" recipe="Mushroom Risotto" shape="sphere" /> {/* Mushroom */}

        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default LoginScene;
