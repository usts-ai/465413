import React from 'react';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  name: string;
  title: string;
  testimonial: string;
  image: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  title,
  testimonial,
  image,
  rating
}) => {
  return (
    <motion.div 
      className="bg-white p-6 rounded-xl shadow-lg relative"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -5,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
    >
      <div className="absolute -top-6 left-6">
        <motion.div 
          className="h-12 w-12 rounded-full overflow-hidden border-4 border-white shadow-md"
          whileHover={{ scale: 1.1 }}
        >
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
      
      <div className="mt-6">
        <div className="flex items-center mb-1">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            >
              ★
            </span>
          ))}
        </div>
        
        <p className="text-gray-600 italic mb-4">"{testimonial}"</p>
        
        <div>
          <h4 className="font-semibold text-[#007BFF]">{name}</h4>
          <p className="text-gray-500 text-sm">{title}</p>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 opacity-10">
        <svg className="h-10 w-10 text-[#007BFF]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391C14.017 10.561 16.16 8 18.835 8h1.383c.31 0 .561.252.561.563v7.375c0 .31-.252.562-.562.562h-1.25c-.845 0-1.517.431-1.517 1.25v.625c0 .31-.252.562-.562.562h-2.298c-.31 0-.563-.252-.563-.562v-.784c0-.31.011-.614.023-.916.012-.302.037-.61.073-.926.036-.315.098-.636.186-.963.087-.327.235-.637.444-.93.21-.294.486-.573.83-.839.345-.266.672-.468.983-.608.311-.139.546-.21.703-.21v-.279a2.5 2.5 0 00-.469-.28 3.25 3.25 0 00-.703-.23 5.206 5.206 0 00-.751-.136 4.696 4.696 0 00-.717-.063V8.95c.667 0 1.262.06 1.784.179.522.12.98.301 1.375.544.395.242.734.545 1.017.908.282.364.493.779.632 1.245.14.466.21.981.21 1.544v7.629c0 .31-.252.561-.563.561h-3.98c-.311 0-.562-.252-.562-.561v-7.629zM2.802 21V8.95h3.979c.311 0 .562.252.562.562v11.487c0 .31-.252.562-.562.562H3.364c-.311 0-.562-.252-.562-.562z"/>
        </svg>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
