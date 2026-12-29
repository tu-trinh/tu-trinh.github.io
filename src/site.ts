// Site-wide settings: your name, links, menu and research topics.
export const name = 'Tu (Alina) Trinh';
export const description = 'Tu (Alina) Trinh, AI researcher.';

export const links = [
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=jiz8XGkAAAAJ&hl=en' },
  { label: 'Twitter', url: 'https://x.com/thetututrain' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tu-trinh/' },
  { label: 'GitHub', url: 'https://github.com/tu-trinh' },
  { label: 'Email', url: 'mailto:tutrinh@berkeley.edu' },
];

// Headings on the Research page, in order. Each paper picks one with "topic".
export const topics = [
  { id: 'ask', heading: 'Knowing when to ask for help' },
  { id: 'safety', heading: 'Safety and misuse' },
  { id: 'agents', heading: 'Agents at work' },
  { id: 'earlier', heading: 'Earlier work' },
];

// White keys, C to B. "note" is the pitch in hertz.
export const whiteKeys = [
  { label: 'About', path: '/', note: 261.63 },
  { label: 'News', path: '/news', note: 293.66 },
  { label: 'Research', path: '/research', note: 329.63 },
  { label: 'Experience', path: '/experience', note: 349.23 },
  { label: 'Resume', path: '/resume', note: 392 },
  { label: 'Blog', path: '/blog', note: 440 },
  { label: 'Off the Clock', path: '/off-the-clock', note: 493.88 },
];

// Black keys only play. "at" is the position in white-key widths, slightly off-centre as on a real piano.
export const blackKeys = [
  { label: 'C sharp', at: 0.94, note: 277.18 },
  { label: 'D sharp', at: 2.06, note: 311.13 },
  { label: 'F sharp', at: 3.92, note: 369.99 },
  { label: 'G sharp', at: 5, note: 415.3 },
  { label: 'A sharp', at: 6.08, note: 466.16 },
];

// The hidden key after the last one.
export const highC = { label: 'Complete the octave!', note: 523.25 };
