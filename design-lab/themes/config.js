'use strict';

/**
 * 5 candidate visual identities for a new "Ultimate Workbook"-style early
 * learning series. Each theme defines a mascot, a color palette, and a
 * distinct page architecture (borders, badges, header/footer treatment).
 * Same 4-page content is rendered through all 5 so they can be compared
 * apples-to-apples.
 */

const themes = [
  {
    id: 'rocket',
    seriesName: 'Rocket Squad Learning Lab',
    tagline: 'Blast Off Into Learning!',
    mascotName: 'Ziggy',
    mascotBlurb: 'A round, big-eyed rocket ship with a permanent grin, plus his tiny star sidekick Twinkle.',
    concept: 'Space Adventure — high-energy, mission-based framing ("Mission 1: Letters!"), dashed flight-path lines connect activities like a route on a star map.',
    palette: {
      bg: '#0f1030', panel: '#ffffff', ink: '#1b1440', inkSoft: '#5a5580',
      primary: '#7C3AED', secondary: '#FF3EA5', accent: '#FFD93D', accent2: '#2FE0C9',
      headerBg: '#1B1464',
    },
  },
  {
    id: 'forest',
    seriesName: "Buddy's Forest Friends",
    tagline: 'Grow, Learn, Explore!',
    mascotName: 'Buddy',
    mascotBlurb: 'A round, rosy-cheeked bear cub, joined page-to-page by forest friends Finn the Fox and Ollie the Owl.',
    concept: 'Woodland Cozy — warm and gentle, leaf-shaped instruction boxes, wood-sign title plaques, soft rounded corners everywhere.',
    palette: {
      bg: '#FBF3E3', panel: '#ffffff', ink: '#3B2A1A', inkSoft: '#7A6A54',
      primary: '#2F6B3A', secondary: '#D64550', accent: '#E8A33D', accent2: '#8FBF6E',
      headerBg: '#2F6B3A',
    },
  },
  {
    id: 'sunny',
    seriesName: 'Sunny Days Club',
    tagline: 'Happy Learning, Every Day!',
    mascotName: 'Sunny',
    mascotBlurb: 'A beaming sun character in round sunglasses, with a little rainbow arc sidekick.',
    concept: 'Bright Preschool Energy — scalloped sky-like borders, polka dots, cloud-shaped callouts, thick candy-bright color blocking.',
    palette: {
      bg: '#FFF8E7', panel: '#ffffff', ink: '#2B2B2B', inkSoft: '#6b6b6b',
      primary: '#FF6F59', secondary: '#29B6F6', accent: '#FFC93C', accent2: '#6FCF97',
      headerBg: '#FFC93C',
    },
  },
  {
    id: 'academy',
    seriesName: "Professor Hoot's Academy",
    tagline: 'Timeless Learning, Trusted Results.',
    mascotName: 'Professor Hoot',
    mascotBlurb: 'A wise, kind owl in a graduation cap and round spectacles, holding a tiny book.',
    concept: 'Classic Scholarly — ornate corner flourishes, ribbon-banner title plates, double-rule letterpress borders, a premium "heirloom textbook" feel.',
    palette: {
      bg: '#F6EFDD', panel: '#FFFDF6', ink: '#2A2118', inkSoft: '#6b5d4a',
      primary: '#7A2E2E', secondary: '#1F3A5F', accent: '#C9A22E', accent2: '#8C6E4B',
      headerBg: '#7A2E2E',
    },
  },
  {
    id: 'doodle',
    seriesName: 'Doodle Pals',
    tagline: 'Learning Looks Fun on You!',
    mascotName: 'Pip',
    mascotBlurb: 'A walking pencil with a squiggly grin and stick arms, sketched in a loose hand-drawn line style.',
    concept: 'Scrapbook Doodle — faint notebook rule-lines, washi-tape corner accents, torn-paper banners, slightly rotated stamp badges.',
    palette: {
      bg: '#FFFDF7', panel: '#ffffff', ink: '#2E2A26', inkSoft: '#6b655c',
      primary: '#FF7F6B', secondary: '#2EC4B6', accent: '#FFC145', accent2: '#A78BFA',
      headerBg: '#FF7F6B',
    },
  },
];

module.exports = { themes };
