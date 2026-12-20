import type { Bilingual } from "./recap-types";

export type Motif = "mask" | "battleworld" | "crown" | "armor" | "incursion" | "flame" | "hex" | "scarlet";

export type Arc = {
  slug: string;
  title: string;
  issues: string;
  year: string;
  creators: string;
  motif: Motif;
  sfx: string; // comic sound effect shown on the panel
  summary: Bilingual;
  why: Bilingual;
  essential?: boolean;
};

// Key comic arcs for understanding Doctor Doom, Incursions and Secret Wars.
// Sources: Marvel.com issue pages and articles, Wikipedia, Marvel Database.
export const arcs: Arc[] = [
  {
    slug: "first-doom",
    title: "Fantastic Four #5: Prisoners of Doctor Doom",
    issues: "Fantastic Four #5",
    year: "1962",
    creators: "Stan Lee, Jack Kirby",
    motif: "mask",
    sfx: "DOOM!",
    summary: {
      vi: "Lần đầu Doctor Doom xuất hiện: một thiên tài mặc giáp, che mặt, bạn học cũ của Reed Richards, ép Fantastic Four du hành ngược thời gian để cướp kho báu của Râu Đen.",
      en: "Doctor Doom's debut: an armored, masked genius and Reed Richards' old classmate, who forces the Fantastic Four back in time to steal Blackbeard's treasure.",
    },
    why: {
      vi: "Nền tảng của mối thù Doom và Reed Richards, cặp đối đầu sẽ quyết định Secret Wars.",
      en: "The root of the Doom vs. Reed Richards rivalry that will decide Secret Wars.",
    },
  },
  {
    slug: "secret-wars-1984",
    title: "Secret Wars (1984)",
    issues: "Marvel Super Heroes Secret Wars #1–12",
    year: "1984–1985",
    creators: "Jim Shooter, Mike Zeck, Bob Layton",
    motif: "battleworld",
    sfx: "KRAKOOM!",
    summary: {
      vi: "Thực thể Beyonder bắt các anh hùng và phản diện đến hành tinh Battleworld để chiến đấu. Doom đánh cắp sức mạnh của Beyonder và trong thoáng chốc trở thành một vị thần.",
      en: "The Beyonder whisks heroes and villains to Battleworld to fight. Doom steals the Beyonder's power and briefly becomes a god.",
    },
    why: {
      vi: "Bản gốc của tên gọi Secret Wars và ý tưởng Doom chiếm quyền năng tối thượng.",
      en: "The original Secret Wars, and the first time Doom seizes ultimate power.",
    },
  },
  {
    slug: "emperor-doom",
    title: "Emperor Doom",
    issues: "Marvel Graphic Novel #27",
    year: "1987",
    creators: "David Michelinie, Bob Hall",
    motif: "crown",
    sfx: "KNEEL!",
    summary: {
      vi: "Doom dùng một thiết bị điều khiển tâm trí cả hành tinh và trị vì Trái Đất. Thế giới trở nên hoà bình hơn, khiến các anh hùng phải tự hỏi có nên lật đổ hắn hay không.",
      en: "Doom mind-controls the entire planet and rules Earth. The world becomes more peaceful, leaving the heroes to ask whether they should overthrow him at all.",
    },
    why: {
      vi: "Cho thấy Doom tin mình là người cứu thế giới, không phải kẻ ác.",
      en: "Shows that Doom believes he is the world's savior, not its villain.",
    },
  },
  {
    slug: "triumph-and-torment",
    title: "Doctor Strange and Doctor Doom: Triumph and Torment",
    issues: "Marvel Graphic Novel #49",
    year: "1989",
    creators: "Roger Stern, Mike Mignola",
    motif: "flame",
    sfx: "FWOOSH!",
    summary: {
      vi: "Doom thắng cuộc thi phép thuật để trở thành Sorcerer Supreme và đổi lấy sự giúp đỡ của Doctor Strange: cùng xuống địa ngục của Mephisto giải cứu linh hồn mẹ mình.",
      en: "Doom wins a sorcery contest and calls in Doctor Strange's help to storm Mephisto's hell and free his mother's soul.",
    },
    why: {
      vi: "Một trong những câu chuyện nhân văn nhất về Doom, kết hợp khoa học và phép thuật.",
      en: "One of the most human Doom stories, mixing science and sorcery.",
    },
  },
  {
    slug: "unthinkable",
    title: "Fantastic Four: Unthinkable",
    issues: "Fantastic Four (vol. 3) #67–70, #500",
    year: "2002–2003",
    creators: "Mark Waid, Mike Wieringo",
    motif: "hex",
    sfx: "SHRAAK!",
    summary: {
      vi: "Doom từ bỏ khoa học để theo phép thuật hắc ám, hy sinh mối tình đầu Valeria để đổi lấy sức mạnh, rồi nhắm vào gia đình Richards.",
      en: "Doom abandons science for dark magic, sacrificing his first love Valeria for power, then turns on the Richards family.",
    },
    why: {
      vi: "Doom ở trạng thái tàn nhẫn nhất, và mối liên hệ với con cái nhà Richards.",
      en: "Doom at his most ruthless, and his link to the Richards children.",
    },
  },
  {
    slug: "books-of-doom",
    title: "Books of Doom",
    issues: "Books of Doom #1–6",
    year: "2005–2006",
    creators: "Ed Brubaker, Pablo Raimondi",
    motif: "mask",
    sfx: "VICTOR!",
    summary: {
      vi: "Nguồn gốc của Victor von Doom do chính hắn kể lại: tuổi thơ Latveria, người mẹ phù thuỷ, vụ tai nạn ở trường đại học và việc khoác lên mặt nạ.",
      en: "Victor von Doom's origin, told in his own words: a Latverian childhood, his witch mother, the college accident, and the mask.",
    },
    why: {
      vi: "Điểm khởi đầu dễ nhất để hiểu Doom là ai.",
      en: "The easiest starting point for understanding who Doom is.",
    },
    essential: true,
  },
  {
    slug: "house-of-m",
    title: "House of M",
    issues: "House of M #1–8",
    year: "2005",
    creators: "Brian Michael Bendis, Olivier Coipel",
    motif: "scarlet",
    sfx: "NO MORE!",
    summary: {
      vi: "Wanda Maximoff mất kiểm soát, viết lại thực tại thành một thế giới do mutant thống trị, rồi xoá gần hết năng lực của mutant chỉ bằng ba chữ 'No more mutants'.",
      en: "Wanda Maximoff loses control and rewrites reality into a mutant-ruled world, then strips most mutants of their powers with three words: 'No more mutants.'",
    },
    why: {
      vi: "Wanda và X-Men đều có mặt trong Doomsday, và Wanda nằm trong số những người Doom bắt giữ để lấy sức mạnh; arc này cho thấy năng lực thay đổi thực tại của cô.",
      en: "Wanda and the X-Men are both in Doomsday, where Wanda is among those Doom captures for her power; this shows her reality-warping strength.",
    },
  },
  {
    slug: "hickman-avengers",
    title: "Avengers & New Avengers: Time Runs Out",
    issues: "Avengers (vol. 5) #1–44, New Avengers (vol. 3) #1–33",
    year: "2012–2015",
    creators: "Jonathan Hickman, Jerome Opeña, Steve Epting, et al.",
    motif: "incursion",
    sfx: "INCURSION!",
    summary: {
      vi: "Các vũ trụ bắt đầu va vào nhau (Incursion). Nhóm bí mật Illuminati phải chọn giữa phá huỷ Trái Đất khác hay để cả hai cùng diệt vong, trong khi Avengers chia rẽ. Kết thúc khi đa vũ trụ sụp đổ hoàn toàn.",
      en: "Universes start crashing into each other (Incursions). The secret Illuminati must choose between destroying other Earths or letting both die, while the Avengers fracture. It ends with the multiverse collapsing.",
    },
    why: {
      vi: "Doomsday đi theo đúng tinh thần 'Time Runs Out': các vũ trụ va chạm, anh hùng thất bại, và đa vũ trụ sụp đổ thành Battleworld.",
      en: "Doomsday follows the spirit of 'Time Runs Out': universes collide, the heroes fail, and the multiverse collapses into Battleworld.",
    },
    essential: true,
  },
  {
    slug: "secret-wars-2015",
    title: "Secret Wars (2015)",
    issues: "Secret Wars #1–9",
    year: "2015",
    creators: "Jonathan Hickman, Esad Ribić",
    motif: "battleworld",
    sfx: "GOD EMPEROR!",
    summary: {
      vi: "Khi đa vũ trụ bị huỷ diệt, Doom cướp sức mạnh của Beyonder, ghép các mảnh vũ trụ còn sót lại thành Battleworld và trị vì như Thần Hoàng đế. Reed Richards dẫn những người sống sót lật đổ hắn và tái tạo đa vũ trụ.",
      en: "With the multiverse destroyed, Doom steals the Beyonders' power, stitches the surviving fragments into Battleworld and rules as God Emperor. Reed Richards leads the survivors to topple him and rebuild the multiverse.",
    },
    why: {
      vi: "Doomsday kết thúc đúng như mở đầu của arc này: Doom là Thần Hoàng đế của Battleworld. Đây là bản đồ đọc trước tốt nhất cho Avengers: Secret Wars (17.12.2027).",
      en: "Doomsday ends exactly where this arc begins, with Doom as God Emperor of Battleworld. The best reading map for Avengers: Secret Wars (17 Dec 2027).",
    },
    essential: true,
  },
  {
    slug: "infamous-iron-man",
    title: "Infamous Iron Man",
    issues: "Infamous Iron Man #1–12",
    year: "2016–2017",
    creators: "Brian Michael Bendis, Alex Maleev",
    motif: "armor",
    sfx: "CLANG!",
    summary: {
      vi: "Sau Secret Wars, một Doom đã thay đổi quyết định chuộc lỗi bằng cách khoác áo giáp Iron Man khi Tony Stark nằm hôn mê.",
      en: "After Secret Wars, a changed Doom tries to redeem himself by taking up the Iron Man armor while Tony Stark lies in a coma.",
    },
    why: {
      vi: "Càng thú vị khi Doom của MCU mang khuôn mặt Tony Stark (phim chưa giải thích vì sao), và một Tony khác vừa rơi xuống Battleworld. Trong comic, Doom luôn là Victor von Doom, không phải Tony.",
      en: "Even more fitting now that the MCU's Doom wears Tony Stark's face (the film doesn't explain why) and another Tony has just landed on Battleworld. In the comics, Doom is always Victor von Doom, never Tony.",
    },
  },
  {
    slug: "one-world-under-doom",
    title: "One World Under Doom",
    issues: "One World Under Doom #1–9",
    year: "2025",
    creators: "Ryan North, R.B. Silva",
    motif: "crown",
    sfx: "BOW!",
    summary: {
      vi: "Trở thành Sorcerer Supreme sau sự kiện Blood Hunt, Doom tuyên bố mình là Hoàng đế của cả Trái Đất và bắt đầu cai trị, buộc các anh hùng chọn cách đối phó.",
      en: "Having become Sorcerer Supreme after Blood Hunt, Doom declares himself Emperor of all Earth and starts to rule, forcing the heroes to decide how to respond.",
    },
    why: {
      vi: "Arc Doom mới nhất: một góc nhìn về thế giới dưới quyền Doom, rất gần với Battleworld sau Doomsday.",
      en: "The newest Doom arc: a look at a world under Doom's rule, close to post-Doomsday Battleworld.",
    },
  },
];
