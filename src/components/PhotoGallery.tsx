import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { DressItem } from '../types';

const FavoriteDress: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedDress, setSelectedDress] = useState<DressItem | null>(null);

  const favoriteDresses: DressItem[] = [
    {
      id: 1,
      description: 'Your smile in this picture is enough to make my whole day better.',
      image: 'https://i.postimg.cc/j5SRWWw2/IMG-20250910-WA0011.jpg',
    },
    {
      id: 2,
      description: 'This picture feels like pure peace, your eyes speak more than words.',
      image: 'https://i.postimg.cc/GhF351Cc/IMG-20250904-WA0017.jpg',
    },
    {
      id: 3,
      description: 'Honestly, you don’t even need filters… you’re already perfect.',
      image: 'https://i.postimg.cc/6qR6Kk4f/IMG-20250904-WA0018.jpg',
    },
    {
      id: 4,
      description: 'The kind of vibe that makes everything around you brighter.',
      image: 'https://i.postimg.cc/xTDT51Bx/IMG-20250904-WA0019.jpg',
    },
    {
      id: 5,
      description: 'This picture is pure energy — you glow like sunshine itself.',
      image: 'https://i.postimg.cc/kMtgWbYR/IMG-20250904-WA0029.jpg',
    },
    {
      id: 6,
      description: 'There’s something royal about the way you carry yourself here.',
      image: 'https://i.postimg.cc/63F6DWqQ/IMG-20250910-WA0012.jpg',
    },
    {
      id: 7,
      description: 'This one is straight up magazine cover vibes. Stunning!',
      image: 'https://i.postimg.cc/jSvxRQ2m/IMG-20250829-133244-131.jpg',
    },
    {
      id: 8,
      description: 'Fresh, natural and absolutely beautiful — this photo says it all.',
      image: 'https://i.postimg.cc/QdjNLn8c/IMG-20250829-133246-858.jpg',
    },
    {
      id: 9,
      description: 'You look like you were born to shine in every frame.',
      image: 'https://i.postimg.cc/W1y5yxyh/20250804-201329.jpg',
    },
    {
      id: 10,
      description: 'Even the casual vibes look iconic when it’s you.',
      image: 'https://i.postimg.cc/W1z9XsXB/20250804-201446.jpg',
    },
    {
      id: 11,
      description: 'Bold, confident, and beautiful — that’s all this picture screams.',
      image: 'https://i.postimg.cc/yxC5b2kF/IMG-20250904-WA0007.jpg',
    },
    {
      id: 12,
      description: 'You literally outshine everything around you here.',
      image: 'https://i.postimg.cc/598DC9Rp/IMG-20250904-WA0008.jpg',
    },
    {
      id: 13,
      description: 'This picture is calm, soft, and so full of beauty.',
      image: 'https://i.postimg.cc/QCgPGSTv/IMG-20250904-WA0009.jpg',
    },
    {
      id: 14,
      description: 'The kind of photo that just makes you stop and stare.',
      image: 'https://i.postimg.cc/xCzhg9Tf/IMG-20250904-WA0010.jpg',
    },
    {
      id: 15,
      description: 'Pure elegance captured in a single frame.',
      image: 'https://i.postimg.cc/YSVT1v7D/IMG-20250904-WA0011.jpg',
    },
    {
      id: 16,
      description: 'So soft, so graceful… this one is truly heart-touching.',
      image: 'https://i.postimg.cc/5tjZYwhF/IMG-20250904-WA0012.jpg',
    },
    {
      id: 17,
      description: 'Shiny, glowing and completely mesmerizing.',
      image: 'https://i.postimg.cc/VkKxk7V8/IMG-20250904-WA0013.jpg',
    },
    {
      id: 18,
      description: 'Your smile in this one feels like a warm breeze.',
      image: 'https://i.postimg.cc/zGDm5mp7/IMG-20250904-WA0015.jpg',
    },
    {
      id: 19,
      description: 'Simple yet classy — that’s your natural charm.',
      image: 'https://i.postimg.cc/DyPVtfQm/IMG-20250904-WA0016.jpg',
    },
    {
      id: 20,
      description: 'This one is different — so refreshing, so unique.',
      image: 'https://i.postimg.cc/wTp8fRmS/IMG-20250904-WA0019.jpg',
    },
    {
      id: 21,
      description: 'Graceful and effortless — this picture is just wow.',
      image: 'https://i.postimg.cc/qq8fB49b/IMG-20250904-WA0020.jpg',
    },
    {
      id: 22,
      description: 'Dreamy, magical, and absolutely divine.',
      image: 'https://i.postimg.cc/mZMWyytY/IMG-20250904-WA0021.jpg',
    },
    {
      id: 23,
      description: 'Strong, bold, and royal — that’s how you look here.',
      image: 'https://i.postimg.cc/Rhr5zNbJ/IMG-20250904-WA0022.jpg',
    },
    {
      id: 24,
      description: 'This one feels timeless — beauty at its best.',
      image: 'https://i.postimg.cc/xCND7KgS/IMG-20250904-WA0023.jpg',
    },
    {
      id: 25,
      description: 'Nature itself would be jealous seeing this glow.',
      image: 'https://i.postimg.cc/hG5RpCLr/IMG-20250904-WA0024.jpg',
    },
    {
      id: 26,
      description: 'Sharp, bold, and powerful — a total standout photo.',
      image: 'https://i.postimg.cc/GhwrWSZg/IMG-20250904-WA0025.jpg',
    },
    {
      id: 27,
      description: 'This is pure ethereal beauty — unreal vibes.',
      image: 'https://i.postimg.cc/bvJj0Xtr/IMG-20250904-WA0026.jpg',
    },
    {
      id: 28,
      description: 'Soft glow, dreamy look — absolutely perfect shot.',
      image: 'https://i.postimg.cc/Dw7hZ4fq/IMG-20250904-WA0027.jpg',
    },
    {
      id: 29,
      description: 'Bright and glowing, you light up the whole frame.',
      image: 'https://i.postimg.cc/X7f34kWj/IMG-20250904-WA0030.jpg',
    },
    {
      id: 30,
      description: 'There’s something forever classic about this click.',
      image: 'https://i.postimg.cc/cLTS816P/IMG-20250904-WA0031.jpg',
    },
    {
      id: 31,
      description: 'Honestly, this picture is pure perfection.',
      image: 'https://i.postimg.cc/QNWhnrnW/IMG-20250910-WA0012.jpg',
    },
    {
      id: 32,
      description: 'The way you look here is just breathtaking.',
      image: 'https://i.postimg.cc/X7V1BfF7/IMG-20250815-174005-542.jpg',
    },
    {
      id: 33,
      description: 'You don’t pose, you create magic in pictures.',
      image: 'https://i.postimg.cc/gkNSVxqy/IMG-20250820-090008-476.jpg',
    },
    {
      id: 34,
      description: 'Every detail in this picture feels flawless.',
      image: 'https://i.postimg.cc/595kt7XR/IMG-20250820-090120-365.jpg',
    },
    {
      id: 35,
      description: 'There’s pure elegance in this shot.',
      image: 'https://i.postimg.cc/zvkdPvmr/IMG-20250821-211828-190.jpg',
    },
    {
      id: 36,
      description: 'Captured beauty at its absolute best.',
      image: 'https://i.postimg.cc/zvNtjWc7/IMG-20250823-212920-880.jpg',
    },
    {
      id: 37,
      description: 'This one is a masterpiece — can’t look away.',
      image: 'https://i.postimg.cc/NMmCmbpL/IMG-20250823-220816-539.jpg',
    },
    {
      id: 38,
      description: 'Strong presence, graceful aura — perfect frame.',
      image: 'https://i.postimg.cc/pdg1m3Qg/IMG-20250823-220817-715.jpg',
    },
    {
      id: 39,
      description: 'You don’t just take pictures, you create memories.',
      image: 'https://i.postimg.cc/qvvFSsMZ/IMG-20250823-220826-006.jpg',
    },
    {
      id: 40,
      description: 'This one is timeless — forever beautiful.',
      image: 'https://i.postimg.cc/RVR8gs9H/IMG-20250823-220836-580.jpg',
    },
    {
      id: 41,
      description: 'Pure glow — you look unreal in this shot.',
      image: 'https://i.postimg.cc/52KrVXX9/IMG-20250901-174539-641.jpg',
    },
    {
      id: 42,
      description: 'Honestly, words fall short for this picture.',
      image: 'https://i.postimg.cc/TYGFqM8x/IMG-20250901-204301-801.jpg',
    },
  ];

  const openDressModal = (dress: DressItem) => setSelectedDress(dress);
  const closeDressModal = () => setSelectedDress(null);

  const navigateDress = (direction: 'prev' | 'next') => {
    if (!selectedDress) return;
    const currentIndex = favoriteDresses.findIndex(
      (d) => d.id === selectedDress.id
    );
    const newIndex =
      direction === 'prev'
        ? (currentIndex - 1 + favoriteDresses.length) %
          favoriteDresses.length
        : (currentIndex + 1) % favoriteDresses.length;
    setSelectedDress(favoriteDresses[newIndex]);
  };

  return (
    <section
      id="gallery"
      className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-rose-50 to-purple-100 dark:from-purple-900 dark:to-gray-900 w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Beautiful Of Picture Collection
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Elegant styles for every pictures 💫
          </p>
        </motion.div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-2 sm:px-0">
          {favoriteDresses.map((dress, index) => (
            <motion.div
              key={dress.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5, z: 50 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-rose-200 dark:border-purple-700 cursor-pointer w-full"
              onClick={() => openDressModal(dress)}
            >
              {/* Card Image */}
              <div className="relative w-full h-56 sm:h-64 md:h-72 overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                <img
                  src={dress.image}
                  alt="Gallery"
                  className="w-full h-full object-contain sm:object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                {/* Sparkle Effect */}
                <motion.div
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100"
                  animate={{ rotate: [0, 180, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-200" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Text */}
              <div className="p-4">
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                  {dress.description}
                </p>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedDress && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeDressModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden mx-4 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Image */}
              <div className="flex items-center justify-center bg-black">
                <img
                  src={selectedDress.image}
                  alt="Selected"
                  className="w-full max-h-[80vh] object-contain"
                  loading="eager"
                />
              </div>

              {/* Close Button */}
              <div className="absolute top-4 right-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeDressModal}
                  className="p-2 bg-black/50 rounded-full text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Text */}
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-center text-lg">
                  {selectedDress.description}
                </p>
              </div>

              {/* Navigation */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateDress('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateDress('next')}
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

export default FavoriteDress;
