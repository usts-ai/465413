import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { services, categories } from '../../data/services';
import ServiceCard from '../../components/ui/ServiceCard';
import ScrollReveal from '../../components/animations/ScrollReveal';

const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('1'); // ID de la catégorie "Tous"
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === '1' || service.category === categories.find(cat => cat.id === activeCategory)?.name;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-wider">
              Services à domicile
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Nos services d'exception
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez notre sélection de services premium pour répondre à tous vos besoins quotidiens 
              avec une qualité irréprochable et des professionnels triés sur le volet.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="mb-8">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Rechercher un service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent shadow-sm"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <div className="flex justify-center flex-wrap gap-2 mb-10">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-[#007BFF] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {filteredServices.length === 0 ? (
          <div className="text-center py-10">
            <h3 className="text-xl text-gray-500">Aucun service ne correspond à votre recherche</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredServices.map((service, index) => (
              <ScrollReveal key={service.id} delay={0.1 * index}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={<span className="text-xl">{service.icon}</span>}
                  image={service.image}
                  price={service.price}
                  rating={service.rating}
                  duration={service.duration}
                />
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal direction="up" delay={0.2}>
          <div className="text-center mt-12">
            <motion.button
              className="px-6 py-3 bg-white text-[#007BFF] border-2 border-[#007BFF] rounded-lg font-medium hover:bg-[#007BFF] hover:text-white transition-colors duration-300 shadow-md"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 123, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              Voir tous nos services
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ServicesSection;
