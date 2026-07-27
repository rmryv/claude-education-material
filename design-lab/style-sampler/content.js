'use strict';

const styles = [
  { id: 'flatBold', name: 'Flat Bold', blurb: 'Refined flat vector — two-tone shading fakes depth without gradients. Crisp, cheap to print, ages well.' },
  { id: 'softGloss', name: 'Soft Gloss', blurb: 'Gradients + soft drop shadow + glassy highlight. Polished "app icon" feel.' },
  { id: 'stickerDieCut', name: 'Sticker Die-Cut', blurb: 'Thick white die-cut outline + bold ink lines, like a printed sticker sheet.' },
  { id: 'papercraft', name: 'Papercraft Layered', blurb: 'Muted tones, organic edges, stacked-layer shadows — looks hand-cut from paper.' },
  { id: 'kawaii', name: 'Kawaii / Chibi', blurb: 'Oversized round body, huge sparkly eyes, blush cheeks. Maximum cute, skews younger.' },
  { id: 'badge', name: 'Badge / Emblem', blurb: 'Mission-patch badge treatment — works as a logo/stamp mark, not just a page mascot.' },
];

const fontPairings = [
  { id: 'fredoka', name: 'Fredoka + Nunito', blurb: 'Playful & bubbly', display: { family: 'Fredoka', weight: 700 }, body: { family: 'Nunito', weight: 400 }, bodyBold: { family: 'Nunito', weight: 600 } },
  { id: 'poppins', name: 'Poppins + Poppins', blurb: 'Clean, modern, single family', display: { family: 'Poppins', weight: 700 }, body: { family: 'Poppins', weight: 400 }, bodyBold: { family: 'Poppins', weight: 700 } },
  { id: 'bungee', name: 'Bungee + Nunito Sans', blurb: 'Bold poster/mission-patch energy', display: { family: 'Bungee', weight: 400 }, body: { family: 'Nunito Sans', weight: 400 }, bodyBold: { family: 'Nunito Sans', weight: 600 }, titleUppercase: true, titleTracking: '0.02em' },
  { id: 'patrick', name: 'Patrick Hand + Nunito', blurb: 'Warm, handwritten storybook feel', display: { family: 'Patrick Hand', weight: 400 }, body: { family: 'Nunito', weight: 400 }, bodyBold: { family: 'Nunito', weight: 600 } },
];

const sample = {
  title: 'Letters & Sounds',
  instruction: 'Ziggy says: Trace the letter. Then circle every picture that starts with the letter A.',
  body: 'Read each word out loud, then find the pictures that start with the same sound. Great job, space cadet!',
};

module.exports = { styles, fontPairings, sample };
