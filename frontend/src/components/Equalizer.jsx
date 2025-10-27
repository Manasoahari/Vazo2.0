import { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

export default function Equalizer({ currentSong, isAudioPlaying }) {
  const waveformRef = useRef(null);
  const wavesurferRef = useRef(null);

  useEffect(() => {
    if (!waveformRef.current) return;

    // ✅ Crée WaveSurfer une seule fois
    if (!wavesurferRef.current) {
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: "#4caf50",   // couleur waveform
        progressColor: "#ff9800", // couleur partie jouée
        height: 60,
        responsive: true,
        barWidth: 2,
        barGap: 1,
      });
    }
  }, []);

  // ✅ Charge un nouveau fichier quand la chanson change
  useEffect(() => {
    if (currentSong?.url && wavesurferRef.current) {
      wavesurferRef.current.load(currentSong.url);
    }
  }, [currentSong]);

  // ✅ Play/pause en fonction de ton lecteur
  useEffect(() => {
    if (!wavesurferRef.current) return;
    if (isAudioPlaying) {
      wavesurferRef.current.play();
    } else {
      wavesurferRef.current.pause();
    }
  }, [isAudioPlaying]);

  return <div ref={waveformRef} style={{ width: "100%", height: "60px" }} />;
}
