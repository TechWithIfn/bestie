import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ThemeProvider } from './contexts/ThemeContext';
import PinLock from './components/PinLock';
import Header from './components/Header';
import Hero from './components/Hero';
import PhotoGallery from './components/PhotoGallery';
import FavoriteFood from './components/FavoriteFood';
import FavoriteDress from './components/FavoriteDress';
import Promises from './components/Promises';
import Poetry from './components/Poetry';
import MusicSection from './components/MusicSection';
import VideoGallery from './components/VideoGallery';
import Footer from './components/Footer';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Optimized loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };


  // Enhanced smooth scrolling
  useEffect(() => {
    // Performance optimizations
    document.documentElement.style.scrollBehavior = 'smooth';
    document.documentElement.style.scrollPaddingTop = '80px';
    document.body.style.overflowX = 'hidden';
    document.body.style.webkitOverflowScrolling = 'touch';
    document.body.style.overscrollBehavior = 'contain';
    
    // Preload critical resources
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.href = '/audio/tum-hi-ho.mp3';
    preloadLink.as = 'audio';
    document.head.appendChild(preloadLink);
    
    return () => {
      if (document.head.contains(preloadLink)) {
        document.head.removeChild(preloadLink);
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-400 via-pink-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="mb-4"
          >
            <Heart className="w-16 h-16 mx-auto text-white fill-white" />
          </motion.div>
          <p className="text-xl">Loading love...</p>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 relative w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div 
              key="lock"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-50"
            >
              <PinLock onUnlock={handleUnlock} />
            </motion.div>
          ) : (
            <motion.div
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="relative z-10"
            >
              <Header />
              <main>
                <Hero />
                <PhotoGallery />
                <FavoriteFood />
                <FavoriteDress />
                <Promises />
                <Poetry />
                <MusicSection />
                <VideoGallery />
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
}

export default App;