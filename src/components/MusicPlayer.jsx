import { useEffect, useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";

import weddingMusic from "../assets/music/wedding-music.mp3";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
    }
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Unable to play music:", error);
      setIsPlaying(false);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingMusic}
        loop
        preload="metadata"
      />

      <button
        className={isPlaying ? "music-button playing" : "music-button"}
        type="button"
        onClick={toggleMusic}
        aria-label={
          isPlaying
            ? "Pause background music"
            : "Play background music"
        }
        title={isPlaying ? "Pause music" : "Play music"}
      >
        <span className="music-icon">
          {isPlaying ? (
            <Pause size={20} fill="currentColor" />
          ) : (
            <Music2 size={21} />
          )}
        </span>

        <span className="music-text">
          {isPlaying ? "Pause" : "Music"}
        </span>
      </button>
    </>
  );
}

export default MusicPlayer;