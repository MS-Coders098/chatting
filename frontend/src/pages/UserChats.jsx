import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import SideBar from "../components/SideBar";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { logoutUser } from "../store/actions/userAction";
import { useDispatch } from "react-redux";
import socketIOClient from "socket.io-client";
import { Buffer } from "buffer";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

let socket;

export default function UserChats() {
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showPopUp, setShowPopUp] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messageInput, setMessageInput] = useState("");
  const [enableChatting, setEnableChatting] = useState(false);
  const [people, setPeople] = useState([]);
  const [messages, setMessages] = useState([]);
  const mainRef = useRef(null);

  // Initialize Socket Connection
  useEffect(() => {
    if (!socket) {
      socket = socketIOClient("http://localhost:4000/user-chat", { withCredentials: true });
    }

    socket.emit("reload-loggedInUser");

    socket.on("user-reloaded", (user) => {
      setLoggedInUser(user);
      setPeople(user.people);
      if (user.people.length > 0) {
        setSelectedUser(user.people[0]);
      }
    });

    socket.on("error", (error) => {
      if (error) {
        enqueueSnackbar(error.error, { variant: "error" });
      }
    });

    return () => {
      if (socket) {
        socket.off("error");
        socket.off("user-reloaded");
        socket.disconnect();
        socket = null;
      }
    };
  }, []);

  // Load Messages for the Selected User
  useEffect(() => {
    if (!selectedUser || !loggedInUser) return;

    socket.emit("join-room", {
      roomId: [loggedInUser._id, selectedUser._id].sort().join("_"),
    });

    socket.emit("reload-message", {
      receiver: selectedUser._id,
      sender: loggedInUser._id,
    });

    socket.on("message-reloaded", (data) => {
      setMessages(data);
    });

    socket.on("new-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      if (socket) {
        socket.off("message-reloaded");
        socket.off("new-message");
        socket.disconnect();
        socket = null;
      }
    };
  }, [selectedUser, loggedInUser]);

  // Listen for new messages globally
  useEffect(() => {
    const handleNewMessage = () => {
      if (selectedUser && loggedInUser) {
        socket.emit("reload-message", { receiver: selectedUser._id, sender: loggedInUser._id });
      }
    };

    socket.on("new-message", handleNewMessage);

    return () => {
      if (socket) {
        socket.off("new-message", handleNewMessage);
      }
    };
  }, [selectedUser, loggedInUser]);

  // Enable chatting only if the user is in the other person's contact list
  useEffect(() => {
    if (!selectedUser || selectedUser.people.length === 0) {
      setEnableChatting(false);
      return;
    }

    setEnableChatting(selectedUser.people.includes(loggedInUser?._id));
  }, [selectedUser, loggedInUser]);

  // Apply blur effect when pop-up is shown
  useGSAP(() => {
    gsap.set(mainRef.current, { filter: showPopUp ? "blur(5px)" : "blur(0px)" });
  }, [showPopUp]);

  // Send Message
  const sendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const messageData = {
      receiver: selectedUser._id,
      sender: loggedInUser._id,
      message: messageInput,
    };

    setMessages((prev) => [...prev, messageData]); // Instantly update UI
    socket.emit("send-message", messageData);
    setMessageInput("");
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/");
  };


  return (
    <main className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <SideBar
        people={people}
        setPeople={setPeople}
        showPopUp={showPopUp}
        setshowPopUp={setShowPopUp}
        socket={socket}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />

      {/* Chatting Area */}
      <section ref={mainRef} className="flex-1 flex flex-col">
        {/* Header */}
        <header className="p-4 bg-white shadow-md flex justify-between items-center">
          {loggedInUser && (
            <div className="flex items-center gap-2">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={`data:image/jpeg;base64,${Buffer.from(loggedInUser.profilePic).toString("base64")}`}
                alt="Profile"
              />
              <h2 className="text-lg font-semibold">
                {loggedInUser.fullname.firstname} {loggedInUser.fullname.lastname}
              </h2>
            </div>
          )}
          <button className="text-red-400 text-lg font-semibold hover:text-red-600" onClick={handleLogout}>
            Logout
          </button>
        </header>

        {/* Messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 p-4 overflow-y-auto space-y-3"
        >
          {messages.map((message, index) => {
            const isSender = message.sender === loggedInUser?._id;
            return (
              <div key={index} className={`flex ${isSender ? "justify-end" : "justify-start"} mb-2`}>
                <div className={`p-2 rounded-lg max-w-xs ${isSender ? "bg-blue-100" : "bg-red-100"}`}>
                  <p className="text-sm">{message.message}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Input Field */}
        <form className="p-4 bg-white shadow-md flex items-center gap-2" onSubmit={sendMessage}>
          <input
            type="text"
            className="flex-1 p-2 border rounded-lg focus:outline-none"
            placeholder={enableChatting ? "Type a message..." : "You are not in their contacts."}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            disabled={!enableChatting}
          />
          {enableChatting && (
            <button className="bg-blue-500 p-3 rounded-full text-white hover:bg-blue-600 transition" type="submit">
              <FiSend className="w-5 h-5" />
            </button>
          )}
        </form>
      </section>
    </main>
  );
}
