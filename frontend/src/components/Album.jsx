import React, { useEffect, useState, useRef } from "react";
import "./Album.css";
import Playlist from "./Playlist";

export default function Album({ onSongSelect = () => { } }) {
  const playlistRef = useRef();
  const [albums, setAlbums] = useState([]);
  const [showPlaylist, setShowPlaylist] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5050/albums")
      .then((res) => res.json())
      .then((data) => setAlbums(data.albums))
      .catch((err) => console.error("Erreur récupération albums :", err));
  }, []);

  const handleAlbumClick = (albumName) => {
    console.log("🎵 Album cliqué :", albumName);

    fetch(`http://localhost:5050/musics?album=${encodeURIComponent(albumName)}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("🎶 Musiques récupérées :", data.musics);

        if (playlistRef.current?.updateSongs) {
          playlistRef.current.updateSongs(data.musics || []);
          setShowPlaylist(true);
        } else {
          console.warn("⚠️ playlistRef.current est null !");
        }
      });
  };

  return (
    <div className="music-cover">
      <div className="liste-cover">
        {albums.map((a, index) => (
          <div
            key={index}
            className="album-item"
            onClick={() => handleAlbumClick(a.album)}
          >
            <img src={a.cover_url} alt={a.album} className="cover" />
            {/* <div className="album-title">{a.album}</div> */}
          </div>
        ))}
      </div>
      <div className={`playlist-wrapper ${showPlaylist ? "visible" : "hidden"}`}>
        <Playlist ref={playlistRef} onSongSelect={onSongSelect} />
      </div>


    </div>
  );
}
