import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Shayari } from '../types';

const Poetry: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [currentShayari, setCurrentShayari] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const shayariCollection: Shayari[] = [
   {
    id: 1,
    title: 'Mohabbat Ka Izhaar',
    lines: [
      'Dil ka haal sirf tum samajh paate ho,',
      'Meri khamoshi mein bhi tum nazar aate ho,',
      'Har dua mein tumhara hi zikr hota hai,',
      'Meri rooh ka sukoon tum mein bas jata hai'
    ],
    author: 'Irfan'
  },
  {
    id: 2,
    title: 'Tumhari Muskaan',
    lines: [
      'Tumhari muskaan mere gham mita deti hai,',
      'Jaise andheron ko roshni mita deti hai,',
      'Tumhare chehre ka noor hai kuch aisa,',
      'Jo dil ke zakhmon ko bhi dawa deti hai'
    ],
    author: 'Irfan'
  },
  {
    id: 3,
    title: 'Ishq Ki Dastaan',
    lines: [
      'Ishq ki dastaan humne tumse likhi hai,',
      'Har shayari tumhare naam ki likhi hai,',
      'Na mohabbat mein koi aur tasveer chahiye,',
      'Tum ho bas tum, aur tumhari hi zarurat likhi hai'
    ],
    author: 'Irfan'
  },
  {
    id: 4,
    title: 'Yaadon Ka Safar',
    lines: [
      'Yaadon ka ek safar hai jo khatam nahi hota,',
      'Tumse juda hone ka gham kam nahi hota,',
      'Har lamha tumhari tasveer aankhon mein rehti hai,',
      'Tum bin dil ka sukoon hasil nahi hota'
    ],
    author: 'Irfan'
  },
  {
    id: 5,
    title: 'Wafadari',
    lines: [
      'Wafadari ka matlab tumse seekha hai,',
      'Har gham mein tumhe apna dekha hai,',
      'Zamana jo keh de tumse door ho jaun,',
      'Meri rooh ne bas tumhe apna likha hai'
    ],
    author: 'Irfan'
  },
  {
    id: 6,
    title: 'Sukoon',
    lines: [
      'Tumhari baahon mein sukoon milta hai,',
      'Jaise bechain dil ko junoon milta hai,',
      'Mohabbat mein tum meri manzil ho,',
      'Tumse milkar har dard ka junoon silta hai'
    ],
    author: 'Irfan'
  },
  {
    id: 7,
    title: 'Mohabbat Ki Raat',
    lines: [
      'Chandni raat mein tumhari yaad aayi,',
      'Dil ki har ek dhadkan tumhari taraf gayi,',
      'Mohabbat ka jazbaat kuch aisa tha,',
      'Har dua mein tumhari tasveer samayi'
    ],
    author: 'Irfan'
  },
  {
    id: 8,
    title: 'Dil Se Dil Tak',
    lines: [
      'Dil se dil tak ka safar tumse juda hai,',
      'Har pal ka har asar tumse juda hai,',
      'Mohabbat mein tum meri rooh ban gaye,',
      'Har khushi ka pehla safar tumse juda hai'
    ],
    author: 'Irfan'
  },
  {
    id: 9,
    title: 'Pyaar Ka Ehsaas',
    lines: [
      'Pyaar ka ehsaas tumse juda hai,',
      'Har pal ka jazbaat tumse juda hai,',
      'Tum bin lagta hai zindagi adhoori,',
      'Tumhari muskaan hi meri rooh ki dawa hai'
    ],
    author: 'Irfan'
  },
  {
    id: 10,
    title: 'Hamesha Ke Liye',
    lines: [
      'Hamesha ke liye tumhara saath chahiye,',
      'Har dua mein tumhara haath chahiye,',
      'Zindagi ka safar adhura hai tum bin,',
      'Har lamha tumhari mohabbat ka saath chahiye'
    ],
    author: 'Irfan'
  },
  {
    id: 11,
    title: 'Tumhari Yaad',
    lines: [
      'Tumhari yaad se dil bhar aata hai,',
      'Har pal tumhara chehra nazar aata hai,',
      'Mohabbat ka rang aur gehra ho jata hai,',
      'Jab raaton mein tumhara khayal aata hai'
    ],
    author: 'Irfan'
  },
  {
    id: 12,
    title: 'Dil Ki Duniya',
    lines: [
      'Dil ki duniya mein bas tum hi ho,',
      'Har khushi aur gham mein tum hi ho,',
      'Mohabbat ka asal matlab tum hi ho,',
      'Zindagi ke har pal mein tum hi ho'
    ],
    author: 'Irfan'
  },
  {
    id: 13,
    title: 'Khushi Ka Rang',
    lines: [
      'Tumhari khushi meri rooh ka sukoon hai,',
      'Tumhari muskaan meri zindagi ka junoon hai,',
      'Mohabbat tumse hi hai aur tumse hi rahegi,',
      'Tum bin har lamha adhoora junoon hai'
    ],
    author: 'Irfan'
  },
  {
    id: 14,
    title: 'Tere Bina',
    lines: [
      'Tere bina zindagi adhoori hai,',
      'Jaise sitaron ke bina raat andheri hai,',
      'Tum meri rooh ka sabse khoobsurat hissa ho,',
      'Tumhare bina zindagi sirf ek tasveer hai'
    ],
    author: 'Irfan'
  },
  {
    id: 15,
    title: 'Mohabbat Ka Safar',
    lines: [
      'Mohabbat ka safar tumhare saath hai,',
      'Har manzil ka sahara tumhare haath hai,',
      'Tum bin lagta hai raaste veeran,',
      'Tum hi meri zindagi ka jazbaat ho'
    ],
    author: 'Irfan'
  },
  {
    id: 16,
    title: 'Dil Ki Dhadkan',
    lines: [
      'Dil ki har dhadkan tumse juda hai,',
      'Har ek lamha tumhari dua hai,',
      'Tumhari muskaan mein hi meri rooh basti hai,',
      'Tum meri mohabbat ka sabse khoobsurat sila ho'
    ],
    author: 'Irfan'
  },
  {
    id: 17,
    title: 'Wafa Ka Rishta',
    lines: [
      'Wafa ka rishta tumse juda hai,',
      'Dil ka har jazba tumse juda hai,',
      'Tum bin lagta hai zindagi tanha,',
      'Tum hi ho jahan ka sabse pyaara silsila'
    ],
    author: 'Irfan'
  },
  {
    id: 18,
    title: 'Sukoon Ka Safar',
    lines: [
      'Tumhari baaton mein sukoon milta hai,',
      'Har gham se chhutkarra milta hai,',
      'Tum meri rooh ka armaan ban gaye ho,',
      'Tumse milkar dil ko jannat milta hai'
    ],
    author: 'Irfan'
  },
  {
    id: 19,
    title: 'Yaadon Ki Raat',
    lines: [
      'Yaadon ki raat mein tum nazar aate ho,',
      'Sapnon mein aakar dil ko behlaate ho,',
      'Tum bin lagta hai sab soona soona,',
      'Tumhi meri mohabbat ka aakhri sahara ho'
    ],
    author: 'Irfan'
  },
  {
    id: 20,
    title: 'Mohabbat Ka Jazba',
    lines: [
      'Mohabbat ka jazba tumhari rooh se juda hai,',
      'Har pal ka rang tumhari muskaan se juda hai,',
      'Tum bin lagta hai zindagi bejaan,',
      'Tum meri mohabbat ka sabse khoobsurat nasha ho'
    ],
    author: 'Irfan'
  }
];
  useEffect(() => {
    if (!inView) return;

    const currentShayariData = shayariCollection[currentShayari];
    const fullText = currentShayariData.lines.join('\n');
    
    setIsTyping(true);
    setDisplayedText('');

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, [currentShayari, inView]);

  const nextShayari = () => {
    setCurrentShayari((prev) => (prev + 1) % shayariCollection.length);
  };

  const prevShayari = () => {
    setCurrentShayari((prev) => (prev - 1 + shayariCollection.length) % shayariCollection.length);
  };

  return (
    <section id="poetry" className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-purple-100 to-rose-50 dark:from-gray-900 dark:to-rose-900 relative overflow-hidden w-full">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl text-rose-500"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-4">
            Beautiful Poetry
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300">
            Words from the heart 📝
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative px-2 sm:px-4"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-2xl border border-rose-200/50 dark:border-purple-700/50 min-h-80 sm:min-h-96 flex flex-col justify-center w-full">
            {/* Quote Icon */}
            <Quote className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-rose-400 mb-4 sm:mb-6 mx-auto" />

            {/* Shayari Title */}
            <motion.h3
              key={`title-${currentShayari}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 dark:text-white mb-4 sm:mb-6 md:mb-8"
            >
              {shayariCollection[currentShayari].title}
            </motion.h3>

            {/* Shayari Content */}
            <div className="text-center">
              <pre 
                className="font-serif text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-gray-700 dark:text-gray-200 whitespace-pre-wrap romantic-text"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {displayedText}
              </pre>
              
              {/* Typing Cursor */}
              {isTyping && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-rose-500 text-2xl"
                >
                  |
                </motion.span>
              )}
            </div>

            {/* Author */}
            <p className="text-center text-gray-500 dark:text-gray-400 mt-6 italic">- {shayariCollection[currentShayari].author}</p>

            {/* Heart Animation */}
            <motion.div
              className="flex justify-center mt-8"
              animate={!isTyping ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-8 h-8 text-rose-500 fill-rose-400" />
            </motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center mt-8 space-x-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevShayari}
              className="p-3 bg-white/20 dark:bg-gray-800/50 rounded-full text-purple-600 dark:text-purple-400 hover:bg-white/30 dark:hover:bg-gray-700/50 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <div className="text-center">
              <p className="text-purple-600 dark:text-purple-400 font-medium">
                {currentShayari + 1} / {shayariCollection.length}
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextShayari}
              className="p-3 bg-white/20 dark:bg-gray-800/50 rounded-full text-purple-600 dark:text-purple-400 hover:bg-white/30 dark:hover:bg-gray-700/50 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Shayari Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2 flex-wrap">
            {shayariCollection.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentShayari(index)}
                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${
                  index === currentShayari
                    ? 'bg-rose-500 scale-125'
                    : 'bg-rose-300/50 hover:bg-rose-400/70'
                }`}
              />
            ))}
          </div>

          {/* Floating Hearts */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{
                left: `${10 + i * 10}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
              }}
            >
              <Heart className="w-6 h-6 text-rose-300/60 fill-rose-200/40" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Poetry;
