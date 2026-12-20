export type Bilingual = { vi: string; en: string };

export type Recap = Bilingual & {
  /** How this film matters for Doomsday's outcome and Avengers: Secret Wars. */
  doom?: Bilingual;
  /** Recommended viewing before Secret Wars. */
  mustWatch?: boolean;
  /** Recap reveals a recent film's ending: hidden until the visitor taps to reveal. */
  spoiler?: boolean;
};
