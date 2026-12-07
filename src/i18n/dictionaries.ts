import type { Locale } from "./config";

const vi = {
  meta: {
    title: "Marvel Storyline: Trước ngày Doomsday",
    description:
      "Hiểu trọn cốt truyện vũ trụ Marvel trước khi Avengers: Doomsday ra mắt. Dòng thời gian phim, các arc comic và tin tức mới nhất.",
  },
  nav: { home: "Trang chủ", storyline: "Dòng thời gian", comics: "Comic", news: "Tin tức" },
  hero: {
    kicker: "Hồ sơ đa vũ trụ",
    title: ["Trước", "ngày", "Doomsday"],
    lead: "Mười tám năm, hơn ba mươi bộ phim, vô số vũ trụ song song. Cuộn xuống để đi lại toàn bộ câu chuyện dẫn đến cuộc đối đầu với Doctor Doom.",
    cta: "Bắt đầu hành trình",
    scroll: "Cuộn để khám phá",
  },
  countdown: {
    label: "Avengers: Doomsday ra rạp sau",
    released: "Avengers: Doomsday đã ra rạp",
    days: "ngày",
    hours: "giờ",
    minutes: "phút",
    seconds: "giây",
  },
  chapters: {
    kicker: "Hai chương lớn",
    title: "Câu chuyện được kể qua hai Saga",
    infinity: {
      name: "Infinity Saga",
      years: "2008 – 2019",
      blurb: "Sáu viên đá Vô cực, một Titan điên loạn và cái búng tay xoá sổ một nửa sự sống.",
    },
    multiverse: {
      name: "Multiverse Saga",
      years: "2021 – nay",
      blurb: "Dòng thời gian vỡ vụn, các biến thể xuất hiện, và những cuộc xâm nhập giữa các vũ trụ.",
    },
    open: "Mở chương",
  },
  teasers: {
    comicsTitle: "Góc Comic",
    comicsText: "Những arc kinh điển về Doctor Doom và Secret Wars, kể lại bằng hình ảnh.",
    newsTitle: "Tin tức Marvel",
    newsText: "Tin mới về phim, series và comic, cập nhật tự động mỗi vài giờ.",
    more: "Xem thêm",
  },
  storyline: {
    kicker: "Dòng thời gian",
    title: "Đi lại hành trình MCU",
    lead: "Mỗi Saga là một chương, mỗi bộ phim là một cảnh. Cuộn để xem câu chuyện mở ra và cách từng phim dẫn tới Doomsday.",
    phase: "Phase",
    mustWatch: "Nên xem trước Doomsday",
    soon: "Tóm tắt đang được biên soạn",
    doomLink: "Liên quan Doomsday",
    filterAll: "Toàn bộ phim",
    filterMust: "Chỉ phim nên xem",
    spoiler: "Cảnh báo: có tiết lộ nội dung (spoiler) của các phim.",
    finale: "Chương tiếp theo",
    inTheaters: "Ra rạp 18.12.2026",
  },
  comics: {
    kicker: "Góc Comic",
    title: "Các arc dẫn lối",
    lead: "Mười một câu chuyện comic giúp bạn hiểu Doctor Doom, các cuộc va chạm đa vũ trụ và Secret Wars, xếp theo thứ tự xuất bản.",
    issues: "Số phát hành",
    creators: "Tác giả",
    why: "Vì sao nên đọc",
    essential: "Nên đọc trước",
    path: "Lộ trình đọc",
    note: "Hình minh hoạ trên trang này do dự án tự vẽ, không phải bìa truyện gốc.",
  },
  news: {
    kicker: "Bản tin",
    title: "Tin tức Marvel",
    lead: "Tự động tổng hợp từ các trang tin uy tín. Bấm vào để đọc bài gốc.",
    empty: "Chưa có tin. Bản tin sẽ tự động cập nhật sau lần build tiếp theo.",
    source: "Nguồn",
    read: "Đọc bài gốc",
    updated: "Cập nhật lúc",
    international: "Tin quốc tế (tiếng Anh)",
  },
  footer: {
    note: "Dự án fan, phi lợi nhuận. Marvel và các nhân vật liên quan thuộc bản quyền của Marvel Entertainment.",
  },
  switchLang: "English",
};

export type Dictionary = typeof vi;

const en: Dictionary = {
  meta: {
    title: "Marvel Storyline: Before Doomsday",
    description:
      "Catch up on the whole Marvel story before Avengers: Doomsday. A film timeline, key comic arcs and the latest news.",
  },
  nav: { home: "Home", storyline: "Timeline", comics: "Comics", news: "News" },
  hero: {
    kicker: "Multiverse files",
    title: ["Before", "the", "Doomsday"],
    lead: "Eighteen years, more than thirty films, countless parallel worlds. Scroll down to relive the whole story that leads to the showdown with Doctor Doom.",
    cta: "Start the journey",
    scroll: "Scroll to explore",
  },
  countdown: {
    label: "Avengers: Doomsday hits theaters in",
    released: "Avengers: Doomsday is now in theaters",
    days: "days",
    hours: "hours",
    minutes: "min",
    seconds: "sec",
  },
  chapters: {
    kicker: "Two great chapters",
    title: "A story told in two Sagas",
    infinity: {
      name: "Infinity Saga",
      years: "2008 – 2019",
      blurb: "Six Infinity Stones, a mad Titan, and the snap that erased half of all life.",
    },
    multiverse: {
      name: "Multiverse Saga",
      years: "2021 – now",
      blurb: "A shattered timeline, variants everywhere, and universes colliding.",
    },
    open: "Open chapter",
  },
  teasers: {
    comicsTitle: "Comics corner",
    comicsText: "Classic Doctor Doom and Secret Wars arcs, retold in pictures.",
    newsTitle: "Marvel news",
    newsText: "Fresh news on films, series and comics, refreshed automatically every few hours.",
    more: "See more",
  },
  storyline: {
    kicker: "Timeline",
    title: "Relive the MCU journey",
    lead: "Each Saga is a chapter, each film a scene. Scroll to watch the story unfold and see how each film leads to Doomsday.",
    phase: "Phase",
    mustWatch: "Watch before Doomsday",
    soon: "Recap in progress",
    doomLink: "Doomsday link",
    filterAll: "All films",
    filterMust: "Must-watch only",
    spoiler: "Heads up: these recaps contain spoilers.",
    finale: "Next chapter",
    inTheaters: "In theaters 18.12.2026",
  },
  comics: {
    kicker: "Comics corner",
    title: "The arcs that point the way",
    lead: "Eleven comic stories that explain Doctor Doom, the multiverse Incursions and Secret Wars, in publication order.",
    issues: "Issues",
    creators: "Creators",
    why: "Why read it",
    essential: "Read first",
    path: "Reading path",
    note: "Illustrations on this page are original artwork, not the real comic covers.",
  },
  news: {
    kicker: "Newsroom",
    title: "Marvel news",
    lead: "Gathered automatically from trusted outlets. Tap a story to read the original.",
    empty: "No news yet. The feed fills in on the next build.",
    source: "Source",
    read: "Read the original",
    updated: "Updated",
    international: "International",
  },
  footer: {
    note: "A non-profit fan project. Marvel and related characters are trademarks of Marvel Entertainment.",
  },
  switchLang: "Tiếng Việt",
};

const dictionaries: Record<Locale, Dictionary> = { vi, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
