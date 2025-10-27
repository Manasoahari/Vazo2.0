import { useState, useEffect, useRef } from "react";

export default function LyricsPlayer({ audioSrc, lrcFile }) {
  const audioRef = useRef(null);
  const [lyrics, setLyrics] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const activeLineRef = useRef(null);

  // Charger le fichier LRC
  useEffect(() => {
    fetch(lrcFile)
      .then(res => res.text())
      .then(text => {
        const parsedLyrics = parseLRC(text);
        setLyrics(parsedLyrics);
      });
  }, [lrcFile]);

  // Mettre à jour la ligne active
  useEffect(() => {
    const audio = audioRef.current;
    const updateTime = () => {
      const currentTime = audio.currentTime;
      const index = lyrics.findIndex((line, i) => {
        const nextLine = lyrics[i + 1];
        return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
      });
      if (index !== -1) setCurrentLineIndex(index);
    };
    audio.addEventListener("timeupdate", updateTime);
    return () => audio.removeEventListener("timeupdate", updateTime);
  }, [lyrics]);

  // Scroll automatique
  useEffect(() => {
    if (activeLineRef.current) {
      activeLineRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [currentLineIndex]);

  return (
    <div style={{ width: "800px", margin: "20px auto" }}>
      <audio ref={audioRef} src={audioSrc} controls style={{ width: "100%" }} />
      <div
        style={{
          height: "200px",
          overflowY: "auto",
          marginTop: "20px",
          background: "#121212",
          color: "white",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        {lyrics.map((line, i) => (
          <p
            key={i}
            ref={i === currentLineIndex ? activeLineRef : null}
            style={{
              color: i === currentLineIndex ? "#1DB954" : "white",
              fontWeight: i === currentLineIndex ? "bold" : "normal",
              margin: "8px 0",
            }}
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}

// Parser LRC
function parseLRC(lrcText) {
  const lines = lrcText.split("\n");
  return lines
    .map(line => {
      const match = line.match(/\[(\d+):(\d+\.\d+)\](.*)/);
      if (match) {
        const minutes = parseInt(match[1], 10);
        const seconds = parseFloat(match[2]);
        return { time: minutes * 60 + seconds, text: match[3].trim() };
      }
      return null;
    })
    .filter(line => line !== null);
}
