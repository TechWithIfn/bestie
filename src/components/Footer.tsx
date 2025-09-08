import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-br from-rose-900 via-purple-900 to-pink-900 text-white py-12 sm:py-16 px-2 sm:px-4 lg:px-8 overflow-hidden w-full">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10 w-full">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8 sm:mb-12 px-2 sm:px-4"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-6"
          >
            <Heart className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-rose-400 fill-rose-300" />
          </motion.div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 cinematic-text">
            <motion.span
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(236, 72, 153, 0.5)',
                  '0 0 40px rgba(236, 72, 153, 0.8)',
                  '0 0 20px rgba(236, 72, 153, 0.5)',
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Made with ❤️ for Shabnam
            </motion.span>
          </h2>

          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 font-dancing italic"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            "Tumhara pyaar hai meri zindagi ka sabse haseen tohfa"
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center space-y-3 sm:space-y-4 md:space-y-0 md:space-x-8 text-sm sm:text-base md:text-lg">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-300" />
              <span>Created by: <strong>Irfan</strong></span>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 fill-purple-300" />
              <span>For: <strong>My Beautiful Shabnam</strong></span>
            </motion.div>
          </div>
        </motion.div>

        {/* Love Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="border-t border-white/20 pt-8"
        >
          <p className="text-white/80 text-sm md:text-base italic font-dancing">
            "Iss website mein sirf code nahi, dil ki har baat hai. Har animation, har color, har word tumhare liye hai."
          </p>
          
          <motion.div
            className="flex justify-center mt-6 space-x-4"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  delay: i * 0.2 
                }}
              >
                <Heart className="w-4 h-4 text-rose-400 fill-rose-300" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 pt-6 border-t border-white/10"
        >
          <p className="text-white/60 text-sm">
            © 2025 • Made with infinite love and countless cups of chai ☕
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;