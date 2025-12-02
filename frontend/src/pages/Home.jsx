import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../store/actions/userAction';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import HomeText from '../components/HomeText';

const Island = ({ isRotating, setisRotating, setcurrentStage }) => {
    const model = useGLTF('/model/city.glb');
    const islandRef = React.useRef(null);
    const lastX = React.useRef(0);
    const rotationSpeed = React.useRef(0);
    const dampingFactor = 0.95;
    const { gl, viewport } = useThree()

    const handlePointerDown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setisRotating(true);

        const clientX = e.clientX;

        lastX.current = clientX;
    };

    const handlePointerUp = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setisRotating(false);
    };

    const handlePointerMove = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isRotating) {
            const clientX = e.clientX;
            const delta = (clientX - lastX.current) / viewport.width;
            islandRef.current.rotation.y += delta * 0.01 * Math.PI;
            lastX.current = clientX;
            rotationSpeed.current = delta * 0.01 * Math.PI;
        }
    };

    useEffect(() => {
        gl.domElement.addEventListener('pointerdown', handlePointerDown);
        gl.domElement.addEventListener('pointerup', handlePointerUp);
        gl.domElement.addEventListener('pointermove', handlePointerMove);

        return () => {
            gl.domElement.removeEventListener('pointerdown', handlePointerDown);
            gl.domElement.removeEventListener('pointerup', handlePointerUp);
            gl.domElement.removeEventListener('pointermove', handlePointerMove);
        };
    
    }, [gl, handlePointerDown, handlePointerUp, handlePointerMove]);

    useFrame((_, delta) => {
        if (!isRotating) {
            rotationSpeed.current *= dampingFactor;

            if (Math.abs(rotationSpeed.current) < 0.0001) {
                rotationSpeed.current = 0;
            }        
            
            islandRef.current.rotation.y += rotationSpeed.current;
        }
        else {
            const rotation = islandRef.current.rotation.y;

            const normalizedRotation = ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
            switch (true) {
                case normalizedRotation >= 4.18 && normalizedRotation <= 4.82:
                  setcurrentStage(3);
                  break;
                case normalizedRotation >= 2.4 && normalizedRotation <= 2.9:
                  setcurrentStage(2);
                  break;
                case normalizedRotation >= 0 && normalizedRotation <= 0.57:
                    setcurrentStage(1);
                    break;
                default:
                  setcurrentStage(null);
              }
        }
    });

    return (
        <mesh ref={islandRef}>
            <primitive
                scale={0.008} // Adjusted scale for better visibility
                position={[0, -1, 0]} // Lowered position slightly
                rotation={[0, 0.4, 0]} // Added slight rotation for perspective
                object={model.scene}
            />
        </mesh>
    );
};

const Sky = ({ isRotating }) => {
    const model = useGLTF('/model/sky.glb');
    const skyRef = React.useRef(null);

    useFrame((_, delta) => {
        if (isRotating) {
            gsap.to(skyRef.current.rotation, {
                y: skyRef.current.rotation.y + 0.05,
                duration: 0.1,
                ease: 'power2.inOut',
            });
        }
    });

    return (
        <mesh ref={skyRef} className="w-full h-screen">
            <primitive
                scale={[0.0008, 0.0008, 0.0008]}
                position={[0, 0, 0]} 
                rotation={[0, 5, 0]} 
                object={model.scene}
            />
        </mesh>
    )
}

const Home = () => {
    const { token } = useSelector(state => state.userSlice);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isRotating, setisRotating] = useState(false);
    const [currentStage, setcurrentStage] = useState(1);

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate('/');
    };


    return (
        <section className="w-full h-screen bg-white relative">

            <nav className='absolute z-[3] top-24 left-1/2 -translate-x-1/2'>
                {currentStage && <HomeText currentStage={currentStage} />}
            </nav>

            <Canvas
                className={`w-full h-full absolute ${isRotating ? 'cursor-grabbing' : 'cursor-grab'}`}
                camera={{
                    position: [5, 5, 10],
                    fov: 50,
                    near: 0.1,
                    far: 1000,
                }}
            >
                <ambientLight intensity={2} />
                <pointLight position={[10, 10, 10]} />
                <pointLight position={[-10, -10, -10]} />
                <directionalLight position={[3, 2, 1]} intensity={5} />

                <Sky isRotating={isRotating} />
                <Island
                    isRotating={isRotating}
                    setisRotating={setisRotating}
                    setcurrentStage={setcurrentStage}
                />
            </Canvas>
        </section>
    );
};

export default Home;
