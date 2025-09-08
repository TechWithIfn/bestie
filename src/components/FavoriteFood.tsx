import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Coffee, Cookie, Pizza, IceCream, X, ChevronLeft, ChevronRight, Utensils, Cake, ImageOff } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { FoodItem } from '../types';

const FavoriteFood: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [imageError, setImageError] = useState<{ [key: number]: boolean }>({});

  const favoriteFood: FoodItem[] = [
    {
      id: 1,
      name: 'Biryani',
      description: 'Your favorite aromatic rice dish that makes your eyes sparkle with joy. The way you enjoy every grain with such happiness fills my heart with love.',
      image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Main Course'
    },
    {
      id: 2,
      name: 'Chocolate Ice Cream',
      description: 'Sweet like your smile, cold like the winter nights we spend together. Watching you enjoy ice cream is one of my favorite sights.',
      image: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Dessert'
    },
    {
      id: 3,
      name: 'Masala Chai',
      description: 'Warm like your hugs, perfect for our evening conversations. Every sip reminds me of our cozy moments together.',
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Beverage'
    },
    {
      id: 4,
      name: 'Pizza',
      description: 'Our favorite midnight snack during movie marathons. The cheese stretches just like our endless love for each other.',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Fast Food'
    },
    {
      id: 5,
      name: 'Samosa',
      description: 'Crispy and golden, just like your laughter that brightens up my entire world. Your joy is my favorite sound.',
      image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Snacks'
    },
    {
      id: 6,
      name: 'Gulab Jamun',
      description: 'Sweet like your love, soft like your touch. This dessert reminds me of the sweetness you bring to my life.',
      image: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Dessert'
    },
    {
      id: 7,
      name: 'Butter Chicken',
      description: 'Rich and creamy like our love story. The way you savor each bite makes me fall in love with you all over again.',
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Main Course'
    },
    {
      id: 8,
      name: 'Mango Kulfi',
      description: 'Tropical and refreshing like your presence in my life. Summer tastes better when shared with you.',
      image: 'https://images.pexels.com/photos/1352199/pexels-photo-1352199.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Dessert'
    },
    {
      id: 9,
      name: 'Pani Puri',
      description: 'Bursting with flavors like the excitement you bring to every moment. Your expressions while eating these are priceless.',
      image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Snacks'
    },
    {
      id: 10,
      name: 'Lassi',
      description: 'Cool and refreshing like your calming presence. This drink reminds me of peaceful afternoons spent with you.',
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      category: 'Beverage'
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Beverage': return <Coffee className="w-6 h-6" />;
      case 'Dessert': return <IceCream className="w-6 h-6" />;
      case 'Fast Food': return <Pizza className="w-6 h-6" />;
      case 'Snacks': return <Cookie className="w-6 h-6" />;
      case 'Main Course': return <Utensils className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  const openFoodModal = (food: FoodItem) => {
    setSelectedFood(food);
    setImageError(prev => ({ ...prev, [food.id]: false }));
  };

  const closeFoodModal = () => {
    setSelectedFood(null);
  };

  const navigateFood = (direction: 'prev' | 'next') => {
    if (!selectedFood) return;
    
    const currentIndex = favoriteFood.findIndex(f => f.id === selectedFood.id);
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + favoriteFood.length) % favoriteFood.length
      : (currentIndex + 1) % favoriteFood.length;
    
    setSelectedFood(favoriteFood[newIndex]);
    setImageError(prev => ({ ...prev, [favoriteFood[newIndex].id]: false }));
  };

  const handleImageError = (foodId: number) => {
    setImageError(prev => ({ ...prev, [foodId]: true }));
  };

  return (
    <section id="food" className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-orange-50 to-yellow-100 dark:from-gray-900 dark:to-orange-900 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Delicious Favorites
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Flavors that bring joy 🍽️
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6 px-2 sm:px-0">
          {favoriteFood.map((food, index) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-orange-200 dark:border-orange-700 cursor-pointer w-full"
              onClick={() => openFoodModal(food)}
            >
              {/* Food Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden w-full">
                {imageError[food.id] ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-yellow-100 dark:from-gray-700 dark:to-orange-800">
                    <div className="text-center">
                      <ImageOff className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-xs sm:text-sm">Image not available</p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 max-w-full"
                    loading="lazy"
                    decoding="async"
                    onError={() => handleImageError(food.id)}
                  />
                )}
                
                {/* Category Badge */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-orange-500/90 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium flex items-center space-x-1">
                  {getCategoryIcon(food.category)}
                  <span className="hidden sm:inline">{food.category}</span>
                </div>

                {/* Heart Icon */}
                <motion.div
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 opacity-0 group-hover:opacity-100"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-red-500 fill-red-400" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white mb-2">
                  {food.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed line-clamp-2">
                  {food.description}
                </p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-400/20 to-red-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Food Modal */}
      <AnimatePresence>
        {selectedFood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeFoodModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 md:h-80 bg-black flex items-center justify-center">
                {imageError[selectedFood.id] ? (
                  <div className="flex flex-col items-center justify-center text-white">
                    <ImageOff className="w-16 h-16 mb-4 text-gray-400" />
                    <p className="text-lg">Image not available</p>
                  </div>
                ) : (
                  <img
                    src={selectedFood.image}
                    alt={selectedFood.name}
                    className="w-full h-full object-cover"
                    loading="eager"
                    onError={() => handleImageError(selectedFood.id)}
                  />
                )}
              </div>
              
              <div className="absolute top-4 right-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeFoodModal}
                  className="p-2 bg-black/50 rounded-full text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="flex items-center mb-4">
                  {getCategoryIcon(selectedFood.category)}
                  <span className="ml-2 text-orange-600 dark:text-orange-400 font-medium">{selectedFood.category}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">{selectedFood.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {selectedFood.description}
                </p>
              </div>

              {/* Navigation */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateFood('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateFood('next')}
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

export default FavoriteFood;