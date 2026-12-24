# Personalized Digital Birthday Gift Website

An 8-page interactive digital scrapbook birthday gift built with React + Vite, featuring persistent background music, Polaroid photo collages, handwritten typography, and a deep burgundy & warm cream design system.

## Quick Start

```bash
npm install
npm run dev
```

## How to Personalize

### 1. Edit Names, Dates, Letters & Messages
Open `src/config/birthdayConfig.js` and update:
- `recipientName`, `senderName`, `birthdayDate`
- Page 1 welcome text (`welcome`)
- Page 2 birthday letter (`birthdayLetter`)
- Page 3 favorite memories captions (`favoriteMemories`)
- Page 4 song title, artist & dedication (`songSection`)
- Page 5 six reasons (`reasonsSection`)
- Page 6 three descriptive words (`threeWordsSection`)
- Page 7 long personal letter (`longLetterSection`)
- Page 8 little things list & closing wish (`littleThingsSection`)

### 2. Replace Photos
Place your personal photographs inside `public/images/` and update the `IMAGES` map at the top of `src/config/birthdayConfig.js`.

### 3. Replace Background Music
A gentle royalty-free acoustic piano track is included at `public/audio/birthday-song.wav`.
To use your own song:
1. Place your `.mp3` or `.wav` file inside `public/audio/` (for example `public/audio/our-song.mp3`).
2. Update `songSection.audioSrc` in `src/config/birthdayConfig.js` to `'/audio/our-song.mp3'`.
