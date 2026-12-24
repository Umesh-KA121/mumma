import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  FloatingDecorations,
  FlowerSticker,
  HeartIcon,
  SparkleIcon,
} from '../components/Decorations';

function WordSticker({ type }) {
  if (type === 'heart') return <HeartIcon size={22} color="#8B5458" />;
  if (type === 'flower') return <FlowerSticker size={28} />;
  return <SparkleIcon size={22} color="#FDEFEA" />;
}

export default function Page6ThreeWords() {
  const { threeWordsSection } = birthdayConfig;

  return (
    <section
      className="page-stage bg-crumpled-burgundy"
      aria-label="If I Had to Describe You in Three Words"
    >
      <FloatingDecorations variant="dark" />

      <div className="page-container">
        <h2 className="three-words-heading">{threeWordsSection.heading}</h2>

        <div className="three-words-grid">
          {threeWordsSection.words.map((item, idx) => (
            <article key={item.id} className="word-card">
              <div
                className="word-photo-frame"
                style={{ transform: `rotate(${idx === 0 ? -2 : idx === 2 ? 2 : 0}deg)` }}
              >
                <img src={item.image} alt={item.word} />
                <div
                  className="sticker-corner"
                  style={{
                    top: '-10px',
                    right: '-10px',
                  }}
                >
                  <WordSticker type={item.sticker} />
                </div>
              </div>

              <div className="word-label-strip">{item.word}</div>
              <p className="word-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
