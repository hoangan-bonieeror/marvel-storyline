import type { Recap } from "./recap-types";

// Multiverse Saga recaps. Sources: Marvel.com film pages, Marvel Cinematic
// Universe Wiki, and major outlets' ending explainers for 2025–2026 films.
export const multiverseRecaps: Record<string, Recap> = {
  "black-widow": {
    vi: "Ngay sau Civil War, Natasha Romanoff trốn chạy và trở về với 'gia đình' điệp viên cũ: Yelena, Alexei (Red Guardian) và Melina. Họ cùng đánh sập Phòng Đỏ của Dreykov và giải phóng các Widow bị điều khiển.",
    en: "Right after Civil War, Natasha Romanoff, on the run, reunites with her old spy 'family': Yelena, Alexei (Red Guardian) and Melina. Together they bring down Dreykov's Red Room and free the mind-controlled Widows.",
    doom: {
      vi: "Giới thiệu Yelena Belova, người sau này dẫn dắt nhóm Thunderbolts* và có mặt trong Doomsday.",
      en: "Introduces Yelena Belova, who later leads the Thunderbolts* and appears in Doomsday.",
    },
  },
  "shang-chi": {
    vi: "Shang-Chi phải đối mặt với cha mình, Wenwu, thủ lĩnh tổ chức Ten Rings, người bị một thực thể cổ xưa lừa mở cánh cổng ở làng Ta Lo. Cuối phim, Wong cho biết mười chiếc nhẫn đang phát tín hiệu đến một nơi chưa ai biết.",
    en: "Shang-Chi confronts his father Wenwu, leader of the Ten Rings, who is tricked by an ancient being into opening a gate at the village of Ta Lo. At the end, Wong reveals the ten rings are sending a signal to somewhere unknown.",
    doom: {
      vi: "Shang-Chi (Simu Liu) góp mặt trong Doomsday.",
      en: "Shang-Chi (Simu Liu) appears in Doomsday.",
    },
  },
  eternals: {
    vi: "Nhóm Eternals bất tử, sống ẩn trên Trái Đất hàng ngàn năm, phát hiện nhiệm vụ thật của họ là giúp Celestial Tiamut chào đời, đồng nghĩa với việc Trái Đất bị huỷ diệt. Họ chọn chống lại các Celestial và chặn đứng Tiamut.",
    en: "The immortal Eternals, hidden on Earth for millennia, learn their true mission is to help the Celestial Tiamut be born, which would destroy Earth. They turn against the Celestials and stop Tiamut's emergence.",
    doom: {
      vi: "Xác Tiamut hoá đá giữa đại dương trở thành nguồn adamantium trong Captain America: Brave New World.",
      en: "Tiamut's frozen body in the ocean becomes the adamantium source in Captain America: Brave New World.",
    },
  },
  "spider-man-no-way-home": {
    vi: "Danh tính Spider-Man bị lộ, Peter nhờ Doctor Strange làm phép để mọi người quên, nhưng câu thần chú hỏng kéo các phản diện từ vũ trụ khác tới. Cùng hai Spider-Man từ vũ trụ khác, Peter sửa lại mọi chuyện, nhưng cái giá là cả thế giới, kể cả MJ và Ned, quên mất cậu.",
    en: "With his identity exposed, Peter asks Doctor Strange for a spell to make the world forget, but it goes wrong and pulls villains in from other universes. Alongside two other Spider-Men, Peter sets things right, at the cost of everyone, MJ and Ned included, forgetting him.",
    doom: {
      vi: "Lần đầu đa vũ trụ va chạm trên màn ảnh lớn; mở đường cho Spider-Man: Brand New Day.",
      en: "The first big-screen multiverse collision, and the setup for Spider-Man: Brand New Day.",
    },
    mustWatch: true,
  },
  "doctor-strange-multiverse-of-madness": {
    vi: "Strange bảo vệ America Chavez, cô gái có khả năng nhảy giữa các vũ trụ, khỏi Wanda Maximoff đang bị sách Darkhold tha hoá. Phim giới thiệu khái niệm 'Incursion': khi hai vũ trụ va vào nhau và một bên bị huỷ diệt.",
    en: "Strange protects America Chavez, a girl who can hop between universes, from a Darkhold-corrupted Wanda Maximoff. The film introduces 'Incursions': when two universes collide and one is destroyed.",
    doom: {
      vi: "Khái niệm Incursion là nền tảng của Doomsday và Secret Wars. Wanda (Elizabeth Olsen) trở lại trong Doomsday.",
      en: "Incursions are the backbone of Doomsday and Secret Wars. Wanda (Elizabeth Olsen) returns in Doomsday.",
    },
    mustWatch: true,
  },
  "thor-love-and-thunder": {
    vi: "Thor đối đầu Gorr, kẻ thề giết mọi vị thần, trong khi Jane Foster cầm búa Mjolnir trở thành Mighty Thor dù đang mắc bệnh ung thư. Jane hy sinh, và Thor nhận nuôi con gái của Gorr.",
    en: "Thor battles Gorr, who has sworn to kill every god, while Jane Foster wields Mjolnir as the Mighty Thor despite her cancer. Jane dies, and Thor adopts Gorr's daughter.",
    doom: {
      vi: "Thor (Chris Hemsworth) là một trong các Avenger trở lại trong Doomsday.",
      en: "Thor (Chris Hemsworth) is among the Avengers returning in Doomsday.",
    },
  },
  "black-panther-wakanda-forever": {
    vi: "Sau cái chết của vua T'Challa, Wakanda bị thế giới nhòm ngó vibranium và đối đầu Namor, vua của vương quốc dưới biển Talokan. Shuri vượt qua nỗi đau để trở thành Black Panther mới.",
    en: "After King T'Challa's death, Wakanda faces a world hungry for vibranium and a clash with Namor, king of the underwater nation Talokan. Shuri works through her grief to become the new Black Panther.",
    doom: {
      vi: "Shuri (Letitia Wright), M'Baku và Namor đều góp mặt trong Doomsday.",
      en: "Shuri (Letitia Wright), M'Baku and Namor all appear in Doomsday.",
    },
  },
  "ant-man-quantumania": {
    vi: "Scott Lang cùng gia đình bị hút vào Thế giới Lượng tử và chạm trán Kang the Conqueror, một biến thể của He Who Remains bị lưu đày. Cảnh sau phim hé lộ 'Hội đồng Kang' gồm vô số biến thể.",
    en: "Scott Lang and his family are pulled into the Quantum Realm and face Kang the Conqueror, an exiled variant of He Who Remains. A credits scene reveals a 'Council of Kangs' made of countless variants.",
    doom: {
      vi: "Kang từng là phản diện chính của Multiverse Saga trước khi Marvel chuyển sang Doctor Doom. Ant-Man (Paul Rudd) có mặt trong Doomsday.",
      en: "Kang was the Multiverse Saga's planned big villain before Marvel pivoted to Doctor Doom. Ant-Man (Paul Rudd) appears in Doomsday.",
    },
  },
  "guardians-of-the-galaxy-vol-3": {
    vi: "Để cứu Rocket đang hấp hối, nhóm Vệ binh tấn công High Evolutionary, kẻ đã tạo ra Rocket. Phim khép lại chặng đường của đội hình cũ: mỗi thành viên chọn một con đường riêng.",
    en: "To save a dying Rocket, the Guardians take on the High Evolutionary, the man who created him. The film closes the original team's journey as each member chooses a new path.",
  },
  "the-marvels": {
    vi: "Năng lực của Carol Danvers, Monica Rambeau và Kamala Khan bị đan xen, khiến họ hoán đổi vị trí mỗi khi dùng sức mạnh. Để vá một vết rách không gian, Monica bị kẹt trong vũ trụ khác, nơi cô gặp Beast của X-Men.",
    en: "Carol Danvers, Monica Rambeau and Kamala Khan's powers become entangled, swapping their places whenever they use them. Sealing a rip in space leaves Monica stranded in another universe, where she meets the X-Men's Beast.",
    doom: {
      vi: "Beast (Kelsey Grammer) từ vũ trụ X-Men của Fox xuất hiện lại trong Doomsday.",
      en: "Beast (Kelsey Grammer), from the Fox X-Men universe, is back in Doomsday.",
    },
  },
  "deadpool-and-wolverine": {
    vi: "Cơ quan TVA cho biết vũ trụ của Deadpool (vũ trụ X-Men của Fox) sắp tàn lụi vì mất đi Wolverine. Deadpool lôi một biến thể Wolverine 'tệ nhất' về, đánh bại Cassandra Nova trong Hư Không và cứu được vũ trụ của mình.",
    en: "The TVA reveals that Deadpool's universe (the Fox X-Men world) is dying because it lost its Wolverine. Deadpool recruits the 'worst' Wolverine variant, defeats Cassandra Nova in the Void, and saves his universe.",
    doom: {
      vi: "Giữ vũ trụ X-Men của Fox tồn tại, nơi các nhân vật X-Men trong Doomsday đến từ đó.",
      en: "Keeps the Fox X-Men universe alive, which is where Doomsday's X-Men come from.",
    },
    mustWatch: true,
  },
  "captain-america-brave-new-world": {
    vi: "Sam Wilson trong vai Captain America mới bị cuốn vào âm mưu nhắm vào Tổng thống Thaddeus Ross, giữa lúc các nước tranh giành adamantium từ xác Celestial. Ross biến thành Red Hulk; kẻ giật dây là Samuel Sterns.",
    en: "Sam Wilson, the new Captain America, is caught in a conspiracy against President Thaddeus Ross as nations race for adamantium from the Celestial's body. Ross becomes the Red Hulk; Samuel Sterns pulls the strings.",
    doom: {
      vi: "Cảnh sau phim, Sterns cảnh báo về 'những thế giới khác' đang đến. Sam Wilson (Anthony Mackie) có mặt trong Doomsday.",
      en: "In the credits scene Sterns warns that 'other worlds' are coming. Sam Wilson (Anthony Mackie) appears in Doomsday.",
    },
    mustWatch: true,
  },
  thunderbolts: {
    vi: "Yelena, Bucky, Red Guardian, Ghost và John Walker, những kẻ bị Valentina de Fontaine lợi dụng, buộc phải hợp sức khi Bob, một người có năng lực như thần, biến thành Void và nuốt chửng New York. Cuối phim, Valentina công bố họ là 'The New Avengers'.",
    en: "Yelena, Bucky, Red Guardian, Ghost and John Walker, all used by Valentina de Fontaine, team up when Bob, a man with god-like power, turns into the Void and swallows New York. Valentina ends by branding them 'The New Avengers'.",
    doom: {
      vi: "Cảnh sau phim cho thấy phi thuyền của Fantastic Four từ vũ trụ khác tiến vào Trái Đất chính.",
      en: "The credits scene shows the Fantastic Four's ship from another universe arriving on the main Earth.",
    },
    mustWatch: true,
  },
  "fantastic-four-first-steps": {
    vi: "Ở Earth-828 mang phong cách retro thập niên 60, Fantastic Four phải bảo vệ hành tinh khỏi Galactus, kẻ muốn lấy đứa con chưa chào đời của Reed và Sue. Sue đẩy được Galactus qua cổng không gian; bé Franklin chào đời với năng lực bí ẩn.",
    en: "On a 1960s retro-futurist Earth-828, the Fantastic Four defend their planet from Galactus, who wants Reed and Sue's unborn son. Sue pushes Galactus through a portal, and baby Franklin is born with mysterious powers.",
    doom: {
      vi: "Cảnh giữa phim hé lộ Doctor Doom đang ở bên bé Franklin. Fantastic Four là một trong ba đội chính của Doomsday.",
      en: "A mid-credits scene reveals Doctor Doom beside baby Franklin. The Fantastic Four are one of Doomsday's three main teams.",
    },
    mustWatch: true,
  },
  "spider-man-brand-new-day": {
    vi: "Không ai còn nhớ Peter Parker. Cậu sống một mình làm Spider-Man thì bị cuốn vào cuộc chiến với Damage Control, nhóm The Hand và Jean Grey, cô gái có năng lực ngoại cảm đang tìm cách cứu em gái. Cuối phim, Ned dường như nhận ra Peter.",
    en: "Nobody remembers Peter Parker. Living alone as Spider-Man, he is pulled into a fight involving Damage Control, The Hand, and Jean Grey, a telepath trying to save her sister. In the end, Ned seems to recognize Peter.",
    doom: {
      vi: "Sự xuất hiện của Jean Grey hé mở mutant trong vũ trụ chính. Cảnh sau phim cho thấy Spider-Man đã rời Trái Đất.",
      en: "Jean Grey's arrival hints at mutants in the main universe. The credits scene shows Spider-Man has left the planet.",
    },
  },
  "avengers-doomsday": {
    vi: "Avengers, Fantastic Four và X-Men từ ba vũ trụ khác nhau bị đẩy vào cùng một hướng va chạm trước mối đe doạ diệt vong do Doctor Doom (Robert Downey Jr.) cầm đầu. Phim mở đầu cho cái kết của Multiverse Saga trong Avengers: Secret Wars (2027).",
    en: "Avengers, the Fantastic Four and the X-Men from three universes are set on a collision course against an existential threat led by Doctor Doom (Robert Downey Jr.). It sets up the Multiverse Saga's finale, Avengers: Secret Wars (2027).",
  },
};
