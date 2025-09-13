import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Heart } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Video } from '../types';

const VideoGallery: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const videos: Video[] = [
    {
      id: 1,
      title: 'Our First Dance',
      poster: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      src: 'C:\Users\Irfan\OneDrive\Pictures\privet pic\single pic\WhatsApp Video 2025-09-04 at 10.56.33_522e144f.mp4'
    },
    {
      id: 2,
      title: 'Beach Memories',
      poster: 'https://images.pexels.com/photos/1024866/pexels-photo-1024866.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      src: 'sample-video-2.mp4'
    },
    {
      id: 3,
      title: 'Birthday Surprise',
      poster: 'https://images.pexels.com/photos/1382735/pexels-photo-1382735.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      src: 'sample-video-3.mp4'
    },
    {
      id: 4,
      title: 'Weekend Adventure',
      poster: 'https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      src: 'sample-video-4.mp4'
    }
  ];

  const openVideo = (video: Video) => {
    setSelectedVideo(video);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section id="videos" className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-rose-50 to-purple-100 dark:from-purple-900 dark:to-gray-900 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Precious Memories
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Moments that matter 🎬
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 px-2 sm:px-0">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="group relative cursor-pointer w-full"
              onClick={() => openVideo(video)}
            >
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-xl w-full">
                <img
                  src={video.poster}
                  alt={video.title}
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110 optimized-image max-w-full"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="bg-white/90 rounded-full p-6 shadow-lg"
                  >
                    <Play className="w-12 h-12 text-rose-600 ml-1" fill="currentColor" />
                  </motion.div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white text-xl font-bold">{video.title}</h3>
                </div>

                {/* Heart Corner */}
                <motion.div
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-rose-400 fill-rose-300" />
                </motion.div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rose-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full bg-black rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                controls
                autoPlay
                className="w-full h-auto"
                poster={selectedVideo.poster}
              >
                <source src={selectedVideo.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              <div className="absolute top-4 right-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeVideo}
                  className="p-2 bg-black/50 rounded-full text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-2xl font-bold">{selectedVideo.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoGallery;
