// Seed timeline: MCU theatrical films in release order.
// Recaps and "watch before Secret Wars" flags live in recaps-*.ts.

export type Film = {
  slug: string;
  title: string;
  year: number;
  phase: number;
  mustWatch?: boolean;
  upcoming?: boolean;
};

export type Saga = {
  id: "infinity" | "multiverse";
  accent: string;
  films: Film[];
};

const f = (
  slug: string,
  title: string,
  year: number,
  phase: number,
  extra: Partial<Film> = {},
): Film => ({ slug, title, year, phase, ...extra });

export const sagas: Saga[] = [
  {
    id: "infinity",
    accent: "#f5b82e",
    films: [
      f("iron-man", "Iron Man", 2008, 1),
      f("the-incredible-hulk", "The Incredible Hulk", 2008, 1),
      f("iron-man-2", "Iron Man 2", 2010, 1),
      f("thor", "Thor", 2011, 1),
      f("captain-america-the-first-avenger", "Captain America: The First Avenger", 2011, 1),
      f("the-avengers", "The Avengers", 2012, 1),
      f("iron-man-3", "Iron Man 3", 2013, 2),
      f("thor-the-dark-world", "Thor: The Dark World", 2013, 2),
      f("captain-america-the-winter-soldier", "Captain America: The Winter Soldier", 2014, 2),
      f("guardians-of-the-galaxy", "Guardians of the Galaxy", 2014, 2),
      f("avengers-age-of-ultron", "Avengers: Age of Ultron", 2015, 2),
      f("ant-man", "Ant-Man", 2015, 2),
      f("captain-america-civil-war", "Captain America: Civil War", 2016, 3),
      f("doctor-strange", "Doctor Strange", 2016, 3),
      f("guardians-of-the-galaxy-vol-2", "Guardians of the Galaxy Vol. 2", 2017, 3),
      f("spider-man-homecoming", "Spider-Man: Homecoming", 2017, 3),
      f("thor-ragnarok", "Thor: Ragnarok", 2017, 3),
      f("black-panther", "Black Panther", 2018, 3),
      f("avengers-infinity-war", "Avengers: Infinity War", 2018, 3),
      f("ant-man-and-the-wasp", "Ant-Man and the Wasp", 2018, 3),
      f("captain-marvel", "Captain Marvel", 2019, 3),
      f("avengers-endgame", "Avengers: Endgame", 2019, 3),
      f("spider-man-far-from-home", "Spider-Man: Far From Home", 2019, 3),
    ],
  },
  {
    id: "multiverse",
    accent: "#7b5cff",
    films: [
      f("black-widow", "Black Widow", 2021, 4),
      f("shang-chi", "Shang-Chi and the Legend of the Ten Rings", 2021, 4),
      f("eternals", "Eternals", 2021, 4),
      f("spider-man-no-way-home", "Spider-Man: No Way Home", 2021, 4),
      f("doctor-strange-multiverse-of-madness", "Doctor Strange in the Multiverse of Madness", 2022, 4),
      f("thor-love-and-thunder", "Thor: Love and Thunder", 2022, 4),
      f("black-panther-wakanda-forever", "Black Panther: Wakanda Forever", 2022, 4),
      f("ant-man-quantumania", "Ant-Man and the Wasp: Quantumania", 2023, 5),
      f("guardians-of-the-galaxy-vol-3", "Guardians of the Galaxy Vol. 3", 2023, 5),
      f("the-marvels", "The Marvels", 2023, 5),
      f("deadpool-and-wolverine", "Deadpool & Wolverine", 2024, 5),
      f("captain-america-brave-new-world", "Captain America: Brave New World", 2025, 5),
      f("thunderbolts", "Thunderbolts*", 2025, 5),
      f("fantastic-four-first-steps", "The Fantastic Four: First Steps", 2025, 6),
      f("spider-man-brand-new-day", "Spider-Man: Brand New Day", 2026, 6),
      f("avengers-doomsday", "Avengers: Doomsday", 2026, 6),
      f("avengers-secret-wars", "Avengers: Secret Wars", 2027, 6, { upcoming: true }),
    ],
  },
];

// Avengers: Secret Wars, US theatrical release (17 Dec 2027), the Multiverse Saga finale.
export const SECRET_WARS_RELEASE = "2027-12-17T00:00:00-08:00";
