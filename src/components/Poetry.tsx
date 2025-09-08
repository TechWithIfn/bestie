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
        'Shabnam ki tarah tum ho mere dil mein basi',
        'Tumhara pyaar hai meri zindagi ki roshni',
        'Har subah tumhara intezaar karta hun',
        'Tum ho to har din eid ka din lagta hai'
      ],
      author: 'Irfan'
    },
    {
      id: 2,
      title: 'Tumhari Muskaan',
      lines: [
        'Tumhari muskaan dekh kar dil khush ho jata hai',
        'Jaise phoolon mein khushboo, tumhare chehre mein noor hai',
        'Har pal tumhare saath guzarna chahta hun',
        'Tum ho meri duniya, mera sukoon'
      ],
      author: 'Irfan'
    },
    {
      id: 3,
      title: 'Ishq Ki Dastaan',
      lines: [
        'Ishq ki ye dastaan tumhare naam hai',
        'Dil ki har dhadak mein tumhara paigham hai',
        'Mohabbat mein tumhara hi khayal aata hai',
        'Tum ho meri rooh, mera imaan'
      ],
      author: 'Irfan'
    },
    {
      id: 4,
      title: 'Khwaabon Ki Malka',
      lines: [
        'Khwaabon ki malka ho tum meri',
        'Har raat tumhara intezaar karta hun',
        'Sapnon mein bhi tumhara chehra nazar aata hai',
        'Tum ho meri zindagi ka sahara'
      ],
      author: 'Irfan'
    },
    {
      id: 5,
      title: 'Dil Ki Baat',
      lines: [
        'Dil ki baat kehna mushkil hai',
        'Tumhare bina jeena mushkil hai',
        'Har lamha tumhare saath bitana chahta hun',
        'Tum ho meri mohabbat ka afsana'
      ],
      author: 'Irfan'
    },
    {
      id: 6,
      title: 'Tumhara Intezaar',
      lines: [
        'Tumhara intezaar karta rehta hun',
        'Tumhari awaaz sunne ko dil tadapta hai',
        'Har message mein tumhara pyaar milta hai',
        'Tum ho meri zindagi ki khushi'
      ],
      author: 'Irfan'
    },
    {
      id: 7,
      title: 'Mohabbat Ki Raat',
      lines: [
        'Mohabbat ki raat mein tumhara khayal aaya',
        'Dil mein ek ajeeb sa ehsaas aaya',
        'Tumhare pyaar mein doob jana chahta hun',
        'Tum ho meri zindagi ka maqsad'
      ],
      author: 'Irfan'
    },
    {
      id: 8,
      title: 'Pyaar Ka Ehsaas',
      lines: [
        'Pyaar ka ehsaas tumhare saath aaya',
        'Dil mein ek naya jazbaat aaya',
        'Tumhare bina sab kuchh soona lagta hai',
        'Tum ho meri rooh ka hissa'
      ],
      author: 'Irfan'
    },
    {
      id: 9,
      title: 'Tumhara Saath',
      lines: [
        'Tumhara saath ho to koi gham nahi',
        'Tumhare pyaar mein koi kam nahi',
        'Har mushkil aasan lagti hai tumhare saath',
        'Tum ho meri zindagi ki raunak'
      ],
      author: 'Irfan'
    },
    {
      id: 10,
      title: 'Dil Se Dil Tak',
      lines: [
        'Dil se dil tak ka ye rishta hai',
        'Mohabbat mein tumhara hi qissa hai',
        'Har pal tumhare saath jeena chahta hun',
        'Tum ho meri zindagi ka nasha'
      ],
      author: 'Irfan'
    },
    {
      id: 11,
      title: 'Shabnam Ki Tarah',
      lines: [
        'Shabnam ki tarah tum ho mere dil mein',
        'Subah ki pehli kiran ki tarah',
        'Tumhara pyaar hai meri zindagi mein',
        'Tum ho mera sabse haseen sapna'
      ],
      author: 'Irfan'
    },
    {
      id: 12,
      title: 'Mohabbat Ka Rang',
      lines: [
        'Mohabbat ka rang tumhare naam hai',
        'Dil ki har beat mein tumhara paigham hai',
        'Pyaar ki ye duniya tumhare saath hai',
        'Tum ho meri zindagi ka imaan'
      ],
      author: 'Irfan'
    },
    {
      id: 13,
      title: 'Tumhara Khayal',
      lines: [
        'Tumhara khayal dil mein basa hai',
        'Mohabbat mein tumhara hi raaja hai',
        'Har pal tumhare saath rehna chahta hun',
        'Tum ho meri zindagi ka sahara'
      ],
      author: 'Irfan'
    },
    {
      id: 14,
      title: 'Pyaar Ki Shaam',
      lines: [
        'Pyaar ki shaam tumhare saath hai',
        'Dil mein bas tumhara hi khayal hai',
        'Mohabbat mein tumhara intezaar hai',
        'Tum ho meri zindagi ka ujala'
      ],
      author: 'Irfan'
    },
    {
      id: 15,
      title: 'Dil Ki Duniya',
      lines: [
        'Dil ki duniya mein bas tum ho',
        'Mohabbat ki raah mein bas tum ho',
        'Har khushi mein tumhara saath chahiye',
        'Tum ho meri zindagi ki raunak'
      ],
      author: 'Irfan'
    },
    {
      id: 16,
      title: 'Tumhara Pyaar',
      lines: [
        'Tumhara pyaar hai meri zindagi',
        'Tumhari muskaan hai meri khushi',
        'Har pal tumhare saath bitana chahta hun',
        'Tum ho mera sabse pyaara sapna'
      ],
      author: 'Irfan'
    },
    {
      id: 17,
      title: 'Mohabbat Ka Jazbaat',
      lines: [
        'Mohabbat ka jazbaat tumhare saath hai',
        'Dil ki har baat tumhare saath hai',
        'Pyaar mein tumhara hi intezaar hai',
        'Tum ho meri zindagi ka maqsad'
      ],
      author: 'Irfan'
    },
    {
      id: 18,
      title: 'Tumhara Saath',
      lines: [
        'Tumhara saath ho to sab kuchh hai',
        'Tumhare bina kuchh bhi nahi hai',
        'Mohabbat mein tumhara hi naam hai',
        'Tum ho meri zindagi ka afsana'
      ],
      author: 'Irfan'
    },
    {
      id: 19,
      title: 'Pyaar Ka Ehsaas',
      lines: [
        'Pyaar ka ehsaas tumhare saath aaya',
        'Dil mein ek naya jazbaat aaya',
        'Mohabbat mein tumhara hi khayal hai',
        'Tum ho meri rooh ka hissa'
      ],
      author: 'Irfan'
    },
    {
      id: 20,
      title: 'Hamesha Ke Liye',
      lines: [
        'Hamesha ke liye tumhara saath chahiye',
        'Zindagi bhar tumhara pyaar chahiye',
        'Har pal tumhare saath rehna hai',
        'Tum ho meri zindagi ki sab se badi khushi'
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