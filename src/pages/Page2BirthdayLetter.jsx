import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations, HeartIcon, SparkleIcon } from '../components/Decorations';

export default function Page2BirthdayLetter() {
  const { birthdayLetter, recipientName } = birthdayConfig;

  return (
    <section className="page-stage bg-textured-cream" aria-label="Birthday Letter">
      <FloatingDecorations variant="light" />

      <div className="page-container">
        <div className="intro-letter-wrap">
          <h2 className="intro-letter-heading">
            <strong>{birthdayLetter.salutationHighlight}</strong> <strong>{birthdayLetter.salutationRest}</strong>
          </h2>

          {birthdayLetter.paragraphs.map((paragraph, index) => (
            <p key={index} className="intro-letter-body">
              {paragraph}
            </p>
          ))}

          <p className="intro-letter-handwritten">Always celebrating you, {recipientName}</p>

          <div className="intro-stickers-row">
            <div className="face-sticker" style={{ transform: 'rotate(-5deg)' }}>
              <img src={birthdayLetter.leftPhoto} alt="Happy memory portrait" />
              <SparkleIcon
                size={20}
                color="#601B1D"
                style={{ position: 'absolute', top: '-8px', right: '-4px' }}
              />
            </div>

            <div className="birthday-pin-badge" aria-label={birthdayLetter.badgeText}>
              <HeartIcon size={15} color="#8B5458" style={{ marginBottom: '4px' }} />
              <span>HAPPY</span>
              <span>BIRTHDAY!</span>
            </div>

            <div className="face-sticker" style={{ transform: 'rotate(5deg)' }}>
              <img src={birthdayLetter.rightPhoto} alt="Joyful celebration portrait" />
              <HeartIcon
                size={18}
                color="#601B1D"
                style={{ position: 'absolute', bottom: '-4px', left: '-4px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
