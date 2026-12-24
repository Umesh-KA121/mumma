import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // Create persistent single HTMLAudioElement once at root level
  useEffect(() => {
    const audio = new Audio(birthdayConfig.songSection.audioSrc);
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = 'auto';

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => setAudioError(true);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    setHasInteracted(true);
    try {
      await audio.play();
      setAudioError(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasInteracted(true);
    if (audio.paused) {
      try {
        await audio.play();
        setAudioError(false);
      } catch {
        setAudioError(true);
      }
    } else {
      audio.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        hasInteracted,
        audioError,
        startPlayback,
        togglePlay,
        toggleMute,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useBackgroundAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useBackgroundAudio must be used inside AudioProvider');
  }
  return ctx;
}
