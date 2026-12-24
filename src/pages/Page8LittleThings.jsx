import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  FloatingDecorations,
  FlowerSticker,
  HeartIcon,
  StarIcon,
} from '../components/Decorations';

export default function Page8LittleThings({ onReplay }) {
  const { littleThingsSection } = birthdayConfig;
  const { headingParts } = littleThingsSection;

  return (
    <section
      className="page-stage bg-textured-cream"
      aria-label="The Little Things That Make You My Favorite Person"
    >
      <FloatingDecorations variant="light" />

      <div className="page-container">
        <div className="little-things-wrap">
          <h2 className="little-things-heading">
            {headingParts.beforeYou} <em>{headingParts.youWord}</em> {headingParts.middle}{' '}
            <em>{headingParts.meWord}</em> {headingParts.afterMe}
          </h2>

          <div className="little-things-stage">
            <StarIcon
              size={20}
              color="#601B1D"
              className="star-scatter"
              style={{ top: '12%', left: '3%' }}
            />
            <StarIcon
              size={18}
              color="#8B5458"
              className="star-scatter"
              style={{ bottom: '18%', left: '5%' }}
            />
            <StarIcon
              size={20}
              color="#601B1D"
              className="star-scatter"
              style={{ top: '18%', right: '3%' }}
            />
            <StarIcon
              size={18}
              color="#8B5458"
              className="star-scatter"
              style={{ bottom: '16%', right: '5%' }}
            />

            {/* Vintage Camera Frame */}
            <div className="vintage-camera-frame">
              <div className="camera-top-bar">
                <span className="camera-flash" />
                <span className="camera-dot" />
              </div>
              <div className="vintage-camera-screen">
                <img src={littleThingsSection.cameraPhoto} alt="Captured warm smile" />
              </div>
              <div
                className="sticker-corner"
                style={{ bottom: '-12px', left: '-12px' }}
              >
                <FlowerSticker size={30} petalColor="#F9E5E4" centerColor="#601B1D" />
              </div>
            </div>

            {/* Tilted Scrapbook Polaroid with Gingham Tape */}
            <div className="polaroid-frame little-polaroid">
              <div className="polaroid-img-wrap">
                <img src={littleThingsSection.polaroidPhoto} alt="Cozy shared moment" />
              </div>
              <div className="gingham-accent" aria-hidden="true" />
            </div>

            {/* Handwritten Lined Notepad */}
            <div className="notepad-card">
              <h3 className="notepad-title">{littleThingsSection.notepadTitle}</h3>
              <ul className="notepad-list">
                {littleThingsSection.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="closing-banner">
            <p className="closing-message">{littleThingsSection.closingMessage}</p>
            <p className="closing-wish">
              {littleThingsSection.finalWish}{' '}
              <HeartIcon size={18} color="#601B1D" style={{ display: 'inline', verticalAlign: 'middle' }} />
            </p>
            <button type="button" className="replay-btn" onClick={onReplay}>
              <span aria-hidden="true">↺</span>
              <span>{littleThingsSection.replayButtonText}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
