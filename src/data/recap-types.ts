export type Bilingual = { vi: string; en: string };

export type Recap = Bilingual & {
  /** How this film connects to Avengers: Doomsday. */
  doom?: Bilingual;
  /** Recommended viewing before Doomsday. */
  mustWatch?: boolean;
};
