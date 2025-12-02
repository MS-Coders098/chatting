import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Form from './Form';

const Landing = () => {
    const [loadingPercent, setLoadingPercent] = useState(0);
    const loadingRef = useRef({ value: 0 });
    const loaderRef = useRef(null);
    const landingRef = useRef(null);

    useGSAP(() => {
        gsap.set(landingRef.current, { clipPath: 'inset(0% 0% 100% 0%)' });

        gsap.to(loadingRef.current, {
            duration: 5,
            value: 100,
            onUpdate: () => {
                setLoadingPercent(Math.round(loadingRef.current.value));
            },
            onComplete: () => {
                gsap.to(landingRef.current, {
                    duration: 1,
                    clipPath: 'inset(0% 0% 0% 0%)'
                });

            }
        });
    }, []);

    return (
        <div className="w-full h-screen relative">

            <div ref={loaderRef} id='loader' className='flex absolute justify-center items-center w-full h-full'>
                <h1 className="text-3xl">{loadingPercent}%</h1>
            </div>

            <div ref={landingRef} id='landing' className='w-full tall:flex-col flex absolute h-full bg-[url("https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-center bg-cover'>
                <div id="text" className="w-1/2 tall:w-full h-full flex flex-col justify-center items-start p-8 bg-black/30">
                    <h1 className="text-4xl sm:text-2xl tracking-tighter text-white font-bold mb-4">
                        Welcome to Your Personal AI Companion
                    </h1>
                    <p className="text-lg sm:text-sm  tracking-tight text-gray-300 leading-relaxed">
                        Experience seamless conversations powered by cutting-edge AI technology.
                        Whether you need assistance, creative ideas, or just a friendly chat,
                        our AI agent is here to make your interactions smarter, faster, and more enjoyable.
                    </p>
                    <p className="text-lg sm:text-sm  tracking-tight text-gray-300 leading-relaxed mt-4">
                        Start your journey into the future of communication. Connect, interact, and
                        explore limitless possibilities with our intelligent chat platform.
                    </p>
                </div>

                <div id='form' className='w-1/2 tall:w-full h-full flex flex-col justify-center'>
                    <Form />
                </div>
            </div>

        </div>
    );
};

export default Landing;
