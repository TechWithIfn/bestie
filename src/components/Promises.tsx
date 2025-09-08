import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Sun, Moon, Crown, Gift, X, ChevronLeft, ChevronRight, Shield, Home, Clock, MessageCircle, Sparkles, Award } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Promise } from '../types';

const Promises: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedPromise, setSelectedPromise] = useState<Promise | null>(null);

  const promises: Promise[] = [
    {
      id: 1,
      title: 'Subah Ka Vaada',
      text: 'Har subah tumhari muskurahat ki hifaazat karunga',
      description: 'Every morning I will protect your beautiful smile and make sure you wake up happy. I will be the first person to wish you good morning and the reason you start your day with joy. Your happiness in the morning sets the tone for my entire day, and I promise to always be there to make your mornings special.',
      icon: 'sun'
    },
    {
      id: 2,
      title: 'Shaam Ka Vaada',
      text: 'Har sham tumhare saath guzaarni hai mujhe',
      description: 'Every evening I want to spend with you, talking and sharing our day together. We will sit together, share our experiences, laugh about funny moments, and support each other through any challenges. These evening conversations will be the foundation of our strong relationship.',
      icon: 'moon'
    },
    {
      id: 3,
      title: 'Dil Ka Vaada',
      text: 'Tumhara dil kabhi tootne nahi dunga',
      description: 'I promise to always take care of your heart and never let you feel sad or hurt. Your emotions are precious to me, and I will be gentle with your feelings. I will never say or do anything that might cause you pain, and I will always be there to heal any wounds the world might give you.',
      icon: 'heart'
    },
    {
      id: 4,
      title: 'Raani Ka Vaada',
      text: 'Tum hamesha meri raani banke rahogi',
      description: 'You will always be my queen and I will treat you like royalty every single day. I will respect you, honor you, and make you feel special in every way possible. Your comfort, your happiness, and your dreams will always be my priority.',
      icon: 'crown'
    },
    {
      id: 5,
      title: 'Sitaron Ka Vaada',
      text: 'Tumhare liye main taare tod kar launga',
      description: 'I will bring you the stars and moon if it makes you happy, nothing is impossible for your love. I will work hard to give you everything you desire and deserve. Your dreams will become my mission, and I will do everything in my power to make them come true.',
      icon: 'star'
    },
    {
      id: 6,
      title: 'Tohfe Ka Vaada',
      text: 'Har din tumhare liye ek naya surprise hai',
      description: 'Every day I will find new ways to surprise you and show how much you mean to me. Small gestures, thoughtful gifts, unexpected treats - I will keep the romance alive with constant surprises that remind you how special you are to me.',
      icon: 'gift'
    },
    {
      id: 7,
      title: 'Saath Ka Vaada',
      text: 'Zindagi bhar tumhara saath nibhaunga',
      description: 'I will be by your side through all of life\'s ups and downs, forever and always. In good times, I will celebrate with you. In difficult times, I will be your strength. Through sickness and health, joy and sorrow, I will never leave your side.',
      icon: 'shield'
    },
    {
      id: 8,
      title: 'Khushi Ka Vaada',
      text: 'Tumhari har khushi meri zimmedari hai',
      description: 'Your happiness is my responsibility and I will do everything to keep you smiling. I will learn what makes you happy and make sure those things are always present in your life. Your joy is my success, and your smile is my greatest achievement.',
      icon: 'sparkles'
    },
    {
      id: 9,
      title: 'Mohabbat Ka Vaada',
      text: 'Meri mohabbat kabhi kam nahi hogi',
      description: 'My love for you will only grow stronger with each passing day, never less. Time will not diminish my feelings; instead, it will deepen them. Every day I discover new reasons to love you more, and this love will continue to flourish throughout our lives.',
      icon: 'heart'
    },
    {
      id: 10,
      title: 'Sapnon Ka Vaada',
      text: 'Tumhare sapne poore karne ka vaada',
      description: 'I promise to help you achieve all your dreams and support you in everything you want to do. Whether it\'s career goals, personal aspirations, or life dreams, I will be your biggest supporter and will work alongside you to make everything possible.',
      icon: 'star'
    },
    {
      id: 11,
      title: 'Ghar Ka Vaada',
      text: 'Tumhare saath ek pyaara sa ghar basaunga',
      description: 'Together we will build a beautiful home filled with love, laughter and countless memories. Our home will be a sanctuary where we can be ourselves, create beautiful moments, and build a life that reflects our love for each other.',
      icon: 'home'
    },
    {
      id: 12,
      title: 'Safar Ka Vaada',
      text: 'Zindagi ka har safar tumhare saath karunga',
      description: 'Every journey in life, big or small, I want to experience it with you by my side. We will explore the world together, create adventures, and make every trip a romantic getaway. Life is more beautiful when shared with the person you love.',
      icon: 'award'
    },
    {
      id: 13,
      title: 'Waqt Ka Vaada',
      text: 'Tumhare liye hamesha waqt nikaalunga',
      description: 'No matter how busy life gets, I will always make time for you and our relationship. You will never feel neglected or ignored. Our relationship will always be my priority, and I will ensure we have quality time together every single day.',
      icon: 'clock'
    },
    {
      id: 14,
      title: 'Samjhaane Ka Vaada',
      text: 'Har baat ko pyaar se samjhaunga',
      description: 'I will always communicate with love and patience, never raising my voice or being harsh. We will resolve every disagreement with understanding and respect. I will listen to your feelings and always approach our conversations with kindness and empathy.',
      icon: 'messageCircle'
    },
    {
      id: 15,
      title: 'Surprise Ka Vaada',
      text: 'Zindagi bhar tumhe surprise karta rahunga',
      description: 'Life with me will be full of beautiful surprises, romantic gestures and special moments. I will keep the magic alive in our relationship with unexpected gifts, surprise dates, and spontaneous romantic gestures that show how much I cherish you.',
      icon: 'gift'
    },
    {
      id: 16,
      title: 'Respect Ka Vaada',
      text: 'Tumhari izzat aur samman hamesha karunga',
      description: 'I will always respect you, your opinions, your dreams and treat you with the honor you deserve. Your thoughts matter to me, your decisions will be respected, and I will never make you feel small or unimportant. You are my equal and my partner in everything.',
      icon: 'crown'
    },
    {
      id: 17,
      title: 'Trust Ka Vaada',
      text: 'Tumhara bharosa kabhi nahi todhunga',
      description: 'Your trust is precious to me and I will never do anything to break it or betray your faith in me. I will be honest, transparent, and loyal. You can count on me completely, and I will never give you any reason to doubt my love or commitment.',
      icon: 'shield'
    },
    {
      id: 18,
      title: 'Care Ka Vaada',
      text: 'Tumhari har zarurat ka khayal rakhunga',
      description: 'I will take care of all your needs, big and small, and always put your comfort first. From making sure you eat well to ensuring you feel loved every day, I will be attentive to everything that matters to you and makes you feel cared for.',
      icon: 'heart'
    },
    {
      id: 19,
      title: 'Family Ka Vaada',
      text: 'Tumhare ghar walon ko apna ghar waala samjhunga',
      description: 'Your family will be my family and I will love and respect them as my own. I will build strong relationships with your parents, siblings, and relatives. They will see how much I love you through my actions and respect for them.',
      icon: 'home'
    },
    {
      id: 20,
      title: 'Forever Ka Vaada',
      text: 'Tumse mohabbat hamesha karta rahunga',
      description: 'My love for you is eternal and will continue beyond this lifetime into infinity. This is not just a temporary feeling but a permanent commitment of my heart and soul. I will love you in this life and every life after, if such things exist.',
      icon: 'star'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'sun': return <Sun className="w-8 h-8" />;
      case 'moon': return <Moon className="w-8 h-8" />;
      case 'heart': return <Heart className="w-8 h-8" />;
      case 'crown': return <Crown className="w-8 h-8" />;
      case 'star': return <Star className="w-8 h-8" />;
      case 'gift': return <Gift className="w-8 h-8" />;
      case 'shield': return <Shield className="w-8 h-8" />;
      case 'home': return <Home className="w-8 h-8" />;
      case 'clock': return <Clock className="w-8 h-8" />;
      case 'messageCircle': return <MessageCircle className="w-8 h-8" />;
      case 'sparkles': return <Sparkles className="w-8 h-8" />;
      case 'award': return <Award className="w-8 h-8" />;
      default: return <Heart className="w-8 h-8" />;
    }
  };

  const openPromiseModal = (promise: Promise) => {
    setSelectedPromise(promise);
  };

  const closePromiseModal = () => {
    setSelectedPromise(null);
  };

  const navigatePromise = (direction: 'prev' | 'next') => {
    if (!selectedPromise) return;
    
    const currentIndex = promises.findIndex(p => p.id === selectedPromise.id);
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + promises.length) % promises.length
      : (currentIndex + 1) % promises.length;
    
    setSelectedPromise(promises[newIndex]);
  };

  return (
    <section id="promises" className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-purple-50 to-rose-100 dark:from-gray-900 dark:to-purple-900 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-4">
            Sacred Promises
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Heartfelt commitments from the soul 💍
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-2 sm:px-0">
          {promises.map((promise, index) => (
            <motion.div
              key={promise.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              className="group relative bg-gradient-to-br from-white to-rose-50 dark:from-gray-800 dark:to-purple-800 rounded-xl sm:rounded-2xl shadow-xl border border-rose-200 dark:border-purple-700 p-4 sm:p-6 cursor-pointer w-full"
              onClick={() => openPromiseModal(promise)}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-rose-500 dark:text-rose-400 mb-4 flex justify-center"
              >
                {getIcon(promise.icon)}
              </motion.div>
              
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 text-center">
                {promise.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 italic text-center">
                "{promise.text}"
              </p>

              <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed text-center line-clamp-2">
                {promise.description}
              </p>

              {/* Click indicator */}
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-rose-500 text-white text-xs px-2 py-1 rounded-full">
                  Click to read more
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rose-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Promise Modal */}
      <AnimatePresence>
        {selectedPromise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closePromiseModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-2xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-rose-500 dark:text-rose-400 mb-4 flex justify-center"
                  >
                    {getIcon(selectedPromise.icon)}
                  </motion.div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
                    {selectedPromise.title}
                  </h3>
                  
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 italic">
                    "{selectedPromise.text}"
                  </p>
                </div>

                <div className="bg-rose-50 dark:bg-purple-900/50 rounded-xl p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-center">
                    {selectedPromise.description}
                  </p>
                </div>
              </div>
              
              <div className="absolute top-4 right-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closePromiseModal}
                  className="p-2 bg-black/50 rounded-full text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Navigation */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigatePromise('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigatePromise('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Promises;