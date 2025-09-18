import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock, Sparkles } from "lucide-react";

interface PinLockProps {
  onUnlock: () => void;
}

const PinLock: React.FC<PinLockProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; size: number; type: "heart" | "sparkle" }>
  >([]);

  const correctPin = "2003";

  // Floating romantic particles (hearts + sparkles)
  useEffect(() => {
    const interval = setInterval(() => {
      const newParticle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 3,
        type: Math.random() > 0.5 ? "heart" : "sparkle",
      };
      setParticles((prev) => [...prev.slice(-30), newParticle]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handlePinChange = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
      setError("");

      if (value.length === 4) {
        setIsLoading(true);
        setTimeout(() => {
          if (value === correctPin) {
            setIsUnlocked(true);
            setTimeout(() => onUnlock(), 2000);
          } else {
            setError("Galat PIN! Try again, my love 💕");
            setPin("");
            setIsLoading(false);
          }
        }, 1200);
      }
    }
  };

  const handleKeyPress = (num: string) => {
    if (pin.length < 4 && !isLoading) {
      handlePinChange(pin + num);
    }
  };

  const clearPin = () => {
    if (!isLoading) {
      setPin("");
      setError("");
    }
  };

  const handleBackspace = () => {
    if (!isLoading) {
      setPin((prev) => prev.slice(0, -1));
      setError("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden min-h-screen w-full 
      bg-gradient-to-br from-rose-500 via-pink-600 to-purple-700 
      animate-gradient-x flex items-center justify-center">
      
      {/* Floating Particles */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              y: [0, -200],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 5, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
          >
            {p.type === "heart" ? (
              <Heart className="w-full h-full text-pink-300 fill-pink-200" />
            ) : (
              <Sparkles className="w-full h-full text-yellow-300 fill-yellow-200" />
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="rounded-3xl p-8 shadow-2xl w-[90%] max-w-md 
        backdrop-blur-xl bg-white/10 border border-white/30 
        relative overflow-hidden"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 blur-3xl"></div>

        {/* Title */}
        <div className="text-center mb-6 relative z-10">
          <motion.div
            animate={isLoading ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.6, repeat: Infinity }}
          >
            <Lock className="w-16 h-16 text-white mx-auto mb-4 drop-shadow-lg" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white font-playfair">
            For My Beautiful Shabnam
          </h1>
          <p className="text-sm text-white/90 font-dancing mt-2">
            Enter the year we met 💖
          </p>
          <p className="text-xs text-white/70 italic mt-1">
            Hint: The year that changed everything ✨
          </p>
        </div>

        {/* PIN Dots */}
        <div className="flex justify-center gap-3 mb-6">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: pin.length === i ? 1.3 : 1,
                backgroundColor:
                  pin.length > i ? "#ec4899" : "rgba(255,255,255,0.2)",
              }}
              className="w-12 h-12 rounded-full flex items-center justify-center 
              text-white text-xl font-bold border border-white/50 shadow-md"
            >
              {pin.length > i ? "•" : ""}
            </motion.div>
          ))}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="text-center mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <Heart className="w-10 h-10 text-rose-300 fill-rose-200" />
            </motion.div>
            <p className="text-white/80 mt-2">Checking... 💕</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-200 font-medium bg-red-500/30 
          rounded-lg p-2 mb-4">
            {error}
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-4 mb-6 relative z-10">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "back"].map((key, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(255,255,255,0.6)" }}
              onClick={() => {
                if (key === "clear") clearPin();
                else if (key === "back") handleBackspace();
                else handleKeyPress(key.toString());
              }}
              disabled={isLoading}
              className={`h-14 rounded-2xl font-bold transition-all ${
                typeof key === "number"
                  ? "bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg"
                  : key === "clear"
                  ? "bg-red-500/40 text-red-100 text-sm"
                  : "bg-orange-500/40 text-orange-100 text-sm"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {key === "clear" ? "Clear" : key === "back" ? "←" : key}
            </motion.button>
          ))}
        </div>

        {/* Success */}
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-center relative z-10"
          >
            <Heart className="w-14 h-14 text-green-400 fill-green-300 mx-auto mb-2 animate-bounce" />
            <p className="text-green-200 font-bold text-xl">
              Welcome, my love! 💕
            </p>
          </motion.div>
        )}

        {/* Romantic Quote */}
        <motion.p
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-white/90 text-base italic font-dancing mt-6 relative z-10"
        >
          "Tumhara pyaar hai meri zindagi ka sabse haseen tohfa"
        </motion.p>
      </motion.div>
    </div>
  );
};

export default PinLock;
