import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  Music,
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

  const songs: Song[] = [
    {
      id: 1,
      title: "Tum Hi Ho",
      artist: "Aashiqui 2 - Arijit Singh",
      src: "https://jumpshare.com/s/GVygfyLsE56GhEuQzMM0",
      duration: "4:22",
      cover:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    },
    {
      id: 2,
      title: "Tere Bina",
      artist: "Heropanti - Mustafa Zahid",
      src: "/audio/tere-bina.mp3",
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
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 mb-8">
          <div className="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Album Art */}
            <motion.div
              animate={{ rotate: isPlaying ? [0, 360] : 0 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-2xl border-4 border-white/30"
            >
              <img
                src={songs[currentSong].cover}
                alt={songs[currentSong].title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Controls */}
            <div className="flex-1 w-full">
              <h3 className="text-2xl font-bold text-white">{songs[currentSong].title}</h3>
              <p className="text-lg text-white/70 mb-4">{songs[currentSong].artist}</p>

              {/* Progress bar */}
              <div className="mb-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={getProgressPercentage()}
                  onChange={handleSeek}
                  className="w-full h-2 bg-white/20 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-sm text-white/70 mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-center space-x-4 mb-4">
                <button
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-3 rounded-full ${
                    isShuffled ? "bg-rose-500 text-white" : "bg-white/20 text-white"
                  }`}
                >
                  <Shuffle className="w-5 h-5" />
                </button>

                <button onClick={prevSong} className="p-3 rounded-full bg-white/20 text-white">
                  <SkipBack className="w-6 h-6" />
                </button>

                <button
                  onClick={togglePlay}
                  className="p-4 rounded-full bg-gradient-to-r from-rose-500 to-purple-500 text-white shadow-lg"
                >
                  {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                </button>

                <button onClick={nextSong} className="p-3 rounded-full bg-white/20 text-white">
                  <SkipForward className="w-6 h-6" />
                </button>

                <button
                  onClick={() => setIsRepeating(!isRepeating)}
                  className={`p-3 rounded-full ${
                    isRepeating ? "bg-rose-500 text-white" : "bg-white/20 text-white"
                  }`}
                >
                  <Repeat className="w-5 h-5" />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center space-x-3">
                <button onClick={() => setIsMuted(!isMuted)} className="text-white">
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="flex-1 h-1 bg-white/20 rounded-lg cursor-pointer"
                />
                <span className="text-sm text-white/70 w-10 text-right">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Playlist */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
            <Disc className="w-6 h-6 mr-2" /> Romantic Playlist
          </h3>
          <div className="space-y-3">
            {songs.map((song, index) => (
              <div
                key={song.id}
                onClick={() => {
                  setCurrentSong(index);
                  setIsPlaying(true);
                  setTimeout(() => audioRef.current?.play(), 100);
                }}
                className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer ${
                  index === currentSong ? "bg-rose-500/30" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                <img
                  src={song.cover}
                  alt={song.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-white font-medium">{song.title}</h4>
                  <p className="text-white/70 text-sm">{song.artist}</p>
                </div>
                <div className="text-white/60 text-sm">{song.duration}</div>
                {index === currentSong && isPlaying && (
                  <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Visualizer */}
        <div className="flex justify-center space-x-2 mt-8">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              animate={
                isPlaying
                  ? { scaleY: [0.3, 1, 0.3], opacity: [0.5, 1, 0.5] }
                  : { scaleY: 0.3, opacity: 0.3 }
              }
              transition={{ duration: 0.5 + i * 0.1, repeat: Infinity }}
              className="w-2 h-12 bg-gradient-to-t from-rose-400 to-purple-500 rounded-full origin-bottom"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
