import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

const FloatingBox = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = time * 0.3;
            meshRef.current.rotation.y = time * 0.2;
            meshRef.current.position.y = Math.sin(time * 0.5) * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef}>
                <boxGeometry args={[2, 2, 2]} />
                <meshStandardMaterial
                    color="#0ea5e9"
                    metalness={0.8}
                    roughness={0.2}
                    emissive="#0ea5e9"
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    );
};

const Particles = () => {
    const particlesRef = useRef();
    const count = 1000;

    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
    }

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (particlesRef.current) {
            particlesRef.current.rotation.y = time * 0.05;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color="#38bdf8"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
};

const Scene = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#0ea5e9" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#38bdf8" />
            <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} />

            <FloatingBox />
            <Particles />
            <Environment preset="city" />

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 3}
                maxPolarAngle={Math.PI / 1.5}
                autoRotate
                autoRotateSpeed={0.5}
            />

            <EffectComposer>
                <Bloom intensity={1.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
            </EffectComposer>
        </>
    );
};

const Hero3D = () => {
    return (
        <div className="w-full h-full" style={{ cursor: 'pointer' }}>
            <Canvas
                camera={{ position: [0, 0, 8], fov: 45 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
            >
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Hero3D;
