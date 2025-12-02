import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ heading, text, link, linkText, stage, isVisible }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      scale: 0.8,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }
    },
    exit: { 
      opacity: 0, 
      y: -50, 
      scale: 0.8,
      rotateX: 15,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const getStageColor = (stage) => {
    switch(stage) {
      case 1:
        return {
          gradient: 'from-blue-500 to-purple-600',
          border: 'border-blue-300',
          text: 'text-blue-900',
          link: 'bg-blue-500 hover:bg-blue-600'
        };
      case 2:
        return {
          gradient: 'from-emerald-500 to-teal-600',
          border: 'border-emerald-300',
          text: 'text-emerald-900',
          link: 'bg-emerald-500 hover:bg-emerald-600'
        };
      case 3:
        return {
          gradient: 'from-rose-500 to-pink-600',
          border: 'border-rose-300',
          text: 'text-rose-900',
          link: 'bg-rose-500 hover:bg-rose-600'
        };
      default:
        return {
          gradient: 'from-gray-500 to-gray-600',
          border: 'border-gray-300',
          text: 'text-gray-900',
          link: 'bg-gray-500 hover:bg-gray-600'
        };
    }
  };

  const colors = getStageColor(stage);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "exit"}
      className={`
        relative w-[40rem] max-w-sm mx-auto
        bg-white/90 backdrop-blur-md
        rounded-2xl shadow-2xl
        border-2 ${colors.border}
        overflow-hidden
        transform-gpu
        hover:shadow-3xl hover:scale-105
        transition-all duration-300
      `}
      style={{
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Gradient Header */}
      <div className={`h-2 bg-gradient-to-r ${colors.gradient}`} />
      
      {/* Content */}
      <div className="p-6">
        {/* Stage Indicator */}
        <div className="flex items-center justify-between mb-4">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${colors.gradient} text-white`}>
            Stage {stage}
          </div>
          <div className="flex space-x-1">
            {[1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  dot === stage 
                    ? `bg-gradient-to-r ${colors.gradient}` 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Heading */}
        <motion.h2 
          className={`text-2xl font-bold ${colors.text} mb-3`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {heading}
        </motion.h2>

        {/* Text */}
        <motion.p 
          className={`text-gray-600 leading-relaxed mb-6 ${colors.text} opacity-80`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {text}
        </motion.p>

        {/* Link Button */}
        {link && linkText && (
          <motion.a
            href={link}
            className={`
              inline-flex items-center justify-center
              w-full px-6 py-3
              ${colors.link}
              text-white font-semibold
              rounded-xl
              transition-all duration-300
              transform hover:scale-105 hover:shadow-lg
              focus:outline-none focus:ring-4 focus:ring-opacity-50
              group
            `}
            style={{
              boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.1)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">{linkText}</span>
            <motion.svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </motion.svg>
          </motion.a>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-4 right-4 opacity-10">
        <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${colors.gradient}`} />
      </div>
      <div className="absolute bottom-4 left-4 opacity-5">
        <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${colors.gradient}`} />
      </div>
    </motion.div>
  );
};

export default Card;
