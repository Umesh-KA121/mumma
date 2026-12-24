import React from 'react';
import MusicPlayer from './MusicPlayer';

export function TopProgressBar({ currentPage, totalPages, onJumpToPage, isDarkSurface }) {
  const pillClass = isDarkSurface ? 'progress-pill--dark' : 'progress-pill--light';
  const dotClass = isDarkSurface ? 'progress-dot--dark' : 'progress-dot--light';

  return (
    <header className="top-progress-bar">
      <div className={`progress-pill ${pillClass}`} aria-label={`Page ${currentPage + 1} of ${totalPages}`}>
        <span>
          {currentPage + 1} / {totalPages}
        </span>
        <div className="progress-dots" role="tablist" aria-label="Birthday pages">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === currentPage}
              aria-label={`Go to page ${idx + 1}`}
              className={`progress-dot ${dotClass} ${idx === currentPage ? 'is-active' : ''}`}
              onClick={() => onJumpToPage(idx)}
            />
          ))}
        </div>
      </div>

      <MusicPlayer isDarkSurface={isDarkSurface} />
    </header>
  );
}

export function BottomNavigation({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  isDarkSurface,
}) {
  // Page 1 has its own prominent "Open Your Birthday Gift" CTA, and Page 8 has "Replay Our Memories".
  // Still provide clean Previous / Next controls across pages 2..7 (and Previous on Page 8).
  if (currentPage === 0) {
    return null;
  }

  const primaryClass = isDarkSurface ? 'nav-btn--primary-dark' : 'nav-btn--primary-light';
  const secondaryClass = isDarkSurface ? 'nav-btn--secondary-dark' : 'nav-btn--secondary-light';

  return (
    <nav className="bottom-nav" aria-label="Page navigation">
      <button
        type="button"
        className={`nav-btn ${secondaryClass}`}
        onClick={onPrev}
        disabled={currentPage === 0}
      >
        <span aria-hidden="true">←</span> Previous
      </button>

      {currentPage < totalPages - 1 && (
        <button type="button" className={`nav-btn ${primaryClass}`} onClick={onNext}>
          Continue <span aria-hidden="true">→</span>
        </button>
      )}
    </nav>
  );
}
