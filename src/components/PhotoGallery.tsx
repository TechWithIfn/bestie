import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Sparkles, Crown, X, ChevronLeft, ChevronRight, Shirt, Gem, ImageOff } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { DressItem } from '../types';

const FavoriteDress: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedDress, setSelectedDress] = useState<DressItem | null>(null);
  const [imageError, setImageError] = useState<{ [key: number]: boolean }>({});

  const favoriteDresses: DressItem[] = [
    {
      id: 1,
      name: 'Red Saree',
      description: 'You look like a goddess in this beautiful red saree, my heart skips a beat every time I see you in it. The way the fabric flows around you is pure poetry in motion.',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      occasion: 'Traditional'
    },
    {
      id: 2,
      name: 'Blue Kurti',
      description: 'This blue kurti makes your eyes shine brighter than the stars. The color complements your beautiful complexion perfectly.',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      occasion: 'Casual'
    },
    {
      id: 3,
      name: 'Pink Lehenga',
      description: 'In this pink lehenga, you are the most beautiful princess in the world. Every twirl makes my heart dance with joy.',
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      occasion: 'Festival'
    },
    {
      id: 4,
      name: 'White Dress',
      description: 'Pure and elegant, just like your beautiful soul. This dress makes you look like an angel who came down from heaven.',
      image: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      occasion: 'Party'
    },
    {
      id: 5,
      name: 'Yellow Suit',
      description: 'Bright like sunshine, you light up my entire world when you wear this. Your radiance is unmatched.',
      image: 'https://images.pexels.com/photos/1043475/pexels-photo-1043475.jpeg',
      occasion: 'Office'
    },
    {
      id: 6,
      name: 'Green Anarkali',
      description: 'Royal and graceful, you are my queen in every outfit. This green brings out the natural beauty in your eyes.',
      image: 'https://images.pexels.com/photos/1040944/pexels-photo-1040944.jpeg',
      occasion: 'Wedding'
    },
    {
      id: 7,
      name: 'Black Evening Gown',
      description: 'Sophisticated and stunning, you take my breath away in this elegant black gown. Pure class and beauty.',
      image: 'https://images.pexels.com/photos/1043476/pexels-photo-1043476.jpeg',
      occasion: 'Formal'
    },
    {
      id: 8,
      name: 'Floral Maxi Dress',
      description: 'Like a garden in bloom, this floral dress makes you look fresh and vibrant. Nature itself envies your beauty.',
      image: 'https://images.pexels.com/photos/1040946/pexels-photo-1040946.jpeg',
      occasion: 'Summer'
    },
    {
      id: 9,
      name: 'Purple Sharara',
      description: 'Majestic and regal, this purple sharara makes you look like royalty. The color of luxury suits you perfectly.',
      image: 'https://images.pexels.com/photos/1043477/pexels-photo-1043477.jpeg',
      occasion: 'Celebration'
    },
    {
      id: 10,
      name: 'Denim Jacket & Jeans',
      description: 'Casual yet chic, you make even simple outfits look extraordinary. Your natural beauty shines through everything.',
      image: 'https://images.pexels.com/photos/1040947/pexels-photo-1040947.jpeg',
      occasion: 'Casual'
    }
  ];

  const getOccasionIcon = (occasion: string) => {
    switch (occasion) {
      case 'Traditional': return <Star className="w-5 h-5" />;
      case 'Festival': return <Sparkles className="w-5 h-5" />;
      case 'Wedding': return <Crown className="w-5 h-5" />;
      case 'Formal': return <Gem className="w-5 h-5" />;
      default: return <Shirt className="w-5 h-5" />;
    }
  };

  const openDressModal = (dress: DressItem) => {
    setSelectedDress(dress);
  };

  const closeDressModal = () => {
    setSelectedDress(null);
  };

  const navigateDress = (direction: 'prev' | 'next') => {
    if (!selectedDress) return;
    
    const currentIndex = favoriteDresses.findIndex(d => d.id === selectedDress.id);
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + favoriteDresses.length) % favoriteDresses.length
      : (currentIndex + 1) % favoriteDresses.length;
    
    setSelectedDress(favoriteDresses[newIndex]);
  };

  return (
    <section id="gallery" className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-rose-50 to-purple-100 dark:from-purple-900 dark:to-gray-900 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Beautiful Collection
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Elegant styles for every occasion 👗
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-2 sm:px-0">
          {favoriteDresses.map((dress, index) => (
            <motion.div
              key={dress.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-rose-200 dark:border-purple-700 cursor-pointer w-full"
              onClick={() => openDressModal(dress)}
            >
              {/* Dress Image */}
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden w-full">
                {!imageError[dress.id] ? (
                  <img
                    src={dress.image}
                    alt={dress.name}
                    onError={() => setImageError(prev => ({ ...prev, [dress.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 optimized-image max-w-full"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-gray-200 dark:bg-gray-700">
                    <ImageOff className="w-10 h-10 text-gray-500" />
                  </div>
                )}
                
                {/* Occasion Badge */}
                <div className="absolute top-3 left-3 bg-pink-500/90 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  {getOccasionIcon(dress.occasion)}
                  <span className="hidden sm:inline">{dress.occasion}</span>
                </div>

                {/* Sparkle Effect */}
                <motion.div
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100"
                  animate={{ rotate: [0, 180, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-200" />
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2 flex items-center">
                  {dress.name}
                  <Heart className="w-4 h-4 text-pink-500 fill-pink-400 ml-2" />
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                  {dress.description}
                </p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dress Modal */}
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
              className="relative max-w-4xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {!imageError[selectedDress.id] ? (
                <img
                  src={selectedDress.image}
                  alt={selectedDress.name}
                  onError={() => setImageError(prev => ({ ...prev, [selectedDress.id]: true }))}
                  className="w-full h-64 md:h-80 object-cover optimized-image"
                  loading="eager"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-64 md:h-80 bg-gray-200 dark:bg-gray-700">
                  <ImageOff className="w-12 h-12 text-gray-500" />
                </div>
              )}
              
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

              <div className="p-6">
                <div className="flex items-center mb-4">
                  {getOccasionIcon(selectedDress.occasion)}
                  <span className="ml-2 text-pink-600 dark:text-pink-400 font-medium">{selectedDress.occasion}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">{selectedDress.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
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
