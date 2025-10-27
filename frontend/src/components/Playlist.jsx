import React, { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import "./Playlist.css";

const Playlist = forwardRef(({ onSongSelect }, ref) => {
  const [songs, setSongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // 🔍 recherche

  useEffect(() => {
    fetch("http://localhost:5050/les_hits")
      .then((res) => res.json())
      .then((data) => setSongs(data))
      .catch((err) => console.error("❌ Erreur fetch:", err));
  }, []);

  // Expose une méthode updateSongs via ref
  useImperativeHandle(ref, () => ({
    updateSongs: (newSongs) => {
      setSongs(newSongs);
    }
  }));

  // 🔎 Filtrer les chansons selon la recherche
  const filteredSongs = songs.filter((song) => {
    const term = searchTerm.toLowerCase();
    return (
      (song.title && song.title.toLowerCase().includes(term)) ||
      (song.artist && song.artist.toLowerCase().includes(term)) ||
      (song.album && song.album.toLowerCase().includes(term))
    );
  });

  return (
    <div className="playlist">
      <p className="playlist-name">Playlist</p>

      {/* 🔍 Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher une chanson, un artiste ou un album..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      {/* 🎵 Liste filtrée */}
      {filteredSongs.map((song, i) => {
        const title = song.title || `Titre inconnu #${i + 1}`;
        const artist = song.artist || "Artiste inconnu";
        const cover = song.cover || "/images/default-cover.jpg";
        const url = song.url || null;

        const songData = { title, artist, cover, url };

        return (
          <div
            className="song-item"
            key={i}
            onClick={() => {
              if (url && typeof onSongSelect === "function") {
                onSongSelect(songData, i, filteredSongs); // on garde la liste filtrée
              } else {
                console.warn("⚠️ onSongSelect n’est pas une fonction !");
              }
            }}
          >
            <img
              className="song-cover"
              src={cover}
              alt={title}
              onError={(e) => (e.target.src = "/images/default-cover.jpg")}
            />
            <div className="song-info">
              <div className="song-texts">
                <div className="song-title">{title}</div>
                <div className="song-artist">{artist}</div>
              </div>
              <div className="manage-music">
                <img src="/images/menu.png" alt="Menu" className="menu" />
              </div>
            </div>
          </div>
        );
      })}

      {/* Aucun résultat trouvé */}
      {filteredSongs.length === 0 && (
        <p className="no-result">Aucun résultat trouvé 😢</p>
      )}
    </div>
  );
});

export default Playlist;
