import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const Hero: React.FC = () => {
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; size: number }>
  >([]);
  const [currentShayari, setCurrentShayari] = useState(0);
  const [imageError, setImageError] = useState(false);

 const homeShayari = [
  "Tum ho to sab kuch hai, tum nahi to kuch bhi nahi.",
  "Tumhara pyaar hi hai jo mujhe hamesha wafadar banaye rakhta hai.",
  "Mohabbat ke har lafz mein sirf tumhara naam, Shabnam, likha hai.",
  "Mere dil mein sirf tumhari tasveer, tumhari yaad aur tumhara khayal basa hai.",
  "Tum meri jaan ho, mera sukoon ho… meri zindagi ka wo hissa, jahan main khud ko poora mehsoos karta hoon."
];


  // Floating particles effect
  useEffect(() => {
    const interval = setInterval(() => {
      const newParticle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
      };
      setParticles((prev) => [...prev.slice(-20), newParticle]); // keep only last 20
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Shayari rotation
  useEffect(() => {
    const shayariInterval = setInterval(() => {
      setCurrentShayari((prev) => (prev + 1) % homeShayari.length);
    }, 4000);

    return () => clearInterval(shayariInterval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-br from-rose-400 via-pink-500 to-purple-600 dark:from-purple-900 dark:via-rose-900 dark:to-pink-900 w-full"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Background image */}
      {!imageError && (
        <img
          src="https://i.postimg.cc/QNWhnrnW/IMG-20250910-WA0012.jpg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Romantic backdrop"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          loading="eager"
          decoding="async"
          onError={() => setImageError(true)}
        />
      )}

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -200],
          }}
          transition={{ duration: 4, ease: "easeOut" }}
          className="absolute pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
        >
          <Sparkles className="w-full h-full text-yellow-300 fill-yellow-200" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="relative mx-auto w-40 h-40 md:w-48 md:h-48">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500 p-2"
            >
              <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 p-2 overflow-hidden">
                {!imageError ? (
                  <img
                    src="https://i.postimg.cc/NMmCmbpL/IMG-20250823-220816-539.jpg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                    alt="Shabnam - My Love"
                    className="w-full h-full object-cover rounded-full"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full">
                    <Heart className="w-16 h-16 text-rose-500 fill-rose-400" />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-playfair bg-gradient-to-r from-white via-rose-200 to-purple-200 bg-clip-text text-transparent"
          animate={{
            textShadow: [
              "0 0 20px rgba(236, 72, 153, 0.5)",
              "0 0 40px rgba(236, 72, 153, 0.8)",
              "0 0 20px rgba(236, 72, 153, 0.5)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨ My Beautiful Shabnam ✨
        </motion.h1>

        {/* Shayari */}
        <motion.p
          key={currentShayari}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-xl sm:text-2xl md:text-3xl mb-6 italic font-dancing text-white/95 drop-shadow-lg"
        >
          "💕 {homeShayari[currentShayari]} 💕"
        </motion.p>

        {/* Animated Heart */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center"
        >
          <Heart className="w-16 h-16 text-rose-400 fill-rose-300" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
