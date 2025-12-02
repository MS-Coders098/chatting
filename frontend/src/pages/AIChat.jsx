import React, { useEffect, useState } from 'react';
import socketIOClient from "socket.io-client";
import { Buffer } from 'buffer';

let socket;

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!socket) {
      socket = socketIOClient('http://localhost:4000/ai-chat', {
        withCredentials: true
      });
    }

    socket.emit('reload-page');

    socket.on('reloaded-page', (chats) => {
      setMessages(chats)
    })

    socket.on('receive-message', (data) => {
      const fullResponse = data.chats;
      setMessages(prevMessages => [...prevMessages, fullResponse])
    });

    socket.on("error", (error) => {
      if (error) {
        console.log(error);
      }
    });

    return () => {
      socket.off('receive-message');
      socket.off('reloaded-page');
      socket.off('error');
      setMessages([]);
      socket.disconnect();
    }
  }, []);


  const handleSubmit = (e) => {
    e.preventDefault();

    socket.emit('send-message', message);
    setMessage("");
  };

  // console.log(messages)

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-300 p-4">
        <div className="flex flex-col md:w-1/2">
          <h1 className="text-3xl font-bold">Chat With AI</h1>
          <p className="text-gray-600 text-sm">Your chat partner is AI</p>
        </div>
        <div className="flex flex-col md:w-1/2">
          <form onSubmit={handleSubmit}>
            <input type="text"
              className="w-full p-2 my-2 border border-gray-300 rounded-md"
              placeholder="Type your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit"
              className="w-full p-2 my-2 bg-blue-500 text-white rounded-md hover:bg-blue-700"
            >Send</button>
          </form>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4">
        <div className="flex flex-col">
          {messages.map((message, index) => (
            <div key={index} className='flex flex-col my-3'>
              <div key={index} className="flex flex-col leading-none">
                <h4 className="text-gray-600 inline-block text-lg font-bold">{message.user.fullname.firstname} {message.user.fullname.lastname}:</h4>
                <span >{message.message}</span>
              </div>
              <div className="flex flex-col leading-none">
                <h4 className="text-gray-600 inline-block text-lg font-bold">AI:</h4>
                <span >{message.response}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AIChat;
