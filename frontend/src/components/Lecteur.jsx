import './Lecteur.css';
import { useEffect } from 'react';  

export default function Lecteur({
  currentSong,
  currentAudio,
  handleAudioUpdate,
  musicCurrentTime,
  musicTotalLength,
  audioProgress,
  handleMusicProgress,
  isAudioPlaying,
  handleAudioPlay,
  playPrev,
  playNext,
  playRandom
}) {
  // ✅ Lance la lecture quand une nouvelle chanson est chargée
  useEffect(() => {
    if (currentSong && currentAudio?.current) {
      currentAudio.current.play();
    }
  }, [currentSong, currentAudio]);

  return (
    <div className="music-player-container">
      <audio
      ref={currentAudio}
      src={currentSong ? currentSong.url : undefined}  // ✅ on change vraiment la source
      onTimeUpdate={handleAudioUpdate}
      onEnded={playNext} // optionnel : passer automatiquement à la suivante
      />


      <div className="music-player-details">
        <div className="music-info">
          <div className="music-player">Vazo</div>

          {currentSong ? (
            <>
              <div className="music-title">{currentSong.title}</div>
              <div className="singer">{currentSong.artist}</div>
            </>
          ) : (
            <>
              <div className="music-title">Aucune musique</div>
              <div className="singer">Sélectionnez une chanson</div>
            </>
          )}
        </div>

        {currentSong && (
          <img
            src={currentSong.cover}
            alt={currentSong.title}
            className="music-image"
          />
        )}
      </div>

      <div className="music-player-controller">
        <div className="duration-music">
          <div className="current-time">{musicCurrentTime}</div>
          <div className="end-time">{musicTotalLength}</div>
        </div>

        <input
          type="range"
          name="music-bar"
          className="music-bar"
          value={audioProgress}
          onChange={handleMusicProgress}
        />
        {/* <Waveform currentAudio={currentAudio}  /> */}
        <div className="controls">
                      <img
            src="/images/previous-lecteur.png"
            alt="previous"
            className="previous"
            onClick={playPrev}
          />
          <img
            src={
              isAudioPlaying
                ? "/images/pause-lecteur.png"
                : "/images/play-lecteur.png"
            }
            alt="play or pause"
            className="play pause"
            onClick={handleAudioPlay}
          />
          <img
            src="/images/next-lecteur.png"
            alt="next"
            className="next"
            onClick={playNext}
            
          />
        </div>
        {/* <Equalizer currentSong={currentSong} isAudioPlaying={isAudioPlaying} /> */}
      </div>
    </div>
  );
}
