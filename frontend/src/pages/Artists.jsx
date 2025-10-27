import { useEffect, useState } from "react";

export function Artists() {
  const [artists, setArtists] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5050/artists")
      .then(res => res.json())
      .then(data => setArtists(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="artists-page">
      <h2>🎤 Tous les artistes</h2>
      <div className="artists-grid">
        {artists.map((artist, i) => (
          <div key={i} className="artist-card">
            <img src={artist.cover} alt={artist.name} className="artist-cover" />
            <p>{artist.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
