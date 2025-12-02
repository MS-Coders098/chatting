import React, { useEffect, useRef, useState } from 'react'
import { FiUserPlus } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Buffer } from "buffer";

const SideBar = ({ selectedUser, socket, setSelectedUser, showPopUp, setshowPopUp, people, setPeople }) => {
    const popUpRef = useRef(null)
    const sidebarRef = useRef(null)
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")

    useEffect(() => {

        if (!socket) return;
        socket.on("error", ({ error }) => {
            setError(error);
        });

        socket.on("received-collaborator", (collaborator) => {
            setPeople(prevPeople => [...prevPeople, collaborator]);
            setshowPopUp(false);
            setEmail("");
        });

        return () => {
            if (!socket) return;
            socket.off("error");
            socket.off("received-collaborator");
        }

    }, [socket])

    useGSAP(() => {
        if (showPopUp) {
            gsap.set(sidebarRef.current, { filter: 'blur(5px)' });
            gsap.to(popUpRef.current, {
                duration: 0.3,
                opacity: 1,
                scale: 1,
                zIndex: 1,
            });
        }
        else {
            gsap.set(sidebarRef.current, { filter: 'blur(0px)', });
            gsap.to(popUpRef.current, {
                duration: 0.3,
                opacity: 0,
                scale: 0,
                zIndex: -1
            });
        }

    }, [showPopUp])

    const findUser = () => {
        if (!email) {
            setError("Email is required.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Enter a valid email address.");
            return;
        }

        socket.emit("receive-collaborator", email);
        setEmail("");
    }

    useEffect(() => {
        const timer = error && setTimeout(() => setError(""), 3000);
        return () => clearTimeout(timer);
    }, [error]);


    return (
        <>
            <aside ref={sidebarRef} className="w-1/4 min-w-[250px] bg-white p-4 shadow-lg flex flex-col">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Chats</h2>
                    <button className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition">
                        <FiUserPlus onClick={() => setshowPopUp(true)} className="w-5 h-5" />
                    </button>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 flex flex-col space-y-2"
                >
                    {people?.map((user) => (
                        <div
                            key={user._id}
                            onClick={() => setSelectedUser(user)}
                            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition ${user._id === selectedUser?._id ? "bg-gray-200" : ""}`}
                        >
                            <img src={`data:image/png;base64,${Buffer.from(user.profilePic).toString('base64')}`} alt={user.fullname.firstname} className="w-10 h-10 rounded-full object-cover" />
                            <span className="text-lg">{user.fullname.firstname} {user.fullname.lastname}</span>
                        </div>
                    ))}
                </motion.div>
            </aside>

            {/* PopUp */}
            <div ref={popUpRef} className="fixed inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md">
                    {/* Close Button */}
                    <button onClick={() => { setshowPopUp(false); setEmail(""); }} className="text-black text-xl font-bold float-right">
                        &times;
                    </button>

                    <h2 className="text-xl font-semibold mb-4 text-center">Enter Your Email</h2>

                    {/* Email Input */}
                    <input
                        type="email"
                        className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {/* Error Message */}
                    {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}

                    {/* Submit Button */}
                    <button
                        onClick={findUser}
                        className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Submit
                    </button>
                </div>
            </div>

        </>
    )
}

export default SideBar
