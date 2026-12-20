import type { Bilingual } from "./recap-types";

/** Where a universe lives: Marvel Comics, the live-action films, or the animated Spider-Verse films. */
export type Medium = "comics" | "mcu" | "animated";

export type Hero = { name: string; note: Bilingual };

export type Universe = {
  /** URL-safe id, also used as the page hash (#earth-616). */
  id: string;
  /** Official designation, as Marvel prints or says it. */
  code: string;
  name: Bilingual;
  medium: Medium;
  /** First story or film the universe appears in. */
  debut: string;
  /** Where the number itself comes from (on screen, handbook, creator...). */
  source: Bilingual;
  summary: Bilingual;
  heroes: Hero[];
  /** Reveals the ending of a recent film: hidden until the visitor opts in. */
  spoiler?: boolean;
};

export type Link = { a: string; b: string; label: Bilingual; spoiler?: boolean };

// Every designation here is printed or spoken by Marvel itself: on screen, in
// the comics, in the Official Handbooks, or stated by the film's director.
// Sources: Marvel.com, the films, Official Handbook of the Marvel Universe,
// Wikipedia "Multiverse (Marvel Comics)" / "Multiverse (Marvel Cinematic
// Universe)", GamesRadar and BGR coverage of the films (checked Dec 2026).
export const universes: Universe[] = [
  // ───────────── Live-action films ─────────────
  {
    id: "earth-616-mcu",
    code: "Earth-616",
    name: { vi: "Vũ trụ chính của MCU", en: "The MCU's main universe" },
    medium: "mcu",
    debut: "Iron Man (2008)",
    source: {
      vi: "Phim gọi là Earth-616 trong Doctor Strange in the Multiverse of Madness (2022). Trước đó, Official Handbook của Marvel (2008) ghi là Earth-199999, và Across the Spider-Verse (2023) vẫn dùng số này. TVA gọi đây là Dòng thời gian Thiêng liêng.",
      en: "Named Earth-616 on screen in Doctor Strange in the Multiverse of Madness (2022). Marvel's 2008 Official Handbook listed it as Earth-199999, a number Across the Spider-Verse (2023) still uses. The TVA calls it the Sacred Timeline.",
    },
    summary: {
      vi: "Nơi diễn ra Infinity Saga và phần lớn Multiverse Saga. Sau khi He Who Remains chết trong Loki, các dòng thời gian rẽ nhánh tự do và những cuộc xâm nhập (incursion) bắt đầu đe doạ vũ trụ này.",
      en: "Home of the Infinity Saga and most of the Multiverse Saga. After He Who Remains dies in Loki, timelines branch freely and Incursions start to threaten this universe.",
    },
    heroes: [
      { name: "Steve Rogers", note: { vi: "Captain America đầu tiên.", en: "The first Captain America." } },
      { name: "Tony Stark", note: { vi: "Iron Man, hy sinh trong Endgame.", en: "Iron Man, who gave his life in Endgame." } },
      { name: "Thor", note: { vi: "Thần Sấm của Asgard.", en: "Asgard's God of Thunder." } },
      { name: "Wanda Maximoff", note: { vi: "Scarlet Witch.", en: "The Scarlet Witch." } },
      { name: "Stephen Strange", note: { vi: "Phù thuỷ Tối thượng.", en: "The Sorcerer Supreme." } },
      { name: "Sam Wilson", note: { vi: "Captain America mới.", en: "The new Captain America." } },
      { name: "Peter Parker", note: { vi: "Spider-Man (Tom Holland).", en: "Spider-Man (Tom Holland)." } },
    ],
  },
  {
    id: "earth-838",
    code: "Earth-838",
    name: { vi: "Thế giới của Illuminati", en: "The Illuminati's world" },
    medium: "mcu",
    debut: "Doctor Strange in the Multiverse of Madness (2022)",
    source: { vi: "Gọi tên trực tiếp trong phim.", en: "Named on screen in the film." },
    summary: {
      vi: "Một vũ trụ nơi Stephen Strange bản địa đã gây ra một cuộc xâm nhập. Nhóm Illuminati giữ trật tự, cho đến khi Wanda tấn công và giết gần hết các thành viên.",
      en: "A universe whose own Stephen Strange caused an Incursion. The Illuminati keep order there until Wanda attacks and kills most of its members.",
    },
    heroes: [
      { name: "Peggy Carter", note: { vi: "Captain Carter.", en: "Captain Carter." } },
      { name: "Maria Rambeau", note: { vi: "Captain Marvel của vũ trụ này.", en: "This universe's Captain Marvel." } },
      { name: "Reed Richards", note: { vi: "Mr. Fantastic (John Krasinski).", en: "Mr. Fantastic (John Krasinski)." } },
      { name: "Charles Xavier", note: { vi: "Professor X (Patrick Stewart).", en: "Professor X (Patrick Stewart)." } },
      { name: "Black Bolt", note: { vi: "Vua của Inhumans.", en: "King of the Inhumans." } },
      { name: "Karl Mordo", note: { vi: "Phù thuỷ Tối thượng ở đây.", en: "The Sorcerer Supreme here." } },
    ],
  },
  {
    id: "earth-828",
    code: "Earth-828",
    name: { vi: "Thế giới retro của Fantastic Four", en: "The Fantastic Four's retro world" },
    medium: "mcu",
    debut: "The Fantastic Four: First Steps (2025)",
    source: {
      vi: "Do đạo diễn Matt Shakman đặt; 828 là ngày sinh của Jack Kirby (28/8), người đồng sáng tạo Fantastic Four.",
      en: "Chosen by director Matt Shakman; 828 is Jack Kirby's birthday (August 28), the Fantastic Four's co-creator.",
    },
    summary: {
      vi: "Một Trái Đất mang phong cách tương lai thập niên 60, nơi Fantastic Four là những anh hùng duy nhất. Họ đánh bại Galactus và bảo vệ con trai Franklin. Doctor Doom cũng đến từ vũ trụ này.",
      en: "A 1960s retro-future Earth where the Fantastic Four are the only heroes. They repel Galactus and protect their son Franklin. Doctor Doom comes from this universe too.",
    },
    heroes: [
      { name: "Reed Richards", note: { vi: "Mr. Fantastic (Pedro Pascal).", en: "Mr. Fantastic (Pedro Pascal)." } },
      { name: "Sue Storm", note: { vi: "Invisible Woman.", en: "The Invisible Woman." } },
      { name: "Johnny Storm", note: { vi: "Human Torch.", en: "The Human Torch." } },
      { name: "Ben Grimm", note: { vi: "The Thing.", en: "The Thing." } },
      { name: "Franklin Richards", note: { vi: "Con trai của Reed và Sue.", en: "Reed and Sue's son." } },
    ],
  },
  {
    id: "earth-10005",
    code: "Earth-10005",
    name: { vi: "Vũ trụ X-Men của Fox", en: "Fox's X-Men universe" },
    medium: "mcu",
    debut: "X-Men (2000)",
    source: { vi: "TVA gọi tên trong Deadpool & Wolverine (2024).", en: "Named by the TVA in Deadpool & Wolverine (2024)." },
    summary: {
      vi: "Vũ trụ của loạt phim X-Men do Fox sản xuất. Khi Logan (Hugh Jackman) chết, vũ trụ này mất 'sinh thể neo' và suýt bị TVA xoá bỏ, cho đến khi Deadpool và một Wolverine từ vũ trụ khác ngăn được Cassandra Nova và cứu nó.",
      en: "The world of Fox's X-Men films. After Logan (Hugh Jackman) dies, it loses its 'anchor being' and is nearly erased by the TVA, until Deadpool and a Wolverine from another universe stop Cassandra Nova and save it.",
    },
    heroes: [
      { name: "Wade Wilson", note: { vi: "Deadpool.", en: "Deadpool." } },
      { name: "Wolverine", note: { vi: "Biến thể từ vũ trụ khác, ở lại cùng Deadpool.", en: "A variant from another universe who stays with Deadpool." } },
      { name: "Charles Xavier", note: { vi: "Professor X.", en: "Professor X." } },
      { name: "Scott Summers", note: { vi: "Cyclops.", en: "Cyclops." } },
    ],
  },
  {
    id: "earth-1127",
    code: "Earth-1127",
    name: { vi: "Vũ trụ trên màn hình TVA", en: "A universe on the TVA's screens" },
    medium: "mcu",
    debut: "Avengers: Endgame Encore (2026)",
    source: { vi: "Hiển thị trên màn hình theo dõi của TVA.", en: "Shown on the TVA's monitors." },
    summary: {
      vi: "Trong cảnh bổ sung của Endgame Encore, TVA phát hiện hàng nghìn cuộc xâm nhập. Earth-1127 hiện lên khi đang va chạm với Earth-10005, hai bên cùng phóng tên lửa vào nhau.",
      en: "In Endgame Encore's added scene the TVA detects thousands of Incursions. Earth-1127 appears colliding with Earth-10005, each side firing missiles at the other.",
    },
    heroes: [],
  },
  {
    id: "earth-1438",
    code: "Earth-1438",
    name: { vi: "Quê nhà của một Tony Stark khác", en: "Home of another Tony Stark" },
    medium: "mcu",
    debut: "Avengers: Doomsday (2026)",
    source: { vi: "Nhắc tới trong lời thoại của phim.", en: "Named in the film's dialogue." },
    summary: {
      vi: "Một khoang thoát hiểm thoát khỏi vũ trụ này khi nó bị huỷ diệt ở đầu phim. Cuối phim, khoang rơi xuống thế giới mới của Doom và người bên trong là một Tony Stark (Robert Downey Jr.) của công ty Stark Solutions.",
      en: "An escape pod flees this universe as it is destroyed early in the film. At the end it crash-lands on Doom's new world, carrying a Tony Stark (Robert Downey Jr.) of Stark Solutions.",
    },
    heroes: [{ name: "Tony Stark", note: { vi: "Không phải Tony của Endgame.", en: "Not the Tony from Endgame." } }],
    spoiler: true,
  },
  {
    id: "battleworld",
    code: "Battleworld",
    name: { vi: "Thế giới cuối cùng của Doom", en: "Doom's last world" },
    medium: "mcu",
    debut: "Avengers: Doomsday (2026)",
    source: {
      vi: "Phim không đặt mã số. 'Battleworld' là tên gọi trong comic Secret Wars.",
      en: "The film gives it no number. 'Battleworld' is the name from the Secret Wars comics.",
    },
    summary: {
      vi: "Doom phá huỷ đa vũ trụ và ghép những gì còn lại thành một thế giới do hắn cai trị, gồm các vùng như Savage Land, Avalon và Helios. Đây là nơi Avengers: Secret Wars sẽ diễn ra.",
      en: "Doom destroys the multiverse and fuses what is left into one world he rules, with domains such as the Savage Land, Avalon and Helios. Avengers: Secret Wars picks up here.",
    },
    heroes: [
      { name: "Victor von Doom", note: { vi: "Kẻ thống trị, mang khuôn mặt Tony Stark.", en: "Its ruler, wearing Tony Stark's face." } },
      { name: "Steve Rogers", note: { vi: "Sống sót, chuẩn bị vào đấu trường.", en: "Survives and is headed for the fighting pits." } },
      { name: "Fantastic Four", note: { vi: "Đứng bên ngai Doom, dường như bị thay ký ức.", en: "At Doom's throne, apparently with rewritten memories." } },
    ],
    spoiler: true,
  },

  // ───────────── Animated Spider-Verse films ─────────────
  {
    id: "earth-1610-film",
    code: "Earth-1610",
    name: { vi: "Brooklyn của Miles", en: "Miles's Brooklyn" },
    medium: "animated",
    debut: "Spider-Man: Into the Spider-Verse (2018)",
    source: { vi: "Hiển thị trên màn hình trong Across the Spider-Verse (2023).", en: "Shown on screen in Across the Spider-Verse (2023)." },
    summary: {
      vi: "Miles Morales bị nhện phóng xạ cắn và trở thành Spider-Man sau khi Peter Parker của vũ trụ này hy sinh trước máy va chạm của Kingpin.",
      en: "Miles Morales is bitten by a radioactive spider and becomes Spider-Man after this universe's Peter Parker dies stopping Kingpin's collider.",
    },
    heroes: [
      { name: "Miles Morales", note: { vi: "Spider-Man.", en: "Spider-Man." } },
      { name: "Peter B. Parker", note: { vi: "Người thầy đến từ vũ trụ khác.", en: "His mentor from another universe." } },
    ],
  },
  {
    id: "earth-65-film",
    code: "Earth-65",
    name: { vi: "Thế giới của Spider-Gwen", en: "Spider-Gwen's world" },
    medium: "animated",
    debut: "Spider-Man: Into the Spider-Verse (2018)",
    source: { vi: "Hiển thị trên màn hình trong Across the Spider-Verse, giữ nguyên mã của comic.", en: "Shown on screen in Across the Spider-Verse, keeping the comics' number." },
    summary: {
      vi: "Ở đây Gwen Stacy mới là người bị nhện cắn, còn Peter Parker đã chết. Cha cô, George Stacy, là cảnh sát truy lùng Spider-Woman.",
      en: "Here Gwen Stacy is the one bitten, and Peter Parker has died. Her father, George Stacy, is the police captain hunting Spider-Woman.",
    },
    heroes: [{ name: "Gwen Stacy", note: { vi: "Spider-Woman.", en: "Spider-Woman." } }],
  },
  {
    id: "earth-928-film",
    code: "Earth-928",
    name: { vi: "Nueva York, trụ sở Spider-Society", en: "Nueva York, Spider-Society HQ" },
    medium: "animated",
    debut: "Spider-Man: Across the Spider-Verse (2023)",
    source: { vi: "Hiển thị trên màn hình trong phim.", en: "Shown on screen in the film." },
    summary: {
      vi: "Thành phố tương lai nơi Miguel O'Hara lập Spider-Society để bảo vệ các 'sự kiện chuẩn' giữ cho đa vũ trụ ổn định.",
      en: "A future city where Miguel O'Hara runs the Spider-Society, guarding the 'canon events' that keep the multiverse stable.",
    },
    heroes: [
      { name: "Miguel O'Hara", note: { vi: "Spider-Man 2099.", en: "Spider-Man 2099." } },
    ],
  },
  {
    id: "earth-50101-film",
    code: "Earth-50101",
    name: { vi: "Mumbattan", en: "Mumbattan" },
    medium: "animated",
    debut: "Spider-Man: Across the Spider-Verse (2023)",
    source: { vi: "Hiển thị trên màn hình, giữ nguyên mã của comic.", en: "Shown on screen, keeping the comics' number." },
    summary: {
      vi: "Thành phố pha trộn Mumbai và Manhattan, nơi Pavitr Prabhakar bảo vệ người dân.",
      en: "A city blending Mumbai and Manhattan, protected by Pavitr Prabhakar.",
    },
    heroes: [{ name: "Pavitr Prabhakar", note: { vi: "Spider-Man India.", en: "Spider-Man India." } }],
  },
  {
    id: "earth-42",
    code: "Earth-42",
    name: { vi: "Nơi con nhện đến", en: "Where the spider came from" },
    medium: "animated",
    debut: "Spider-Man: Across the Spider-Verse (2023)",
    source: { vi: "Hiển thị trên màn hình trong phim.", en: "Shown on screen in the film." },
    summary: {
      vi: "Con nhện cắn Miles đến từ vũ trụ này, nên Earth-42 không có Spider-Man. Miles bị mắc kẹt tại đây ở cuối phim.",
      en: "The spider that bit Miles came from here, so Earth-42 has no Spider-Man. Miles ends the film trapped here.",
    },
    heroes: [{ name: "Miles G. Morales", note: { vi: "Prowler của vũ trụ này.", en: "This universe's Prowler." } }],
  },

  // ───────────── Comics ─────────────
  {
    id: "earth-616",
    code: "Earth-616",
    name: { vi: "Vũ trụ Marvel chính (comic)", en: "The main Marvel Universe (comics)" },
    medium: "comics",
    debut: "Marvel Comics #1 (1939)",
    source: {
      vi: "Con số xuất hiện lần đầu trong truyện Captain Britain của Marvel UK (1983), sau đó thành tên chính thức.",
      en: "The number first appeared in Marvel UK's Captain Britain stories (1983) and later became official.",
    },
    summary: {
      vi: "Nơi diễn ra gần như mọi câu chuyện Marvel từ 1961 tới nay. Trong Secret Wars (2015), Earth-616 va chạm với Earth-1610 trong cuộc xâm nhập cuối cùng và bị phá huỷ, rồi được Reed Richards tái tạo.",
      en: "Home of nearly every Marvel story since 1961. In Secret Wars (2015) it collides with Earth-1610 in the final Incursion, is destroyed, and is later rebuilt by Reed Richards.",
    },
    heroes: [
      { name: "Peter Parker", note: { vi: "Spider-Man.", en: "Spider-Man." } },
      { name: "Reed Richards", note: { vi: "Mr. Fantastic, đối thủ của Doom.", en: "Mr. Fantastic, Doom's rival." } },
      { name: "Steve Rogers", note: { vi: "Captain America.", en: "Captain America." } },
      { name: "Tony Stark", note: { vi: "Iron Man.", en: "Iron Man." } },
      { name: "Thor", note: { vi: "Thần Sấm.", en: "God of Thunder." } },
      { name: "Victor von Doom", note: { vi: "Từng trở thành God Emperor Doom.", en: "Once became God Emperor Doom." } },
    ],
  },
  {
    id: "earth-1610",
    code: "Earth-1610",
    name: { vi: "Ultimate Universe (2000)", en: "The Ultimate Universe (2000)" },
    medium: "comics",
    debut: "Ultimate Spider-Man #1 (2000)",
    source: { vi: "Mã chính thức trong comic và Official Handbook.", en: "Official number in the comics and handbooks." },
    summary: {
      vi: "Phiên bản hiện đại hoá các nhân vật Marvel. Reed Richards ở đây trở thành ác nhân The Maker. Vũ trụ này bị huỷ trong Secret Wars #1 (2015) khi va chạm với Earth-616.",
      en: "A modernised take on Marvel's heroes. Its Reed Richards becomes the villain The Maker. It is destroyed in Secret Wars #1 (2015), colliding with Earth-616.",
    },
    heroes: [
      { name: "Miles Morales", note: { vi: "Spider-Man, ra mắt 2011; sau Secret Wars sống ở Earth-616.", en: "Spider-Man, debut 2011; lives on Earth-616 after Secret Wars." } },
      { name: "Peter Parker", note: { vi: "Ultimate Spider-Man.", en: "Ultimate Spider-Man." } },
      { name: "The Ultimates", note: { vi: "Phiên bản Avengers của vũ trụ này.", en: "This universe's Avengers." } },
    ],
  },
  {
    id: "earth-6160",
    code: "Earth-6160",
    name: { vi: "Ultimate Universe mới (2023)", en: "The new Ultimate Universe (2023)" },
    medium: "comics",
    debut: "Ultimate Invasion #1 (2023)",
    source: { vi: "Mã chính thức trong dòng truyện Ultimate mới.", en: "Official number of the new Ultimate line." },
    summary: {
      vi: "The Maker dựng lại thế giới này theo ý mình, chặn trước nguồn gốc của các anh hùng. Những anh hùng mới phải tự thức tỉnh để chống lại hắn.",
      en: "The Maker reshapes this world, heading off the heroes' origins before they happen. New heroes have to rise on their own to fight him.",
    },
    heroes: [
      { name: "Peter Parker", note: { vi: "Spider-Man tuổi trung niên, đã có gia đình.", en: "A married, older Spider-Man." } },
      { name: "T'Challa", note: { vi: "Ultimate Black Panther.", en: "Ultimate Black Panther." } },
    ],
  },
  {
    id: "earth-65",
    code: "Earth-65",
    name: { vi: "Vũ trụ Spider-Gwen", en: "Spider-Gwen's universe" },
    medium: "comics",
    debut: "Edge of Spider-Verse #2 (2014)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Gwen Stacy được nhện cắn thay vì Peter Parker. Cô ra mắt trong sự kiện Spider-Verse và sau đó có series riêng.",
      en: "Gwen Stacy gets the spider bite instead of Peter Parker. She debuts in the Spider-Verse event and later gets her own series.",
    },
    heroes: [{ name: "Gwen Stacy", note: { vi: "Spider-Gwen / Ghost-Spider.", en: "Spider-Gwen / Ghost-Spider." } }],
  },
  {
    id: "earth-928",
    code: "Earth-928",
    name: { vi: "Marvel 2099", en: "Marvel 2099" },
    medium: "comics",
    debut: "Spider-Man 2099 #1 (1992)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Tương lai năm 2099 bị các tập đoàn kiểm soát, nơi những anh hùng mới tiếp nối di sản của thời đại cũ.",
      en: "A corporate-ruled future in the year 2099, where new heroes carry on the legacy of the old age.",
    },
    heroes: [{ name: "Miguel O'Hara", note: { vi: "Spider-Man 2099.", en: "Spider-Man 2099." } }],
  },
  {
    id: "earth-90214",
    code: "Earth-90214",
    name: { vi: "Thế giới Noir", en: "The Noir world" },
    medium: "comics",
    debut: "Spider-Man Noir #1 (2009)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "New York thập niên 1930 thời Đại suy thoái, kể theo phong cách phim đen trắng.",
      en: "Depression-era 1930s New York, told like a black-and-white crime film.",
    },
    heroes: [{ name: "Peter Parker", note: { vi: "Spider-Man Noir.", en: "Spider-Man Noir." } }],
  },
  {
    id: "earth-14512",
    code: "Earth-14512",
    name: { vi: "Thế giới SP//dr", en: "The SP//dr world" },
    medium: "comics",
    debut: "Edge of Spider-Verse #5 (2014)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Peni Parker điều khiển bộ giáp SP//dr, được kết nối với một con nhện phóng xạ.",
      en: "Peni Parker pilots the SP//dr suit, linked with a radioactive spider.",
    },
    heroes: [{ name: "Peni Parker", note: { vi: "SP//dr.", en: "SP//dr." } }],
  },
  {
    id: "earth-8311",
    code: "Earth-8311",
    name: { vi: "Larval Earth", en: "Larval Earth" },
    medium: "comics",
    debut: "Marvel Tails #1 (1983)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Một thế giới hoạt hình toàn động vật nhân hoá.",
      en: "A cartoon world of talking animals.",
    },
    heroes: [{ name: "Peter Porker", note: { vi: "Spider-Ham.", en: "Spider-Ham." } }],
  },
  {
    id: "earth-50101",
    code: "Earth-50101",
    name: { vi: "Spider-Man: India", en: "Spider-Man: India" },
    medium: "comics",
    debut: "Spider-Man: India #1 (2004)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Câu chuyện Spider-Man được kể lại ở Mumbai.",
      en: "The Spider-Man story retold in Mumbai.",
    },
    heroes: [{ name: "Pavitr Prabhakar", note: { vi: "Spider-Man India.", en: "Spider-Man India." } }],
  },
  {
    id: "earth-295",
    code: "Earth-295",
    name: { vi: "Age of Apocalypse", en: "Age of Apocalypse" },
    medium: "comics",
    debut: "X-Men: Alpha #1 (1995)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Charles Xavier chết trẻ, Apocalypse chinh phục Bắc Mỹ và Magneto dẫn dắt X-Men. Trong Secret Wars (2015), vùng đất này trở thành một lãnh địa của Battleworld.",
      en: "Charles Xavier dies young, Apocalypse conquers North America and Magneto leads the X-Men. In Secret Wars (2015) it survives as a domain of Battleworld.",
    },
    heroes: [
      { name: "Magneto", note: { vi: "Thủ lĩnh X-Men.", en: "Leader of the X-Men." } },
      { name: "Weapon X", note: { vi: "Logan của vũ trụ này.", en: "This universe's Logan." } },
    ],
  },
  {
    id: "earth-811",
    code: "Earth-811",
    name: { vi: "Days of Future Past", en: "Days of Future Past" },
    medium: "comics",
    debut: "Uncanny X-Men #141 (1981)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Một tương lai nơi Sentinel săn lùng người đột biến. Kate Pryde gửi ý thức về quá khứ để ngăn thảm hoạ. Cũng là một lãnh địa của Battleworld năm 2015.",
      en: "A future where Sentinels hunt mutants. Kate Pryde sends her mind back to stop it. Also a Battleworld domain in 2015.",
    },
    heroes: [
      { name: "Kate Pryde", note: { vi: "Kitty Pryde trưởng thành.", en: "An adult Kitty Pryde." } },
      { name: "Wolverine", note: { vi: "Một trong những người sống sót cuối cùng.", en: "One of the last survivors." } },
    ],
  },
  {
    id: "earth-2149",
    code: "Earth-2149",
    name: { vi: "Marvel Zombies", en: "Marvel Zombies" },
    medium: "comics",
    debut: "Ultimate Fantastic Four #21 (2005)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Một virus biến các siêu anh hùng thành xác sống. Trong Secret Wars (2015), vùng này thành lãnh địa Deadlands của Battleworld.",
      en: "A virus turns the heroes into zombies. In Secret Wars (2015) it becomes Battleworld's Deadlands.",
    },
    heroes: [{ name: "Zombie Avengers", note: { vi: "Các anh hùng đã bị nhiễm.", en: "The infected heroes." } }],
  },
  {
    id: "earth-982",
    code: "Earth-982",
    name: { vi: "MC2", en: "MC2" },
    medium: "comics",
    debut: "What If...? #105 (1998)",
    source: { vi: "Mã chính thức trong comic.", en: "Official number in the comics." },
    summary: {
      vi: "Một tương lai gần, nơi thế hệ con cái của các anh hùng nối nghiệp cha mẹ.",
      en: "A near future where the heroes' children take up their parents' mantles.",
    },
    heroes: [{ name: "May 'Mayday' Parker", note: { vi: "Spider-Girl, con gái Peter và MJ.", en: "Spider-Girl, Peter and MJ's daughter." } }],
  },
  {
    id: "earth-1218",
    code: "Earth-1218",
    name: { vi: "Thế giới thật", en: "The real world" },
    medium: "comics",
    debut: "Official Handbook",
    source: { vi: "Mã Marvel dùng cho thế giới thật của chúng ta trong Official Handbook.", en: "The number Marvel's handbooks give our own real world." },
    summary: {
      vi: "Thế giới không có siêu anh hùng, nơi Marvel Comics chỉ là truyện tranh. Tức là... thế giới của bạn.",
      en: "A world without superheroes, where Marvel Comics are just comics. In other words, yours.",
    },
    heroes: [],
  },
];

// Collisions and crossings worth drawing as threads between worlds.
export const links: Link[] = [
  { a: "earth-616", b: "earth-1610", label: { vi: "Cuộc xâm nhập cuối cùng, Secret Wars (2015)", en: "The final Incursion, Secret Wars (2015)" } },
  { a: "earth-1610", b: "earth-6160", label: { vi: "The Maker xuất hiện ở cả hai", en: "The Maker links both" } },
  { a: "earth-616", b: "earth-295", label: { vi: "Lãnh địa của Battleworld (2015)", en: "Battleworld domain (2015)" } },
  { a: "earth-616", b: "earth-811", label: { vi: "Lãnh địa của Battleworld (2015)", en: "Battleworld domain (2015)" } },
  { a: "earth-616", b: "earth-2149", label: { vi: "Lãnh địa của Battleworld (2015)", en: "Battleworld domain (2015)" } },
  { a: "earth-616", b: "earth-65", label: { vi: "Spider-Verse (2014)", en: "Spider-Verse (2014)" } },
  { a: "earth-65", b: "earth-14512", label: { vi: "Spider-Verse (2014)", en: "Spider-Verse (2014)" } },
  { a: "earth-616", b: "earth-928", label: { vi: "Spider-Verse (2014)", en: "Spider-Verse (2014)" } },
  { a: "earth-616-mcu", b: "earth-838", label: { vi: "Strange và America Chavez ghé thăm", en: "Strange and America Chavez cross over" } },
  { a: "earth-616-mcu", b: "earth-10005", label: { vi: "Deadpool & Wolverine tới TVA", en: "Deadpool & Wolverine reach the TVA" } },
  { a: "earth-10005", b: "earth-1127", label: { vi: "Va chạm trên màn hình TVA", en: "Colliding on the TVA's screens" } },
  { a: "earth-616-mcu", b: "earth-828", label: { vi: "Doomsday", en: "Doomsday" } },
  { a: "earth-616-mcu", b: "battleworld", label: { vi: "Hợp nhất thành Battleworld", en: "Fused into Battleworld" }, spoiler: true },
  { a: "earth-828", b: "battleworld", label: { vi: "Hợp nhất thành Battleworld", en: "Fused into Battleworld" }, spoiler: true },
  { a: "earth-1438", b: "battleworld", label: { vi: "Khoang của Tony rơi xuống", en: "Tony's pod lands" }, spoiler: true },
  { a: "earth-1610-film", b: "earth-65-film", label: { vi: "Into the Spider-Verse", en: "Into the Spider-Verse" } },
  { a: "earth-1610-film", b: "earth-928-film", label: { vi: "Across the Spider-Verse", en: "Across the Spider-Verse" } },
  { a: "earth-928-film", b: "earth-50101-film", label: { vi: "Across the Spider-Verse", en: "Across the Spider-Verse" } },
  { a: "earth-1610-film", b: "earth-42", label: { vi: "Con nhện đến từ đây", en: "The spider came from here" } },
];

export function findUniverse(id: string) {
  return universes.find((u) => u.id === id);
}
