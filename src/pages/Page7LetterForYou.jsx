import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations, FlowerSticker, SparkleIcon } from '../components/Decorations';

export default function Page7LetterForYou() {
  const { longLetterSection, senderName } = birthdayConfig;

  return (
    <section className="page-stage bg-crumpled-burgundy" aria-label="Everything I Never Say Enough">
      <FloatingDecorations variant="dark" />

      <div className="page-container">
        <div className="letter-split">
          {/* Left: Vertical Photo Strip + Overlapping Polaroid */}
          <div className="letter-collage-side">
            <div className="photo-strip" aria-label="Memory photo strip">
              {longLetterSection.stripImages.map((src, idx) => (
                <img key={idx} src={src} alt={`Scrapbook strip memory ${idx + 1}`} />
              ))}
            </div>

            <div className="polaroid-frame letter-main-polaroid">
              <div className="washi-tape" />
              <div className="polaroid-img-wrap">
                <img
                  src={longLetterSection.mainPolaroid}
                  alt={longLetterSection.mainPolaroidCaption}
                />
              </div>
              <p className="polaroid-caption">{longLetterSection.mainPolaroidCaption}</p>

              <div className="sticker-corner sticker-corner--br">
                <FlowerSticker size={32} petalColor="#F9E5E4" centerColor="#601B1D" />
              </div>
              <div className="sticker-corner sticker-corner--tl">
                <SparkleIcon size={20} color="#FDEFEA" />
              </div>
            </div>
          </div>

          {/* Right: Heartfelt Multi-Paragraph Letter */}
          <div className="letter-content-side">
            <h2 className="letter-page-heading">
              {longLetterSection.headingPrefix} <em>{longLetterSection.headingHighlight}</em>{' '}
              {longLetterSection.headingSuffix}
            </h2>

            <p className="letter-greeting">{longLetterSection.greeting}</p>

            {longLetterSection.paragraphs.map((text, idx) => (
              <p key={idx} className="letter-paragraph">
                {text}
              </p>
            ))}

            <div className="letter-signoff">
              <span>{longLetterSection.signOffLead}</span>
              <span className="letter-signoff-name">{senderName || longLetterSection.signOffName}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
