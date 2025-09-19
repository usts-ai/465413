import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  const socialLinks = [
    { name: 'Facebook', icon: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z' },
    { name: 'Instagram', icon: 'M16 8a2 2 0 11-4 0 2 2 0 014 0zm-2-6a6 6 0 00-1.9.31A5.8 5.8 0 009.7 3 5.8 5.8 0 008 4.9 5.8 5.8 0 007.31 7 5.8 5.8 0 007 9a5.8 5.8 0 00.31 1.9A5.8 5.8 0 008.3 13.1a5.8 5.8 0 001.9 1.28A5.8 5.8 0 0012 14.7a5.8 5.8 0 001.9-.31 5.8 5.8 0 001.4-.69 5.8 5.8 0 001.29-1.9 5.8 5.8 0 00.31-1.9 5.8 5.8 0 00-.31-1.9A5.8 5.8 0 0015.9 6.7a5.8 5.8 0 00-1.9-1.28A5.8 5.8 0 0012 5.3a5.8 5.8 0 00-1.9.31A5.8 5.8 0 008.7 7 5.8 5.8 0 007.31 9 5.8 5.8 0 007 11a5.8 5.8 0 00.31 1.9 5.8 5.8 0 001.28 1.9 5.8 5.8 0 001.9 1.28 5.8 5.8 0 001.9.31 5.8 5.8 0 001.9-.31 5.8 5.8 0 001.9-1.28 5.8 5.8 0 001.28-1.9 5.8 5.8 0 00.31-1.9 5.8 5.8 0 00-.31-1.9 5.8 5.8 0 00-1.29-1.4 5.8 5.8 0 00-1.9-.69A5.8 5.8 0 0014 3a5.8 5.8 0 00-1.9.31A5.8 5.8 0 0010.7 5 5.8 5.8 0 009.31 7 5.8 5.8 0 009 9a5.8 5.8 0 00.31 1.9 5.8 5.8 0 001.28 1.9 5.8 5.8 0 001.9 1.28 5.8 5.8 0 001.9.31 5.8 5.8 0 001.9-.31 5.8 5.8 0 001.9-1.28 5.8 5.8 0 001.28-1.9 5.8 5.8 0 00.31-1.9 5.8 5.8 0 00-.31-1.9 5.8 5.8 0 00-1.29-1.4 5.8 5.8 0 00-1.9-.69A5.8 5.8 0 0014 3H14zm0-2A8 8 0 114 9a8 8 0 018-8v1z M12 6a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z' },
    { name: 'Twitter', icon: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' },
    { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' }
  ];

  return (
    <motion.footer
      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold">AzurService Premium</h3>
            <p className="text-white/80">
              Votre plateforme de services à domicile premium sur la Côte d'Azur depuis 2018.
              Réservations instantanées, prestataires qualifiés.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-white hover:text-white/80 transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="sr-only">{link.name}</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d={link.icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold">Navigation</h3>
            <ul className="space-y-2">
              {['Accueil', 'Nos services', 'Comment ça marche', 'Témoignages', 'Contact'].map((item, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    className="text-white/80 hover:text-white transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg
                      className="h-4 w-4 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold">Nos services</h3>
            <ul className="space-y-2">
              {['Ménage', 'Jardinage', 'Bricolage', 'Cours à domicile', 'Soins esthétiques', 'Chef à domicile'].map((item, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    className="text-white/80 hover:text-white transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold">Contact</h3>
            <p className="text-white/80">
              123 Avenue de la Côte d'Azur<br />
              06000 Nice, France
            </p>
            <p className="text-white/80">
              contact@azurservice.fr<br />
              +33 4 93 00 00 00
            </p>
            <motion.button
              className="mt-4 bg-white text-[#007BFF] hover:bg-white/90 py-2 px-4 rounded-md font-medium shadow-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contactez-nous
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="border-t border-white/20 mt-12 pt-8 text-center text-white/70"
        >
          <p>
            &copy; {new Date().getFullYear()} AzurService Premium. Tous droits réservés.
          </p>
          <div className="flex justify-center space-x-6 mt-4 text-sm">
            {['Mentions légales', 'Politique de confidentialité', 'Conditions d\'utilisation'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-white/70 hover:text-white transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
