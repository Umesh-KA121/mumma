import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useBackgroundAudio } from '../context/AudioContext';
import {
  EnvelopeSticker,
  FloatingDecorations,
  HeartIcon,
  SparkleIcon,
} from '../components/Decorations';

export default function Page1Welcome({ onOpenGift }) {
  const { startPlayback } = useBackgroundAudio();
  const { welcome, recipientName, birthdayDate } = birthdayConfig;

  const handleOpen = async () => {
    await startPlayback();
    onOpenGift();
  };

  return (
    <section className="page-stage bg-crumpled-burgundy" aria-label="Birthday Welcome Page">
      <FloatingDecorations variant="dark" />

      <div className="page-container">
        <div className="welcome-grid">
          {/* Left: Scrapbook Polaroid Cutout Cluster */}
          <div className="welcome-photo-cluster">
            <div className="welcome-photo-card">
              <img src={welcome.heroPhoto} alt={`${recipientName} portrait`} />

              <div className="welcome-thought-bubble" aria-hidden="true">
                <HeartIcon size={14} color="#601B1D" />
                <span>for Mumma</span>
              </div>

              <div className="welcome-envelope-sticker" aria-hidden="true">
                <EnvelopeSticker size={26} />
              </div>

              <div className="welcome-film-strip-hearts" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <HeartIcon key={idx} size={13} color="#601B1D" />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Greeting, Name, Date & Gift CTA */}
          <div className="welcome-copy">
            <SparkleIcon
              size={22}
              color="#F9E5E4"
              style={{ marginBottom: '0.5rem', animation: 'sparklePulse 3s ease-in-out infinite' }}
            />
            <h1 className="welcome-heading">{welcome.mainHeading}</h1>
            <p className="welcome-name">{welcome.displayName || recipientName}</p>
            <p className="welcome-date">{birthdayDate}</p>

            <p className="welcome-subtitle">{welcome.subtitle}</p>
            <p className="welcome-message">{welcome.openingMessage}</p>

            <button type="button" className="gift-cta-btn" onClick={handleOpen}>
              <HeartIcon size={18} color="#601B1D" />
              <span>{welcome.ctaLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
