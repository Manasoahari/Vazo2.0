import { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

export default function WaveTest() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#ff0",
      progressColor: "red",
      height: 100,
      barWidth: 2,
      responsive: true,
    });

    ws.load("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");

    return () => ws.destroy();
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "120px", background: "#222" }} />;
}
