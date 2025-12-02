import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from './Card';

const HomeText = ({ currentStage }) => {
  const stageContent = {
    1: {
      heading: "Welcome to AI Chatting",
      text: "Discover the future of communication with our advanced AI-powered chat platform. Experience seamless conversations and intelligent responses that adapt to your needs.",
      link: "/ai-chat",
      linkText: "Start AI Chat"
    },
    2: {
      heading: "Connect with Users",
      text: "Join our vibrant community of users and engage in meaningful conversations. Share ideas, collaborate, and build lasting connections in our interactive chat environment.",
      link: "/user-chat",
      linkText: "Join User Chat"
    },
    3: {
      heading: "Learn More",
      text: "Explore our platform features, understand our technology, and discover how AI is revolutionizing the way we communicate. Get insights into our innovative approach.",
      link: "/about",
      linkText: "Explore Features"
    }
  };

  const currentContent = stageContent[currentStage];

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {currentStage && currentContent && (
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              heading={currentContent.heading}
              text={currentContent.text}
              link={currentContent.link}
              linkText={currentContent.linkText}
              stage={currentStage}
              isVisible={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomeText;
