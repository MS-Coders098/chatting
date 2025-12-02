import React, { useEffect } from 'react'
import './index.css'
import { AnimatePresence } from 'framer-motion'
import AnimatedRoutes from './AnimatedRoutes'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import LandingAuth from './pages/LandingAuth'
import Home from './pages/Home'
import { useSelector } from 'react-redux'
import AIChat from './pages/AIChat'
import UserChats from './pages/UserChats'
import About from './pages/About'

const App = () => {
    const { token } = useSelector(state => state.userSlice);
    const location = useLocation()


    // useEffect(() => {
    //     const removeTokenAfter30Days = () => {
    //         const thirtyDaysFromNow = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    //         setTimeout(() => localStorage.removeItem('token'), thirtyDaysFromNow.getTime() - Date.now());
    //     }

    //     if (token) removeTokenAfter30Days();

    //     return () => clearTimeout(removeTokenAfter30Days);
    // }, [token]);
    
    return (
        <main className='w-full min-h-screen '>
            <AnimatePresence mode='wait'>
                <Routes location={location} key={location.pathname}>

                    <Route path="/" element={
                        <AnimatedRoutes>
                            <LandingAuth />
                        </AnimatedRoutes>
                    } />

                    <Route path="/home" element={
                        <AnimatedRoutes>
                            {token ? <Home /> : <Navigate to="/" state={{ error: "you must be logged in before accessing this page" }} />}
                        </AnimatedRoutes>
                    } />

                    <Route path="/ai-chat" element={
                        <AnimatedRoutes>
                            {token ? <AIChat /> : <Navigate to="/" state={{ error: "you must be logged in before accessing this page" }} />}
                        </AnimatedRoutes>
                    } />

                    <Route path="/user-chat" element={
                        <AnimatedRoutes>
                            {token ? <UserChats /> : <Navigate to="/" state={{ error: "you must be logged in before accessing this page" }} />}
                        </AnimatedRoutes>
                    } />

                    <Route path="/about" element={
                        <AnimatedRoutes>
                            <About />
                        </AnimatedRoutes>
                    } />

                </Routes>
            </AnimatePresence>
        </main>
    )
}

export default App
