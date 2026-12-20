# Marvel Storyline

Website song ngữ (Tiếng Việt / English) giúp hiểu trọn cốt truyện vũ trụ Marvel sau *Avengers: Doomsday* và trước *Avengers: Secret Wars* (17.12.2027): dòng thời gian phim MCU, góc comic riêng, và bản tin Marvel tự động.

## Chạy thử

```bash
npm install
npm run dev     # http://localhost:3000/vi/
npm run build   # xuất web tĩnh vào thư mục out/
```

## Cấu trúc

- `src/app/[lang]/` – các trang (trang chủ, storyline, comics, news) cho `vi` và `en`
- `src/i18n/dictionaries.ts` – toàn bộ chữ trên giao diện, hai ngôn ngữ
- `src/data/sagas.ts` – dữ liệu phim theo Saga / Phase
- `src/data/news.json` – tin tức (sinh tự động)
- `src/components/` – các thành phần giao diện và animation (Motion)

## Deploy

Đẩy lên nhánh `main` là GitHub Actions tự build và deploy lên GitHub Pages
(Settings → Pages → Source: **GitHub Actions**). Workflow cũng chạy lại mỗi 3 giờ để làm mới tin tức.

---
Dự án fan, phi lợi nhuận. Marvel và các nhân vật liên quan thuộc bản quyền của Marvel Entertainment.
