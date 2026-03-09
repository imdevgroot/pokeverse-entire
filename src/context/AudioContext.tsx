'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface AudioContextType {
  muted: boolean;
  toggleMute: () => void;
  playPokemonCry: (id: number) => void;
}

const AudioCtx = createContext<AudioContextType>({
  muted: false,
  toggleMute: () => {},
  playPokemonCry: () => {},
});

export function AudioProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  const playPokemonCry = useCallback((id: number) => {
    if (typeof window === 'undefined') return;
    try {
      const url = `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;
      const audio = new Audio(url);
      audio.muted = muted;
      if (!muted) audio.play().catch(() => {});
    } catch {}
  }, [muted]);

  return (
    <AudioCtx.Provider value={{ muted, toggleMute, playPokemonCry }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  return useContext(AudioCtx);
}
