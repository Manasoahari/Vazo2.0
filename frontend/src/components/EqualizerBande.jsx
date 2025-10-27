import React, { useEffect, useRef, useState } from "react";

const FREQUENCIES = [60, 170, 350, 1000, 3500, 10000, 14000, 16000];

export default function Equalizer8Bands({ currentAudio }) {
  const audioContextRef = useRef(null);
  const sourceRef = useRef(null);
  const filtersRef = useRef([]);
  const [gains, setGains] = useState(Array(FREQUENCIES.length).fill(0)); // 0 dB par défaut

  useEffect(() => {
    if (!currentAudio?.current) return;
  
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
  
    if (ctx.state === "suspended") {
      ctx.resume();
    }
  
    // Si la source n'existe pas, la créer
    if (!sourceRef.current) {
      sourceRef.current = ctx.createMediaElementSource(currentAudio.current);
  
      // Créer les filtres et les connecter
      filtersRef.current = FREQUENCIES.map((freq) => {
        const filter = ctx.createBiquadFilter();
        filter.type = "peaking";
        filter.frequency.value = freq;
        filter.Q.value = 1;
        filter.gain.value = 0;
        return filter;
      });
  
      // Chaîne source -> filtres en série -> destination
      let nodeChain = sourceRef.current;
      filtersRef.current.forEach((filter) => {
        nodeChain.connect(filter);
        nodeChain = filter;
      });
      nodeChain.connect(ctx.destination);
    }
  
    // Ne rien faire si la source est déjà créée
  
    // Le nettoyage ne déconnecte pas la source pour éviter recréation
    return () => {
      if (filtersRef.current.length > 0) {
        filtersRef.current.forEach((filter) => filter.disconnect());
        filtersRef.current = [];
      }
      // Ne pas déconnecter la source ni fermer le contexte ici, 
      // sinon on perd la source et ça recrée à nouveau, provoquant l'erreur.
    };
  }, [currentAudio]);
  
}
