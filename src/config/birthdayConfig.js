/**
 * CENTRALIZED PERSONALIZATION CONFIGURATION
 * -----------------------------------------------------------------------------
 * Edit this file to customize names, dates, letters, song details, and photos.
 * Drop your own photos into `public/images/` and your own audio file into
 * `public/audio/` (e.g. `.mp3` or `.wav`), then update the paths below.
 */

export const IMAGES = {
  heroPortrait: '/images/photo-hero.png',
  stickerLeft: '/images/photo-hero.png',
  stickerRight: '/images/photo-hero.png',
  memory1: '/images/10.png',
  memory2: '/images/8.png',
  memory3: '/images/7.jpeg',
  memory4: '/images/2.jpeg',
  reason1: '/images/9.jpeg',
  reason2: '/images/10.png',
  reason3: '/images/4.jpeg',
  reason4: '/images/photo-hero.png',
  reason5: '/images/6.jpeg',
  reason6: '/images/7.jpeg',
  word1: '/images/photo-hero.png',
  word2: '/images/8.png',
  word3: '/images/4.jpeg',
  letterStrip1: '/images/photo-hero.png',
  letterStrip2: '/images/10.png',
  letterStrip3: '/images/8.png',
  letterStrip4: '/images/photo-hero.png',
  letterMainPolaroid: '/images/3.jpeg',
  littleCameraPhoto: '/images/photo-hero.png',
  littlePolaroidPhoto: '/images/10.png',
};

export const birthdayConfig = {
  // Core recipient & sender info
  recipientName: 'Mumma',
  senderName: 'Your Loving Children',
  birthdayDate: '25.12.2026',

  // Page 1: Birthday Welcome Page
  welcome: {
    mainHeading: 'Happy Birthday, Mumma ❤️',
    displayName: 'From Your Loving Son',
    subtitle: 'With Endless Love & Gratitude',
    openingMessage:
      'To the most special woman in my life, my first home, my biggest blessing, and the person whose love means everything to me. Happy Birthday, Mumma!',
    ctaLabel: 'Open Your Birthday Gift',
    heroPhoto: IMAGES.heroPortrait,
  },

  // Page 2: Birthday Letter (Introductory Card)
  birthdayLetter: {
    salutationHighlight: 'A Letter',
    salutationRest: 'for My Mumma',
    paragraphs: [
      'Mumma, I may not always express how much I love you, but you mean more to me than words can ever explain. Thank you for every sacrifice, every prayer, every little thing you have done for me, and for always being there even when things were difficult. I am truly blessed to have you in my life. Today, I just want you to know that you deserve all the happiness in the world.',
    ],
    handwrittenLine: 'Always celebrating you, Mumma',
    badgeText: 'HAPPY BIRTHDAY!',
    leftPhoto: IMAGES.stickerLeft,
    rightPhoto: IMAGES.stickerRight,
  },

  // Page 3: Favorite Memories
  favoriteMemories: {
    headingPrefix: 'Some of My',
    headingHighlight: 'Favorite',
    headingSuffix: 'Memories With You',
    memories: [
      {
        id: 'mem-1',
        image: IMAGES.memory1,
        caption: 'My forever favorite person.',
        rotation: -5,
        sticker: 'flower',
      },
      {
        id: 'mem-2',
        image: IMAGES.memory2,
        caption: 'Every memory with you is precious.',
        rotation: 4,
        sticker: 'heart',
      },
      {
        id: 'mem-3',
        image: IMAGES.memory3,
        caption: 'Home will always be wherever you are.',
        rotation: -3,
        sticker: 'sparkle',
      },
      {
        id: 'mem-4',
        image: IMAGES.memory4,
        caption: 'The moments I will cherish forever.',
        rotation: 5,
        sticker: 'star',
      },
    ],
  },

  // Page 4: A Song for My Mumma
  songSection: {
    headingPrefix: 'A',
    headingHighlight: 'Song',
    headingSuffix: 'for My Mumma',
    songTitle: 'Birthday Melody',
    songArtist: 'A Keepsake for Mumma',
    // Replace with your own .mp3 or .wav inside public/audio/
    audioSrc: '/audio/birthday-song.mp3',
    dedicationMessage:
      'Some feelings are too beautiful for words. This song is just a little reminder of how much you mean to me. No matter how old I grow, I will always be your little child.',
    vinylPromptIdle: 'Click or double-click the vinyl to play the song',
    vinylPromptPlaying: 'Now playing — click the vinyl anytime to pause',
  },

  // Page 5: Reasons I Love You (Exactly 6 cards)
  reasonsSection: {
    highlightTag: 'Six Reasons',
    headingRest: 'Why You Are the Best Mumma',
    reasons: [
      {
        id: 'reason-1',
        image: IMAGES.reason1,
        title: 'Your Unconditional Love',
        description: 'You have always loved me in ways I could never fully repay.',
      },
      {
        id: 'reason-2',
        image: IMAGES.reason2,
        title: 'Your Sacrifices',
        description: 'You have given up so much just to make my life better.',
      },
      {
        id: 'reason-3',
        image: IMAGES.reason3,
        title: 'Your Strength',
        description: 'You have taught me to face life with courage.',
      },
      {
        id: 'reason-4',
        image: IMAGES.reason4,
        title: 'Your Care',
        description: 'Even the smallest things you do make me feel special.',
      },
      {
        id: 'reason-5',
        image: IMAGES.reason5,
        title: 'Your Blessings',
        description: 'Your prayers and blessings are my biggest strength.',
      },
      {
        id: 'reason-6',
        image: IMAGES.reason6,
        title: 'Simply Because You Are My Mumma',
        description: 'No one could ever take your place in my heart.',
      },
    ],
  },

  // Page 6: If I Had to Describe You in Three Words
  threeWordsSection: {
    heading: 'If I Had to Describe You in Three Words',
    words: [
      {
        id: 'word-1',
        word: 'LOVE',
        image: IMAGES.word1,
        description: 'Your love has always been my safest place.',
        sticker: 'heart',
      },
      {
        id: 'word-2',
        word: 'STRENGTH',
        image: IMAGES.word2,
        description: 'You keep going even when life is difficult.',
        sticker: 'flower',
      },
      {
        id: 'word-3',
        word: 'HOME',
        image: IMAGES.word3,
        description: 'No matter where I go, you will always be my home.',
        sticker: 'sparkle',
      },
    ],
  },

  // Page 7: Everything I Never Say Enough
  longLetterSection: {
    headingPrefix: 'Everything I',
    headingHighlight: 'Never Say',
    headingSuffix: 'Enough',
    greeting: 'Dearest Mumma,',
    paragraphs: [
      "Mumma, sometimes I feel that I don't thank you enough for everything you do. I know there have been countless moments when you worried about me, prayed for me, sacrificed your own happiness, and silently wished for my future to be better.",
      'I may not understand every sacrifice today, but I know that your love has shaped the person I am becoming. My biggest wish is to see you happy, healthy, and smiling.',
      'I hope one day I can give you even a little of the happiness you have given me throughout my life. I love you endlessly.',
    ],
    signOffLead: 'Forever grateful,',
    signOffName: 'Your Loving Son',
    stripImages: [
      IMAGES.letterStrip1,
      IMAGES.letterStrip2,
      IMAGES.letterStrip3,
      IMAGES.letterStrip4,
    ],
    mainPolaroid: IMAGES.letterMainPolaroid,
    mainPolaroidCaption: 'Forever grateful for you',
  },

  // Page 8: The Little Things That Make You My Favorite Person
  littleThingsSection: {
    headingParts: {
      beforeYou: 'The Little Things That Make',
      youWord: 'You',
      middle: 'My',
      meWord: 'Favorite',
      afterMe: 'Person',
    },
    notepadTitle: 'Happy Birthday, Mumma ❤️',
    items: [
      'I may grow older, but I will always be your child.',
      'Thank you for every hug, every prayer, every sacrifice, and every little thing you have done for me.',
      'I pray that God always keeps you healthy, happy, and smiling.',
      'You deserve all the happiness in this world.',
    ],
    closingMessage: 'I love you more than words could ever say.',
    finalWish: 'Forever your loving son.',
    replayButtonText: 'Replay Our Memories',
    cameraPhoto: IMAGES.littleCameraPhoto,
    polaroidPhoto: IMAGES.littlePolaroidPhoto,
  },
};
