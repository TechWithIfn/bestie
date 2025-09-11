import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  Play,
  Pause,
  Heart,
  Headphones,
  Disc,
  Shuffle,
  Repeat,
} from "lucide-react";
import { useInView } from "react-intersection-observer";

interface Song {
  id: number;
  title: string;
  artist: string;
  src: string;
  duration: string;
  cover: string;
}

const MusicSection: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const audioRef = useRef<HTMLAudioElement>(null);

  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);

  // 🎵 Playlist with public links (use public/audio OR GitHub raw links)
  const songs: Song[] = [
    {
      id: 1,
      title: "Tum Hi Ho",
      artist: "Aashiqui 2 - Arijit Singh",
      // Example using GitHub/Dropbox raw link
      src: "https://www.dropbox.com/s/abcd1234/tum-hi-ho.mp3?raw=1",
      duration: "4:22",
      cover:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
    {
      id: 2,
      title: "Tere Bina",
      artist: "Heropanti - Mustafa Zahid",
      src: "/audio/tere-bina.mp3", // if inside public/audio folder
      duration: "4:15",
      cover:
        "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
    {
      id: 3,
      title: "Sarphira Sa Main Musafir",
      artist: "Tamasha - Arijit Singh",
      src: "/audio/sarphira-sa-main-musafir.mp3",
      duration: "3:58",
      cover:
        "https://images.pexels.com/photos/1382735/pexels-photo-1382735.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
    {
      id: 4,
      title: "Dhoonde Akhiyaan",
      artist: "Bhaag Milkha Bhaag - Javed Bashir",
      src: "/audio/dhoonde-akhiyaan.mp3",
      duration: "4:45",
      cover:
        "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
    {
      id: 5,
      title: "Dil Ka Jo Haal Hai",
      artist: "Pyaar Kiya To Darna Kya - Udit Narayan",
      src: "/audio/dil-ka-jo-haal-hai.mp3",
      duration: "5:12",
      cover:
        "https://images.pexels.com/photos/1024866/pexels-photo-1024866.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
  ];

  // Load metadata & time updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleEnded = () => {
      if (isRepeating) {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentSong, isRepeating]);

  // Volume updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    let nextIndex;
    if (isShuffled) {
      do {
        nextIndex = Math.floor(Math.random() * songs.length);
      } while (nextIndex === currentSong);
    } else {
      nextIndex = (currentSong + 1) % songs.length;
    }
    setCurrentSong(nextIndex);
    setCurrentTime(0);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const prevSong = () => {
    const prevIndex = (currentSong - 1 + songs.length) % songs.length;
    setCurrentSong(prevIndex);
    setCurrentTime(0);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const newTime = (parseFloat(e.target.value) / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const getProgressPercentage = () => {
    if (!duration) return 0;
    return (currentTime / duration) * 100;
  };

  return (
    <section
      id="music"
      className="py-12 sm:py-20 px-2 sm:px-4 lg:px-8 bg-gradient-to-br from-purple-900 via-rose-900 to-pink-900 relative overflow-hidden w-full"
    >
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={songs[currentSong].src}
        preload="auto"
        className="hidden"
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-8 sm:mb-16"
        >
          <Headphones className="w-16 h-16 text-white mx-auto mb-4 animate-pulse" />
          <h2 className="text-5xl font-bold text-white mb-2">Romantic Melodies</h2>
          <p className="text-lg text-white/70">Songs that speak to the heart 🎵</p>
        </motion.div>

        {/* Player */}
        {/* ... (baaki tumhara pura player code same hai, maine change nahi kiya) ... */}

      </div>
    </section>
  );
};

export default MusicSection;
