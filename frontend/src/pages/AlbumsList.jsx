import { AccueilHeader } from "../components/AccueilHeader";
import Lecteur from "../components/Lecteur";
import Playlist from "../components/Playlist";
import { useState, useRef, useEffect } from 'react';
import Album from "../components/Album";
import './AlbumsList.css';

export function AlbumsList() {
  const [currentSong, setCurrentSong] = useState(null);
  const [audioProgress, setAudioProgress] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicCurrentTime, setMusicCurrentTime] = useState('00:00');
  const [musicTotalLength, setMusicTotalLength] = useState('--:--');

  const currentAudio = useRef(); // référence audio
  const [playlist, setPlaylist] = useState([]);     // toutes les chansons
  const [currentIndex, setCurrentIndex] = useState(null);

  // ✅ Met à jour la progression du slider
  const handleMusicProgress = (e) => {
    if (!currentAudio.current) return;
    setAudioProgress(e.target.value);
    currentAudio.current.currentTime = e.target.value * currentAudio.current.duration / 100;
  };

  // ✅ Play/Pause sur clic bouton
  const handleAudioPlay = () => {
    if (!currentAudio.current) return;

    if (currentAudio.current.paused) {
      currentAudio.current.play();
      setIsAudioPlaying(true);
    } else {
      currentAudio.current.pause();
      setIsAudioPlaying(false);
    }
  };

  // ✅ Sélectionne une chanson depuis Playlist
  const handleSongSelect = (song, index, allSongs) => {
    console.log("✅ handleSongSelect allSongs =", allSongs?.length, "chansons");
    setPlaylist(allSongs);
    setCurrentIndex(index);
    setCurrentSong(song);
  };

  // ✅ Next
  const playNext = () => {
    if (!playlist || playlist.length === 0 || currentIndex === null) {
      console.warn("⛔ Impossible NEXT : playlist vide ou aucune chanson en cours");
      return;
    }
    const nextIndex = (currentIndex + 1) % playlist.length;
    setCurrentIndex(nextIndex);
    setCurrentSong(playlist[nextIndex]);
  };

  // ✅ Prev
  const playPrev = () => {
    if (!playlist || playlist.length === 0 || currentIndex === null) {
      console.warn("⛔ Impossible PREV : playlist vide ou aucune chanson en cours");
      return;
    }
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    setCurrentIndex(prevIndex);
    setCurrentSong(playlist[prevIndex]);
  };

  // ✅ Lecture aléatoire
  const playRandom = () => {
    if (!playlist || playlist.length === 0) return;
    const randomIndex = Math.floor(Math.random() * playlist.length);
    setCurrentIndex(randomIndex);
    setCurrentSong(playlist[randomIndex]);
  };

  // ✅ Met à jour le temps / progression
  const handleAudioUpdate = () => {
    if (!currentAudio.current) return;

    // durée totale
    let minutes = Math.floor(currentAudio.current.duration / 60);
    let seconds = Math.floor(currentAudio.current.duration % 60);
    let total = `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
    setMusicTotalLength(total);

    // temps actuel
    let currentMin = Math.floor(currentAudio.current.currentTime / 60);
    let currentSec = Math.floor(currentAudio.current.currentTime % 60);
    let now = `${currentMin < 10 ? `0${currentMin}` : currentMin}:${currentSec < 10 ? `0${currentSec}` : currentSec}`;
    setMusicCurrentTime(now);

    const progress = parseInt((currentAudio.current.currentTime / currentAudio.current.duration) * 100);
    setAudioProgress(isNaN(progress) ? 0 : progress);
  };

  // ✅ Lecture automatique dès que currentSong change
  useEffect(() => {
    if (currentSong && currentAudio.current) {
      console.log("🎵 Nouveau morceau :", currentSong.title);
  
      // Petit délai pour être sûr que src est mis à jour
      setTimeout(() => {
        currentAudio.current.play()
          .then(() => setIsAudioPlaying(true))
          .catch(err => console.warn("⏸ Lecture auto bloquée :", err));
      }, 100);
    }
  }, [currentSong]);
  

  return (
    <>
      <title>Page d&apos;accueil</title>

      <AccueilHeader />
      <Album onSongSelect={handleSongSelect} />
      <Lecteur />
      {/* Sidebar */}
      <div className="sidebar-accueil">
        <div className="menu-sidebar">
          <div className="profile-container">
            <img className="profile-image" src="/images/steeven.jpg" alt="Profil de l'utilisateur" />
            <p className="profile-name">Steeven Zengu</p>
          </div>
          <div className="composant-menu">
            <div className="composant">
              <img className="logo-composant" src="/images/accueil.png" alt="Image d'accueil" />
              <p className="nom-composant">Accueil</p>
            </div>

            <div className="composant">
              <img className="logo-composant" src="/images/projet.png" alt="Image d'un dossier" />
              <p className="nom-composant">Projet</p>
            </div>

            <div className="composant">
              <img className="logo-composant" src="/images/son-onde.png" alt="Image d'un son d'onde" />
              <p className="nom-composant">My Musics</p>
            </div>
            <div className="composant">
              <img className="logo-composant" src="/images/artist.png" alt="Artist" />
              <p className="nom-composant">Artists</p>
            </div>
            <div className="composant">
              <img className="logo-composant" src="/images/playlist.png" alt="playlist" />
              <p className="nom-composant">Playlists</p>
            </div>
            <div className="composant">
              <img className="logo-composant" src="/images/album.png" alt="Albums" />
              <p className="nom-composant">Albums</p>
            </div>
            <div className="composant">
              <img className="logo-composant" src="/images/musical-note.png" alt="Note-Musique" />
              <p className="nom-composant">Songs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Conteneur principal */}
      <div className="container-music">
        {/* Liste des chansons */}
        <section className="music-list-section">
          <Playlist onSongSelect={handleSongSelect}/>
          {/* <Album onSongSelect={handleSongSelect} /> */}
          {/* <Album onSongSelect={handleSongSelect} /> */}
          
        </section>
        {/* <section className="music-list-section">
        <Album onSongSelect={handleSongSelect} />
        </section> */}
        

        {/* Lecteur */}
        <section className="music-player">
          <Lecteur
            currentSong={currentSong} 
            currentAudio={currentAudio}
            handleAudioUpdate={handleAudioUpdate}
            musicCurrentTime={musicCurrentTime}
            musicTotalLength={musicTotalLength}
            audioProgress={audioProgress}
            handleMusicProgress={handleMusicProgress}
            isAudioPlaying={isAudioPlaying}
            handleAudioPlay={handleAudioPlay}
            playNext={playNext}
            playPrev={playPrev}
            playRandom={playRandom}
          />
        </section>
      </div>
    </>
  );
}
