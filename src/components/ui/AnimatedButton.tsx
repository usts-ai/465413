import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedButtonProps {
  text: string;
  onClick?: () => void;
  primary?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({ 
  text, 
  onClick, 
  primary = true, 
  className = '',
  icon
}) => {
  return (
    <motion.button
      onClick={onClick}
      className={`${
        primary 
          ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' 
          : 'bg-white text-[#007BFF] border border-[#007BFF]'
      } px-6 py-3 rounded-lg font-medium shadow-lg flex items-center justify-center ${className}`}
      whileHover={{ 
        scale: 1.05,
        boxShadow: '0 10px 25px rgba(0, 123, 255, 0.2)'
      }}
      whileTap={{ scale: 0.95 }}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 30
      }}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </motion.button>
  );
};

export default AnimatedButton;
