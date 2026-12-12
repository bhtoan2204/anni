# Web kỷ niệm 1 năm Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trang tĩnh kỷ niệm 1 năm Toàn & Bình, mở hộp quà, nhạc, tuyết, đồng hồ đếm, gallery, thư.

**Architecture:** `index.html` + `css/style.css` + `js/*.js` (ES modules không cần build), ảnh webp trong `img/`, nhạc trong `audio/`. Một file JS cho mỗi hiệu ứng/phần.

**Tech Stack:** HTML/CSS/JS thuần, canvas 2D, Google Fonts (Fraunces, Be Vietnam Pro, Great Vibes). Không thư viện bắt buộc.

**Spec:** docs/superpowers/specs/2026-12-12-anniversary-site-design.md

## Global Constraints

- Ngày bắt đầu: 2025-12-07 00:00 giờ Việt Nam (UTC+7). Noel: 2026-12-25 00:00 UTC+7.
- Xưng "ông xã / bà xã". Chữ sentence case, không ALL CAPS nhãn, không mũi tên "→" trên nút, không gạch "—" kiểu mẫu.
- Màu: #16213A #B3202E #F2C46D #F7F3EE #F7B2C7. Tối đa 3 font như spec.
- Ảnh Ninh Bình chỉ nằm trong phần "Bà xã của ông xã", caption không nói "chuyến đi của tụi mình".
- Mobile 375px không tràn ngang; focus bàn phím nhìn thấy; `prefers-reduced-motion` tắt tuyết/parallax/pháo giấy.
- Mọi ảnh `<img>` có `alt` tiếng Việt, ảnh ≤ 1600px cạnh dài, webp, tổng `img/` < 4MB.

## Review Focus

- Mở trang bằng điện thoại, chưa bấm gì: nhạc KHÔNG được tự phát; chỉ phát sau khi bấm hộp quà.
- Bình bấm quá nhanh/bấm hộp quà hai lần: không phát nhạc đôi, không lỗi.
- Tắt nhạc rồi cuộn trang: nút nhạc vẫn nhớ trạng thái tắt.
- Trình duyệt bật giảm chuyển động: trang vẫn đọc được đầy đủ, không có phần bị ẩn do chờ animation.
- Mất mạng/ font không tải: chữ vẫn đọc được (font fallback), tiếng Việt có dấu không vỡ.

---

### Task 1: Chuẩn bị ảnh, nhạc, khung trang

**Files:** Create `img/*.webp`, `index.html`, `css/style.css`, `js/main.js`, `img/manifest.json`; giữ `assets/` (gốc) và `audio/`.
**Interfaces:** Produces: `img/<tên-ngắn>.webp` (tên mô tả: `photobooth-wood`, `photobooth-minnie`, `zootopia`, `bunny-red`, `berets`, `concert`, `bouquet`, `binh-*`); biến CSS `--night --red --gold --snow --pink`.

- [ ] Bước 1: xem 3 ảnh gốc chưa xem (a92c6d63, c8820d80, e4c99960) rồi gán tên.
- [ ] Bước 2: `ffmpeg` nén 16 ảnh sang webp ≤1600px, chất lượng 80. Kiểm: `du -sh img` < 4MB, ảnh nào cũng mở được.
- [ ] Bước 3: `index.html` có các `<section id="gate|hero|counter|together|binh|letter|footer">` và token CSS. Kiểm: mở bằng `python3 -m http.server`, không lỗi console.
- [ ] Bước 4: commit.

### Task 2: Màn mở hộp quà + nhạc

**Files:** `js/gate.js`, `js/audio.js`, CSS tương ứng.
**Interfaces:** Produces: `initAudio(src: string): {play(): void, toggle(): boolean}`; `initGate(onOpen: () => void): void`. Consumes: không.

- [ ] Bước 1: hộp quà CSS (thân, nắp, nơ), dòng "Quà anni trễ. Mở ra đi bà xã".
- [ ] Bước 2: bấm → nắp bay, gọi `audio.play()` đúng một lần (khoá cờ `opened`), gọi `onOpen`, gate mờ đi rồi `hidden`. Kiểm bằng trình duyệt headless: bấm 2 lần, `audio.played` chỉ bắt đầu một lần.
- [ ] Bước 3: nút nhạc nổi, `aria-pressed`, lưu trạng thái trong biến (không localStorage).
- [ ] Bước 4: commit.

### Task 3: Hero, tuyết, đèn dây, pháo giấy

**Files:** `js/snow.js`, `js/confetti.js`, CSS đèn dây.
**Interfaces:** Produces: `startSnow(canvas: HTMLCanvasElement): {stop(): void}`; `burstConfetti(canvas: HTMLCanvasElement, x: number, y: number): void`. Hai hàm đều no-op khi `matchMedia('(prefers-reduced-motion: reduce)').matches`.

- [ ] Bước 1: tuyết ~120 hạt (60 trên mobile), dừng khi tab ẩn.
- [ ] Bước 2: hero ảnh Minnie, "Toàn & Bình" Great Vibes, parallax nhẹ.
- [ ] Bước 3: `onOpen` gọi `burstConfetti` giữa màn. Kiểm: giảm chuyển động bật thì không có canvas chuyển động.
- [ ] Bước 4: commit.

### Task 4: Đồng hồ sống + đếm ngược Noel

**Files:** `js/counter.js`, test `tests/counter.test.mjs`.
**Interfaces:** Produces: `diffParts(from: Date, to: Date): {days:number,hours:number,minutes:number,seconds:number}` (không âm; nếu to<from trả 0).

- [ ] Bước 1: test: `diffParts(new Date('2025-12-07T00:00:00+07:00'), new Date('2026-12-12T12:34:56+07:00'))` → `{days:370,hours:5,minutes:34,seconds:56}`; và `to<from` → tất cả 0.
- [ ] Bước 2: chạy `node --test tests/` thấy FAIL.
- [ ] Bước 3: cài đặt, chạy lại thấy PASS.
- [ ] Bước 4: gắn DOM, cập nhật mỗi giây; sau 25/12 hiện "Giáng sinh vui vẻ" thay vì số âm.
- [ ] Bước 5: commit.

### Task 5: "Ở Sài Gòn với nhau" + lightbox

**Files:** `js/gallery.js`, CSS.
**Interfaces:** Produces: `initLightbox(root: HTMLElement): void` (bấm ảnh có `data-full` mở, Esc/bấm nền đóng, trả focus).

- [ ] Bước 1: 6 ảnh cặp xếp lệch, caption một dòng mỗi ảnh (đùa, cụ thể theo ảnh: mũ cáo và thỏ, bờm thỏ đỏ, mũ nồi cà rốt, photobooth).
- [ ] Bước 2: reveal bằng `IntersectionObserver`; nếu reduced-motion hoặc không hỗ trợ thì hiện luôn.
- [ ] Bước 3: lightbox, kiểm phím Tab/Esc. Commit.

### Task 6: "Bà xã của ông xã"

**Files:** CSS/HTML phần `#binh`.

- [ ] Bước 1: ảnh bó hoa làm mở đầu, ảnh Ninh Bình + concert dạng dải cuộn ngang trên mobile. Caption không nhắc chuyến đi chung. Commit.

### Task 7: Lá thư

**Files:** `js/letter.js`, CSS.
**Interfaces:** Produces: `initLetter(root: HTMLElement): void`; nút "Thả tim" gọi `burstHearts()` trong cùng file.

- [ ] Bước 1: phong bì bấm mở (button, `aria-expanded`), nội dung là văn bản thật trong DOM (không chỉ animation), dùng nội dung spec, bỏ câu có "[...]" nếu Toàn chưa điền.
- [ ] Bước 2: commit.

### Task 8: Kiểm tra cuối

- [ ] Chụp ảnh trang ở 375px và 1280px bằng headless chromium (nếu cài được), xem lại. Sửa tràn ngang, chữ đè.
- [ ] `node --test tests/` PASS; console không lỗi; `grep -n '\[' index.html` không còn ngoặc vuông chờ điền; `du -sh img audio`.
- [ ] Commit; ghi cách mở (`python3 -m http.server`) vào README ngắn.
