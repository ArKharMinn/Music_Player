import React, { useState, useEffect } from "react";
import { FaPlay, FaPause, FaStepForward, FaStepBackward } from "react-icons/fa";
import "./Player.css";

const Player = ({
  track,
  isPlaying,
  handlePlayPause,
  handleNext,
  handlePrev,
  volume,
  handleVolumeChange,
  audioRef,
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Format seconds into mm:ss
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Update time as audio plays
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioDuration = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, [audioRef]);

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={track.cover}
        alt={track.title}
        style={{
          width: "200px",
          height: "200px",
          objectFit: "cover",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginBottom: "10px",
        }}
      />
      <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#333" }}>
        {track.title}
      </h2>
      <h4 style={{ color: "#666", marginBottom: "15px" }}>{track.artist}</h4>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "15px",
        }}
      >
        <button
          onClick={handlePrev}
          style={{ fontSize: "20px", cursor: "pointer" }}
        >
          <FaStepBackward />
        </button>
        <button
          onClick={handlePlayPause}
          style={{ fontSize: "24px", cursor: "pointer" }}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button
          onClick={handleNext}
          style={{ fontSize: "20px", cursor: "pointer" }}
        >
          <FaStepForward />
        </button>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={(e) => {
            audioRef.current.currentTime = e.target.value;
            setCurrentTime(e.target.value);
          }}
          style={{ width: "100%" }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "12px",
            color: "#555",
            marginTop: "2px",
          }}
        >
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume Control */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <label style={{ color: "#555" }}>Volume:</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          style={{ width: "150px" }}
        />
      </div>

      {isPlaying && <div className="loader"></div>}

      <audio ref={audioRef} src={track.url} />
    </div>
  );
};

export default Player;
