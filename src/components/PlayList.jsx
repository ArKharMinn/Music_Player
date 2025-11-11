import React from "react";

const Playlist = ({ playlist, currentTrackIndex, selectTrack }) => {
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "15px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h3
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          marginBottom: "10px",
          color: "#333",
        }}
      >
        Playlist
      </h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {playlist.map((track, index) => (
          <li
            key={index}
            onClick={() => selectTrack(index)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px",
              marginBottom: "5px",
              borderRadius: "10px",
              cursor: "pointer",
              backgroundColor:
                index === currentTrackIndex ? "#e0e7ff" : "transparent",
              fontWeight: index === currentTrackIndex ? "bold" : "normal",
            }}
          >
            <img
              src={track.cover}
              alt={track.title}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
            <div>
              <p style={{ margin: 0 }}>{track.title}</p>
              <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>
                {track.artist}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Playlist;
