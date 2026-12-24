import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  FloatingDecorations,
  FlowerSticker,
  HeartIcon,
  SparkleIcon,
  StarIcon,
} from '../components/Decorations';

function CornerSticker({ type }) {
  if (type === 'flower') return <FlowerSticker size={30} />;
  if (type === 'heart') return <HeartIcon size={22} color="#F9E5E4" />;
  if (type === 'sparkle') return <SparkleIcon size={24} color="#FDEFEA" />;
  return <StarIcon size={22} color="#F9E5E4" />;
}

export default function Page3FavoriteMemories() {
  const { favoriteMemories } = birthdayConfig;

  return (
    <section className="page-stage bg-textured-burgundy" aria-label="Favorite Memories">
      <FloatingDecorations variant="dark" />

      <div className="page-container">
        <div className="section-header-center">
          <h2 className="memories-heading">
            {favoriteMemories.headingPrefix} <em>{favoriteMemories.headingHighlight}</em>{' '}
            {favoriteMemories.headingSuffix}
          </h2>
        </div>

        <div className="memories-collage-row">
          {favoriteMemories.memories.map((item, idx) => (
            <div key={item.id} className="memory-polaroid-slot">
              <div
                className="polaroid-frame"
                style={{
                  transform: `rotate(${item.rotation}deg) translateY(${idx % 2 === 0 ? '-6px' : '8px'})`,
                }}
              >
                <div className="washi-tape" />
                <div className="polaroid-img-wrap">
                  <img src={item.image} alt={item.caption} />
                </div>
                <p className="polaroid-caption">{item.caption}</p>
              </div>

              <div
                className={`sticker-corner ${idx % 2 === 0 ? 'sticker-corner--tl' : 'sticker-corner--br'}`}
              >
                <CornerSticker type={item.sticker} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
