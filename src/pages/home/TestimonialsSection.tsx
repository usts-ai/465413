import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/testimonials';
import TestimonialCard from '../../components/ui/TestimonialCard';
import ScrollReveal from '../../components/animations/ScrollReveal';

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 relative">
        {/* Cercle décoratif */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-[#007BFF]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-[#40E0D0]/5 rounded-full blur-3xl"></div>

        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-wider">
              Témoignages
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez les expériences de nos clients qui font confiance à AzurService Premium 
              pour leurs services à domicile sur la Côte d'Azur.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative mt-12">
          {/* Effet de flou pour les côtés */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard
                  name={testimonial.name}
                  title={testimonial.title}
                  testimonial={testimonial.testimonial}
                  image={testimonial.image}
                  rating={testimonial.rating}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="mt-16 bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10 p-8 md:p-12 rounded-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Prêt à essayer nos services ?
                </h3>
                <p className="text-gray-600">
                  Rejoignez plus de 10 000 clients satisfaits sur la Côte d'Azur
                </p>
              </div>
              <motion.button
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-lg font-medium shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 123, 255, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Réserver maintenant
              </motion.button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;
