import React from 'react';
import { motion } from 'framer-motion';
import AnimatedButton from '../../components/ui/AnimatedButton';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center bg-gradient-to-br from-[#00204a] to-[#007BFF] overflow-hidden">
      {/* Cercles décoratifs animés */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 md:left-40 h-64 w-64 md:h-96 md:w-96 rounded-full bg-[#40E0D0]/20 blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 md:right-40 h-40 w-40 md:h-80 md:w-80 rounded-full bg-[#007BFF]/20 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 1,
          }}
        />
      </div>

      {/* Contenu principal */}
      <div className="container mx-auto px-4 z-10 py-20">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div
            className="w-full md:w-1/2 mb-12 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="block">Services Premium</span>
              <span className="block mt-2">
                à <span className="text-[#40E0D0]">Domicile</span> sur la
                <span className="relative">
                  <span className="relative z-10"> Côte d'Azur</span>
                  <motion.span
                    className="absolute -bottom-2 left-0 h-3 bg-[#40E0D0]/40 w-full z-0"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </span>
              </span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl">
              Découvrez notre plateforme de réservation instantanée pour des services à domicile d'exception. 
              Des prestations sur-mesure, des professionnels triés sur le volet.
            </p>
            <div className="flex flex-wrap gap-4">
              <AnimatedButton text="Réserver maintenant" />
              <AnimatedButton text="Découvrir nos services" primary={false} />
            </div>
            
            <div className="mt-10 flex items-center">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(index => (
                  <motion.img
                    key={index}
                    src={`https://images.unsplash.com/photo-${1500000000000 + index * 10000}?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80`}
                    alt={`Client ${index}`}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  />
                ))}
              </div>
              <div className="ml-4 text-white">
                <div className="flex items-center">
                  <span className="text-yellow-400 mr-1">★</span>
                  <span className="font-medium">4.9/5</span>
                </div>
                <p className="text-sm text-white/80">Plus de 10 000 clients satisfaits</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="w-full md:w-1/2 relative"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <motion.div
                className="absolute -top-8 -left-8 w-full h-full rounded-2xl bg-[#40E0D0]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.3, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
              <motion.img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Service à domicile premium"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10 object-cover"
                style={{ height: '500px' }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <motion.div 
              className="absolute -bottom-6 -right-6 md:bottom-12 md:right-12 bg-white p-4 rounded-xl shadow-xl z-20 max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-[#007BFF]/10 p-2 rounded-lg">
                  <span className="text-xl">✓</span>
                </div>
                <p className="font-medium text-gray-800">Réservation instantanée</p>
              </div>
              <p className="text-gray-600 text-sm">
                Réservez en quelques clics et recevez une confirmation immédiate pour tous nos services premium.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Vague de bas de section */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,192L48,176C96,160,192,128,288,117.3C384,107,480,117,576,138.7C672,160,768,192,864,186.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
