/**
 * Melodies for the playable piano demo. `d` is the length in beats
 * (0.5 eighth, 1 quarter, 1.5 dotted quarter, 2 half, 3 dotted half, 4 whole).
 * Each melody must fill four bars of 4/4 and stay between C4 and C5.
 */
export type Step = { n: string; d: number };

/** "Twinkle Twinkle Little Star", first line: the piece in the app screenshots. */
export const TWINKLE: Step[] = [
  { n: 'C4', d: 1 }, { n: 'C4', d: 1 }, { n: 'G4', d: 1 }, { n: 'G4', d: 1 },
  { n: 'A4', d: 1 }, { n: 'A4', d: 1 }, { n: 'G4', d: 2 },
  { n: 'F4', d: 1 }, { n: 'F4', d: 1 }, { n: 'E4', d: 1 }, { n: 'E4', d: 1 },
  { n: 'D4', d: 1 }, { n: 'D4', d: 1 }, { n: 'C4', d: 2 },
];

/** "Jingle Bells" (James Lord Pierpont, 1857), start of the chorus. */
export const JINGLE_BELLS: Step[] = [
  { n: 'E4', d: 1 }, { n: 'E4', d: 1 }, { n: 'E4', d: 2 },
  { n: 'E4', d: 1 }, { n: 'E4', d: 1 }, { n: 'E4', d: 2 },
  { n: 'E4', d: 1 }, { n: 'G4', d: 1 }, { n: 'C4', d: 1.5 }, { n: 'D4', d: 0.5 },
  { n: 'E4', d: 4 },
];
