import React from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  price: string;
  rating: number;
  duration: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  image,
  price,
  rating,
  duration
}) => {
  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow-lg h-full"
      whileHover={{
        y: -10,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        transition: { duration: 0.3 }
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="p-4 text-white">
            <div className="flex items-center mb-2">
              <span className="mr-1">{icon}</span>
              <h3 className="text-lg font-semibold">{title}</h3>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <span className="text-yellow-400">★</span>
                <span className="ml-1">{rating.toFixed(1)}</span>
              </div>
              <span className="text-sm">{duration}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className="text-gray-600 mb-4 text-sm">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-[#007BFF] font-bold text-lg">{price}</span>
          <motion.button
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-2 px-4 rounded-lg text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
