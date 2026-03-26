"use client";

import  { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

type Song = {
  id: number;
  title: string;
  artist: string;
  src: string;
  image: string; // Added song cover image
  duration?: string;
};

const SONGS: Song[] = [
  {
    id: 1,
    title: "Dooron Dooron",
    artist: "Sreyansh Mehta",
    src: "/songs/Dooron Dooron Unplugged Paresh Pahuja 320 Kbps.mp3",
    image: "/images/5.jpeg",
    duration: "5:32",
  },
  {
    id: 2,
    title: "I GUESS I'M IN LOVE",
    artist: "Sreyansh Mehta",
    src: "/songs/Clinton Kane - I GUESS I'M IN LOVE (Official Video).mp3",
    image: "/images/6.jpeg",
    duration: "3:29",
  },
  {
    id: 3,
    title: "Everyone Adores You (at least I do)",
    artist: "Again Sreyansh Mehta",
    src: "/songs/Everyone Adores You (at least I do).mp3",
    image: "/images/7.jpeg",
    duration: "3:23",
  },
  {
    id: 4,
    title: "Can't Take My Eyes Off You",
    artist: "ig Sreyansh Mehta",
    src: "/songs/Frankie Valli - Can't Take My Eyes Off You (Official Audio).mp3",
    image: "/images/8.jpeg",
    duration: "3:22",
  },
    {
    id: 5,
    title: "Intolewd",
    artist: "for sure Sreyansh Mehta",
    src: "/songs/Intolewd.mp3",
    image: "/images/9.jpeg",
    duration: "1:20",
  },
    {
    id: 6,
    title: "UNDERSTAND",
    artist: "lets just say Sreyansh Mehta",
    src: "/songs/keshi - UNDERSTAND (Visualizer) [6DcUnqZqTvI].mp3",
    image: "/images/10.jpeg",
    duration: "2:30",
  },
      {
    id: 7,
    title: "Toothpaste Kisses",
    artist: "Sreyansh Mehta",
    src: "/songs/The Maccabees - Toothpaste Kisses.mp3",
    image: "/images/11.jpeg",
    duration: "2:32",
  },
        {
    id: 8,
    title: "Could You Love Me While I Hate Myself",
    artist: "Again Sreyansh Mehta",
    src: "/songs/zeph - could you love me while i hate myself (LYRIC VIDEO).mp3",
    image: "/images/12.jpeg",
    duration: "1:00",
  }
];

export default function MusicPage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState<Song>(SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.src = current.src;
    audioRef.current.load();

    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));

    const updateDuration = () =>
      setDuration(audioRef.current ? Math.floor(audioRef.current.duration) : null);
    const updateTime = () => {
      if (audioRef.current) setProgress(Math.floor(audioRef.current.currentTime));
    };

    audioRef.current.addEventListener("loadedmetadata", updateDuration);
    audioRef.current.addEventListener("timeupdate", updateTime);

    return () => {
      audioRef.current?.removeEventListener("loadedmetadata", updateDuration);
      audioRef.current?.removeEventListener("timeupdate", updateTime);
    };
  }, [current]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const fmt = (sec: number | null) => {
    if (!sec && sec !== 0) return "--:--";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('/images/back2.jpg')`,
      }}
    >
      
      <div
        className="w-[92%] h-[86vh] rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 
        shadow-2xl flex flex-row gap-6 p-6"
      >
        {/* LEFT SIDE */}
        <div className="flex-[0.55] flex flex-col items-center">
          {/* Artist Image */}
          <div className="w-[88%] h-[55%] bg-white/10 rounded-2xl overflow-hidden shadow-xl">
              <img
    // Keep the exact same image always
    src="/images/16.jpeg" // ← your static display image
    alt="Artist"
    className="w-full h-full object-cover"
  />
          </div>

          {/* Playlist */}
          <div className="w-[88%] mt-6 rounded-2xl p-4 overflow-auto scrollbar-none bg-white/10">
            <h3 className="text-white text-xl font-semibold mb-3">Playlist</h3>
            {SONGS.map((s) => (
              <div
                key={s.id}
                onClick={() => setCurrent(s)}
                className={`p-3 flex justify-between items-center rounded-lg cursor-pointer transition ${
                  current.id === s.id ? "bg-white/30" : "hover:bg-white/20"
                }`}
              >
                <div className="flex gap-3 items-center">
                  <img src={s.image} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <div className="text-white">{s.title}</div>
                    <div className="text-white/80 text-sm">{s.artist}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-white text-sm">{s.duration}</div>
                  {current.id === s.id && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                      className="p-2 rounded-full bg-white/20 hover:bg-white/40"
                    >
                      {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - Current Song */}
        <div className="flex-[0.45] flex flex-col items-center justify-between">
          <div className="w-full flex flex-col items-center">
            <div className="w-[86%] bg-white/10 rounded-2xl p-6 flex flex-col items-center shadow-lg">
              <div className="w-[56%] h-[260px] rounded-2xl overflow-hidden shadow-lg mb-4">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-conatin"
                />
              </div>

              <h2 className="text-2xl text-white font-semibold">{current.title}</h2>
              <p className="text-white/80">{current.artist}</p>

              <div className="w-full mt-5 flex items-center justify-center gap-6">
                <button
                  onClick={togglePlay}
                  className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>

                <div className="flex-1">
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className="bg-white h-2 rounded-full"
                      style={{ width: duration ? `${(progress / duration) * 100}%` : "0%" }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-white/60 mt-1">
                    <span>{fmt(progress)}</span>
                    <span>{fmt(duration)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[86%] mt-4 text-white/70 text-sm flex justify-between">
            <div>Sreyansh • Music Dashboard</div>
            <div>© {new Date().getFullYear()}</div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} />

      {/* Hide scrollbar */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      {/* BACK BUTTON */}
<a
  href="/"
  className="fixed bottom-6 right-1/4 -translate-x-1/2 w-14 h-14 rounded-full 
             bg-white/30 backdrop-blur-xl border border-white/40 
             flex items-center justify-center text-white text-2xl 
             hover:bg-white/50 transition-all shadow-lg"
>
  ←
</a>

    </div>
  );
}
