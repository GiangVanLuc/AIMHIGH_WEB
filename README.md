# AimHigh — Ứng dụng học viên

Ứng dụng học viên AimHigh: landing, đăng nhập, dashboard, luyện đề, làm bài 4 kỹ năng, kết quả, từ vựng & game, tiến bộ, tài khoản, góc kiến thức, chatbot Aimi và 25 màn mobile.

React 18 + Vite. Repo này tự chứa design system AimHigh (`src/design-system/`), không phụ thuộc repo khác.

## Chạy

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # ra dist/
```

Yêu cầu Node 18+. Mở màn bất kỳ bằng `#TênMàn`, ví dụ `/#Progress`.

## Cấu trúc

```
src/
├─ design-system/   tokens, CSS, icon, mascot Aimi, logo, i18n, component React (xem README trong thư mục)
├─ pages/           70 màn, mỗi file export { w, g, css, r }
├─ prototype/       router hash + menu chuyển màn + luật điểm bấm (chỉ dùng cho prototype)
└─ main.js
docs/prototype-standalone.html   bản prototype một file HTML để đối chiếu
```

## Liên kết sang CMS

Một số nút mở màn nằm ở app kia trong tab mới. Copy `.env.example` thành `.env` và đặt `VITE_OTHER_APP_URL`.

## Design system dùng chung

Repo `aimhigh-web` và `aimhigh-cms` đều có cùng một bản `src/design-system/`. Khi sửa design system ở một repo, nhớ chép sang repo kia (hoặc sau này tách thành package riêng `@aimhigh/design-system` trên npm registry nội bộ).

Thêm màn mới: tạo file trong `src/pages/`, đăng ký ở `src/pages/index.js`, thêm vào `GROUPS`/`NAMES` trong `src/prototype/runtime.js`. Khi làm app thật, thay `src/prototype/` bằng React Router và gọi API.
