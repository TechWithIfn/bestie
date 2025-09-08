import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, Sparkles } from 'lucide-react';

interface PinLockProps {
  onUnlock: () => void;
}

const PinLock: React.FC<PinLockProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

  const correctPin = '2003';

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
      };
      setHearts(prev => [...prev.slice(-20), newHeart]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const handlePinChange = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
      setError('');
      
      if (value.length === 4) {
        setIsLoading(true);
        setTimeout(() => {
          if (value === correctPin) {
            onUnlock();
          } else {
            setError('Galat PIN! Try again, my love 💕');
            setPin('');
            setIsLoading(false);
          }
        }, 1000);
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
      setPin('');
      setError('');
    }
  };

  const handleBackspace = () => {
    if (!isLoading) {
      setPin(prev => prev.slice(0, -1));
      setError('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-rose-400 via-pink-500 to-purple-600 dark:from-purple-900 dark:via-rose-900 dark:to-pink-900 overflow-hidden min-h-screen w-full">
      {/* Animated Hearts Background */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              y: [0, -200],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4, ease: "easeOut" }}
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

      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Lock Screen Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="pin-lock-container rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md mx-2 sm:mx-4"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center mb-4 sm:mb-6 md:mb-8"
          >
            <motion.div
              animate={isLoading ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <Lock className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mx-auto mb-3 sm:mb-4" />
            </motion.div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 font-playfair">For My Beautiful Shabnam</h1>
            <p className="text-sm sm:text-base text-white/90 font-dancing">Enter the special year we met 💕</p>
            <p className="text-white/70 text-xs sm:text-sm mt-1 sm:mt-2 italic">Hint: The year that changed everything ✨</p>
          </motion.div>

          {/* PIN Input Display */}
          <div className="flex justify-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{
                  scale: pin.length === i ? 1.2 : 1,
                  backgroundColor: pin.length > i ? '#ec4899' : 'rgba(255,255,255,0.1)',
                  borderColor: pin.length === i ? '#ec4899' : 'rgba(255,255,255,0.3)',
                }}
                className={`pin-input-dot w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white text-lg sm:text-xl font-bold ${pin.length > i ? 'filled' : ''}`}
              >
                {pin.length > i ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-xl sm:text-2xl"
                  >
                    •
                  </motion.span>
                ) : ''}
              </motion.div>
            ))}
          </div>

          {/* Loading State */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mb-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                <Heart className="w-8 h-8 text-rose-300 fill-rose-200" />
              </motion.div>
              <p className="text-white/80 mt-2">Checking... 💕</p>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-4"
            >
              <p className="text-red-200 font-medium bg-red-500/20 rounded-lg p-3">
                {error}
              </p>
            </motion.div>
          )}

          {/* PIN Keypad */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'clear', 0, 'back'].map((key, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (key === 'clear') {
                    clearPin();
                  } else if (key === 'back') {
                    handleBackspace();
                  } else {
                    handleKeyPress(key.toString());
                  }
                }}
                disabled={isLoading}
                className={`pin-keypad-button h-10 sm:h-12 md:h-14 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg ${
                  typeof key === 'number'
                    ? 'text-white' 
                    : key === 'clear'
                    ? 'text-red-200 text-xs sm:text-sm'
                    : 'text-orange-200 text-xs sm:text-sm'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {key === 'clear' ? 'Clear' : key === 'back' ? '←' : key}
              </motion.button>
            ))}
          </div>

          {/* Success Animation */}
          {pin === correctPin && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                <Heart className="w-12 h-12 text-green-400 fill-green-300 mx-auto mb-2" />
              </motion.div>
              <p className="text-green-200 font-bold">Welcome, my love! 💕</p>
            </motion.div>
          )}

          {/* Romantic Quote */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-center mt-4 sm:mt-6"
          >
            <p className="text-white/80 text-xs sm:text-sm italic font-dancing px-2">
              "Tumhara pyaar hai meri zindagi ka sabse haseen tohfa"
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PinLock;