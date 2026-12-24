import React, { useState, useEffect, useCallback } from 'react';
import { AudioProvider } from './context/AudioContext';
import { TopProgressBar, BottomNavigation } from './components/NavigationControls';
import Page1Welcome from './pages/Page1Welcome';
import Page2BirthdayLetter from './pages/Page2BirthdayLetter';
import Page3FavoriteMemories from './pages/Page3FavoriteMemories';
import Page4Song from './pages/Page4Song';
import Page5Reasons from './pages/Page5Reasons';
import Page6ThreeWords from './pages/Page6ThreeWords';
import Page7LetterForYou from './pages/Page7LetterForYou';
import Page8LittleThings from './pages/Page8LittleThings';

const TOTAL_PAGES = 8;

// Pages 0, 2, 3, 5, 6 use deep burgundy backgrounds; Pages 1, 4, 7 use warm cream backgrounds.
const DARK_SURFACE_PAGES = new Set([0, 2, 3, 5, 6]);
const PAGE_BG_CLASSES = [
  'bg-crumpled-burgundy',
  'bg-textured-cream',
  'bg-textured-burgundy',
  'bg-textured-burgundy',
  'bg-textured-cream',
  'bg-crumpled-burgundy',
  'bg-crumpled-burgundy',
  'bg-textured-cream',
];

function ScrapbookExperience() {
  const [currentPage, setCurrentPage] = useState(0);

  const goToPage = useCallback((index) => {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, index));
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNext = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const handlePrev = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const handleReplay = useCallback(() => {
    goToPage(0);
  }, [goToPage]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight' && currentPage < TOTAL_PAGES - 1) {
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        goToPage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, goToPage]);

  const isDarkSurface = DARK_SURFACE_PAGES.has(currentPage);
  const pageBgClass = PAGE_BG_CLASSES[currentPage] || 'bg-crumpled-burgundy';

  const renderPage = () => {
    switch (currentPage) {
      case 0:
        return <Page1Welcome key="page-1" onOpenGift={handleNext} />;
      case 1:
        return <Page2BirthdayLetter key="page-2" />;
      case 2:
        return <Page3FavoriteMemories key="page-3" />;
      case 3:
        return <Page4Song key="page-4" />;
      case 4:
        return <Page5Reasons key="page-5" />;
      case 5:
        return <Page6ThreeWords key="page-6" />;
      case 6:
        return <Page7LetterForYou key="page-7" />;
      case 7:
        return <Page8LittleThings key="page-8" onReplay={handleReplay} />;
      default:
        return <Page1Welcome key="page-1" onOpenGift={handleNext} />;
    }
  };

  return (
    <main className={`scrapbook-app ${pageBgClass}`}>
      <TopProgressBar
        currentPage={currentPage}
        totalPages={TOTAL_PAGES}
        onJumpToPage={goToPage}
        isDarkSurface={isDarkSurface}
      />

      {renderPage()}

      <BottomNavigation
        currentPage={currentPage}
        totalPages={TOTAL_PAGES}
        onPrev={handlePrev}
        onNext={handleNext}
        isDarkSurface={isDarkSurface}
      />
    </main>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <ScrapbookExperience />
    </AudioProvider>
  );
}
