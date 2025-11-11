import React, { useState, useRef, useEffect } from "react";
import Player from "./components/Player";
import Playlist from "./components/PlayList";

const initialPlaylist = [
  {
    title: "Ghost",
    artist: "Justin Bieber",
    url: "/music/ghost.mp3",
    cover: "/images/ghost.jpg",
  },
  {
    title: "Bye Bye Bye",
    artist: "NSYNC",
    url: "/music/NSYNC.mp3",
    cover: "/images/nsync.jpg",
  },
];

function App() {
  const [playlist] = useState(initialPlaylist);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const audioRef = useRef(null);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) =>
      prev === 0 ? playlist.length - 1 : prev - 1
    );
    setIsPlaying(true);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex, volume]);

  const selectTrack = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="App">
      <h1 className="text-center text-2xl font-bold my-4">
        🎵 React Music Player
      </h1>
      <Player
        track={playlist[currentTrackIndex]}
        isPlaying={isPlaying}
        handlePlayPause={handlePlayPause}
        handleNext={handleNext}
        handlePrev={handlePrev}
        volume={volume}
        handleVolumeChange={handleVolumeChange}
        audioRef={audioRef}
      />
      <Playlist
        playlist={playlist}
        currentTrackIndex={currentTrackIndex}
        selectTrack={selectTrack}
      />
    </div>
  );
}

export default App;
