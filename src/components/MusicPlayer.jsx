import React from 'react';
import { useBackgroundAudio } from '../context/AudioContext';
import { birthdayConfig } from '../config/birthdayConfig';

export default function MusicPlayer({ isDarkSurface }) {
  const { isPlaying, isMuted, togglePlay, toggleMute, audioError } = useBackgroundAudio();
  const toneClass = isDarkSurface ? 'music-pill--dark' : 'music-pill--light';
  const btnToneClass = isDarkSurface ? 'music-icon-btn--dark' : 'music-icon-btn--light';

  return (
    <div className="music-floating-wrap" role="region" aria-label="Background music player">
      <div className={`music-pill ${toneClass}`}>
        <button
          type="button"
          className={`music-icon-btn ${btnToneClass}`}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4.5" height="16" rx="1" />
              <rect x="13.5" y="4" width="4.5" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          )}
        </button>

        <div className={`music-eq ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <span className="music-track-label">
          {audioError
            ? 'Audio unavailable'
            : isPlaying
              ? birthdayConfig.songSection.songTitle
              : 'Birthday Song'}
        </span>

        <button
          type="button"
          className="music-mute-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 010 7.07" />
              <path d="M19.07 4.93a10 10 0 010 14.14" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
