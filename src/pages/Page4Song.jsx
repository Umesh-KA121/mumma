import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useBackgroundAudio } from '../context/AudioContext';
import { FloatingDecorations, LilyBlossom } from '../components/Decorations';

export default function Page4Song() {
  const { isPlaying, togglePlay } = useBackgroundAudio();
  const { songSection } = birthdayConfig;

  return (
    <section className="page-stage bg-textured-burgundy" aria-label="A Song That Reminds Me of You">
      <FloatingDecorations variant="dark" />

      <div className="page-container">
        <div className="song-page-wrap">
          <h2 className="song-heading">
            {songSection.headingPrefix} <em>{songSection.headingHighlight}</em>{' '}
            {songSection.headingSuffix}
          </h2>

          <div className="vinyl-stage">
            <div className="vinyl-flower vinyl-flower--tr">
              <LilyBlossom size={118} />
            </div>
            <div className="vinyl-flower vinyl-flower--bl">
              <LilyBlossom size={108} />
            </div>

            <button
              type="button"
              className={`vinyl-record-btn ${isPlaying ? 'is-spinning' : ''}`}
              onClick={togglePlay}
              onDoubleClick={togglePlay}
              aria-label={isPlaying ? 'Pause song on vinyl record' : 'Play song on vinyl record'}
              title={isPlaying ? 'Click to pause' : 'Click to play'}
            >
              <div className="vinyl-center-label">
                <span>Our</span>
                <span className="vinyl-spindle" />
                <span>Song</span>
              </div>
            </button>
          </div>

          <p className="vinyl-prompt">
            {isPlaying ? songSection.vinylPromptPlaying : songSection.vinylPromptIdle}
          </p>

          <div className="song-info-card">
            <h3 className="song-title">{songSection.songTitle}</h3>
            <p className="song-artist">{songSection.songArtist}</p>
            <p className="song-dedication">{songSection.dedicationMessage}</p>
            <button type="button" className="song-inline-toggle" onClick={togglePlay}>
              {isPlaying ? 'Pause Melody' : 'Play Melody'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
