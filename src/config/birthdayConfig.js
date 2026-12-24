/**
 * CENTRALIZED PERSONALIZATION CONFIGURATION
 * -----------------------------------------------------------------------------
 * Edit this file to customize names, dates, letters, song details, and photos.
 * Drop your own photos into `public/images/` and your own audio file into
 * `public/audio/` (e.g. `.mp3` or `.wav`), then update the paths below.
 */

export const IMAGES = {
  heroPortrait: '/images/photo-hero.jpg',
  stickerLeft: '/images/photo-hero.jpg',
  stickerRight: '/images/photo-celebration.jpg',
  memory1: '/images/photo-celebration.jpg',
  memory2: '/images/photo-cozy.jpg',
  memory3: '/images/photo-hero.jpg',
  memory4: '/images/photo-celebration.jpg',
  reason1: '/images/photo-hero.jpg',
  reason2: '/images/photo-cozy.jpg',
  reason3: '/images/photo-celebration.jpg',
  reason4: '/images/photo-cozy.jpg',
  reason5: '/images/photo-celebration.jpg',
  reason6: '/images/photo-hero.jpg',
  word1: '/images/photo-hero.jpg',
  word2: '/images/photo-celebration.jpg',
  word3: '/images/photo-cozy.jpg',
  letterStrip1: '/images/photo-hero.jpg',
  letterStrip2: '/images/photo-cozy.jpg',
  letterStrip3: '/images/photo-celebration.jpg',
  letterStrip4: '/images/photo-hero.jpg',
  letterMainPolaroid: '/images/photo-celebration.jpg',
  littleCameraPhoto: '/images/photo-hero.jpg',
  littlePolaroidPhoto: '/images/photo-cozy.jpg',
};

export const birthdayConfig = {
  // Core recipient & sender info
  recipientName: 'My Favorite Person', // e.g., "Mumma", "Maya", etc.
  senderName: 'Yours Always',
  birthdayDate: '27.10.2026',

  // Page 1: Birthday Welcome Page
  welcome: {
    mainHeading: 'Happy Birthday',
    subtitle: 'Happy Birthday, My Love',
    openingMessage: 'A letter made just for you — tucked inside are my favorite memories, quiet gratitude, and all the little reasons you mean the world to me.',
    ctaLabel: 'Open Your Birthday Gift',
    heroPhoto: IMAGES.heroPortrait,
  },

  // Page 2: Birthday Letter (Introductory Card)
  birthdayLetter: {
    salutationHighlight: 'Happy Birthday',
    salutationRest: 'to my favorite person.',
    paragraphs: [
      'Today is all about celebrating you — the way you smile, the way you care, and the quiet warmth and happiness you bring into my life every single day.',
      'I made this little digital scrapbook so you can always pause, turn back through these pages, and remember just how deeply loved and appreciated you are.',
    ],
    badgeText: 'HAPPY BIRTHDAY!',
    leftPhoto: IMAGES.stickerLeft,
    rightPhoto: IMAGES.stickerRight,
  },

  // Page 3: Favorite Memories
  favoriteMemories: {
    headingPrefix: 'one of my',
    headingHighlight: 'favorite',
    headingSuffix: 'moments',
    memories: [
      {
        id: 'mem-1',
        image: IMAGES.memory1,
        caption: 'Laughing over birthday candles & warm cake',
        rotation: -5,
        sticker: 'flower',
      },
      {
        id: 'mem-2',
        image: IMAGES.memory2,
        caption: 'Slow mornings, warm mugs & long talks',
        rotation: 4,
        sticker: 'heart',
      },
      {
        id: 'mem-3',
        image: IMAGES.memory3,
        caption: 'Golden afternoon light & your brightest smile',
        rotation: -3,
        sticker: 'sparkle',
      },
      {
        id: 'mem-4',
        image: IMAGES.memory4,
        caption: 'Every ordinary moment you turned magical',
        rotation: 5,
        sticker: 'star',
      },
    ],
  },

  // Page 4: A Song That Reminds Me of You
  songSection: {
    headingPrefix: 'This',
    headingHighlight: 'song',
    headingSuffix: 'reminds me of you',
    songTitle: 'Golden Hour Waltz',
    songArtist: 'Acoustic Piano Keepsake',
    // Replace with your own .mp3 or .wav inside public/audio/
    audioSrc: '/audio/birthday-song.wav',
    dedicationMessage:
      'Every gentle note feels like an unhurried afternoon with you — calm, warm, and endlessly comforting. Whenever this melody plays, I think of your kindness and your laugh.',
    vinylPromptIdle: 'Click or double-click the vinyl to play the song',
    vinylPromptPlaying: 'Now playing — click the vinyl anytime to pause',
  },

  // Page 5: Reasons I Love You (Exactly 6 cards)
  reasonsSection: {
    highlightTag: 'reason',
    headingRest: 'I Love You',
    reasons: [
      {
        id: 'reason-1',
        image: IMAGES.reason1,
        title: 'Your smile',
        description: 'It softens the hardest days and lights up every single room you walk into.',
      },
      {
        id: 'reason-2',
        image: IMAGES.reason2,
        title: 'Your hugs',
        description: 'The safest, warmest place in the world whenever life feels a little heavy.',
      },
      {
        id: 'reason-3',
        image: IMAGES.reason3,
        title: 'Your patience',
        description: 'The gentle grace with which you listen, understand, and never rush me.',
      },
      {
        id: 'reason-4',
        image: IMAGES.reason4,
        title: 'Your kindness',
        description: 'How effortlessly you care for everyone around you without asking for anything back.',
      },
      {
        id: 'reason-5',
        image: IMAGES.reason5,
        title: 'The way you make me laugh',
        description: 'Turning tiny, silly moments into stories we still smile about years later.',
      },
      {
        id: 'reason-6',
        image: IMAGES.reason6,
        title: 'Everything about you',
        description: 'Your heart, your quiet strength, and simply being wonderfully, unmistakably you.',
      },
    ],
  },

  // Page 6: If I Had to Describe You in Three Words
  threeWordsSection: {
    heading: 'If I Had to Describe You in Three Words',
    words: [
      {
        id: 'word-1',
        word: 'kind',
        image: IMAGES.word1,
        description:
          'You carry a gentleness that makes everyone near you feel seen, safe, and cherished.',
        sticker: 'heart',
      },
      {
        id: 'word-2',
        word: 'radiant',
        image: IMAGES.word2,
        description:
          'Your warmth and laughter stay in a room long after you leave — you bring life everywhere.',
        sticker: 'flower',
      },
      {
        id: 'word-3',
        word: 'strong',
        image: IMAGES.word3,
        description:
          'Even through quiet storms, you stand with grace, courage, and a heart full of love.',
        sticker: 'sparkle',
      },
    ],
  },

  // Page 7: A Letter for You
  longLetterSection: {
    headingPrefix: 'A',
    headingHighlight: 'Letter',
    headingSuffix: 'for You',
    greeting: 'My Dearest,',
    paragraphs: [
      'As another year begins for you, I wanted to slow down and put into words just how much your presence in my life means to me. In the middle of busy days and passing seasons, you have always been my favorite constant.',
      'Thank you for every small act of love, every reassuring word, and every moment of laughter we have shared. You have a rare way of making ordinary afternoons feel like memories worth framing.',
      'My wish for you this year is simple: may your mornings feel peaceful, may your heart feel light, and may you receive even a fraction of the warmth and happiness you give so freely to others.',
      'No matter where time takes us, please remember that you are deeply cherished, endlessly admired, and never alone.',
    ],
    signOffLead: 'With all my love,',
    signOffName: 'Always Yours',
    stripImages: [
      IMAGES.letterStrip1,
      IMAGES.letterStrip2,
      IMAGES.letterStrip3,
      IMAGES.letterStrip4,
    ],
    mainPolaroid: IMAGES.letterMainPolaroid,
    mainPolaroidCaption: 'Forever grateful for you',
  },

  // Page 8: The Little Things You Do That Make Me Smile
  littleThingsSection: {
    headingParts: {
      beforeYou: 'The Little Things',
      youWord: 'You',
      middle: 'Do That Make',
      meWord: 'Me',
      afterMe: 'Smile',
    },
    notepadTitle: 'The Little Things',
    items: [
      'you remember the smallest details without being asked',
      'you always check in to make sure I am okay',
      'you make ordinary days feel warm and unforgettable',
      'your little laugh right before you tell a story',
      'the quiet care in everything you do',
    ],
    closingMessage:
      'Thank you for being the most wonderful part of my days. Wishing you a year filled with gentle joy, health, and everything your heart hopes for.',
    finalWish: 'Happy Birthday, Today & Always',
    replayButtonText: 'Replay Our Memories',
    cameraPhoto: IMAGES.littleCameraPhoto,
    polaroidPhoto: IMAGES.littlePolaroidPhoto,
  },
};
