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
  const [hearts, setHearts] = useState<
    Array<{ id: number; x: number; y: number; size: number }>
  >([]);

  const correctPin = "2003";

  // Floating sparkles
  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * 100,
        y: 100,
        size: Math.random() * 8 + 4,
      };
      setHearts((prev) => [...prev.slice(-30), newHeart]);
    }, 800);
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
    <div className="fixed inset-0 z-50 overflow-hidden min-h-screen w-full bg-gradient-to-br from-pink-600 via-rose-600 to-purple-800">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-96 h-96 bg-pink-400/30 rounded-full blur-3xl top-10 left-10"
        />
        <motion.div
          animate={{ x: [0, -120, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[30rem] h-[30rem] bg-purple-500/30 rounded-full blur-3xl bottom-10 right-10"
        />
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-80 h-80 bg-rose-400/20 rounded-full blur-3xl bottom-20 left-1/2"
        />
      </div>

      {/* Floating Sparkles */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [-50, -200],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 5, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              width: heart.size,
              height: heart.size,
            }}
          >
            <Sparkles className="w-full h-full text-yellow-300 fill-yellow-200" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Lock Screen Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="rounded-3xl p-8 shadow-2xl w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/30"
        >
          {/* Title */}
          <div className="text-center mb-6">
            <motion.div
              animate={isLoading ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              <Lock className="w-16 h-16 text-white mx-auto mb-4 drop-shadow-lg" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white font-playfair drop-shadow-md">
              For My Beautiful Shabnam
            </h1>
            <p className="text-base text-white/90 font-dancing mt-2">
              Enter the year we met 💕
            </p>
            <p className="text-sm text-white/70 italic mt-1">
              Hint: The year that changed everything ✨
            </p>
          </div>

          {/* PIN Dots */}
          <div className="flex justify-center gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: pin.length === i ? 1.3 : 1,
                  backgroundColor:
                    pin.length > i ? "#ec4899" : "rgba(255,255,255,0.2)",
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold border border-white/40 shadow-lg"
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
                <Heart className="w-8 h-8 text-rose-300 fill-rose-200" />
              </motion.div>
              <p className="text-white/80 mt-2">Checking... 💕</p>
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="text-center text-red-200 font-medium bg-red-500/30 rounded-lg p-2 mb-4">
              {error}
            </p>
          )}

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "back"].map((key, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  if (key === "clear") clearPin();
                  else if (key === "back") handleBackspace();
                  else handleKeyPress(key.toString());
                }}
                disabled={isLoading}
                className={`h-14 rounded-2xl font-bold shadow-lg transition-all duration-300 ${
                  typeof key === "number"
                    ? "bg-gradient-to-br from-pink-400 to-rose-500 text-white"
                    : key === "clear"
                    ? "bg-red-500/30 text-red-100 text-sm"
                    : "bg-orange-500/30 text-orange-100 text-sm"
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
              className="text-center"
            >
              <Heart className="w-14 h-14 text-green-400 fill-green-300 mx-auto mb-2 animate-bounce" />
              <p className="text-green-200 font-bold text-lg">
                Welcome, my love! 💕
              </p>
            </motion.div>
          )}

          {/* Romantic Quote */}
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-center text-white/90 text-base italic font-dancing mt-6 drop-shadow-lg"
          >
            "Tumhara pyaar hai meri zindagi ka sabse haseen tohfa"
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default PinLock;
