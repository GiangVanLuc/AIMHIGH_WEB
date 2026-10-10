# AimHigh Design System

Bộ design system của giao diện AimHigh: token màu/khoảng cách/bo góc/đổ bóng/chuyển động, style component (`ah-*`), icon, mascot Aimi, logo, bản dịch VI và 102 component React.

## Cấu trúc

| File | Nội dung |
|---|---|
| `styles/tokens.css` | Design tokens (CSS variables). Theme `[data-theme="student"]` (mặc định) và `[data-theme="exam"]` (giao diện thi trung tính). |
| `styles/components.css` | Style cho mọi component, tiền tố `ah-*`. |
| `styles/cms.css` | Bộ công cụ CMS: toast, thẻ, bảng gọn, bộ lọc, mật độ khung quản trị. |
| `styles/aimi-chat.css` | Chatbot Aimi: nút nổi góc phải dưới (desktop) và bottom sheet (mobile). |
| `components.js` | Toàn bộ component React (viết bằng `React.createElement`, không cần JSX). |
| `assets/icons.js` | Bộ icon (định dạng node SVG, nét 2px, viewBox 24). Dùng `<Icon name="..."/>`. |
| `assets/aimi.js` | Mascot Aimi theo trạng thái: default, reading, listening, writing, speaking, vocabulary, exam, ai, streak, achievement, empty, relaxed, error, determined… |
| `assets/logos.js` | Logo AimHigh (full, stacked, icon, bản nền tối). |
| `assets/vi.js` | Từ điển tiếng Việt cho chuỗi trong component (`tr()`). |
| `index.js` | Điểm vào: import CSS + components, export `Aimhigh` và từng component. |

## Dùng

```js
import React from 'react';
import { Button, StatTile, AppShell, useT } from './design-system';
const h = React.createElement;

function MyScreen() {
  const t = useT();                       // t('Tiếng Việt', 'English')
  return h(AppShell, { active: 'progress' },
    h(StatTile, { label: t('Bài đã làm', 'Tests'), value: 43, icon: 'list-checks' }),
    h(Button, { variant: 'navy', iconRight: 'arrow-right' }, t('Học tiếp', 'Continue')));
}
```

Bọc app trong `LangProvider` (ngôn ngữ lưu ở `localStorage['ah-lang']`). Với JSX, đổi file sang `.jsx`, thêm `@vitejs/plugin-react` vào Vite rồi viết `<Button variant="navy">` như bình thường.

## Bộ công cụ CMS

Dùng cho các màn quản trị và giáo viên (`AdminShell`):

| Component | Dùng để |
|---|---|
| `notify(title, { tone, description, action })` | Hiện toast ở góc phải trên (AdminShell và AppShell đã gắn sẵn `ToastHost`). `action: { label: 'Hoàn tác', onClick }` cho thao tác có thể hoàn tác. |
| `CmsCard` | Thẻ nội dung có tiêu đề, icon, số đếm, mô tả, nút ở góc. `flush` để bảng tràn sát mép. |
| `CmsTable` | Bảng gọn: sắp xếp cột, chọn nhiều dòng + thanh thao tác hàng loạt, bấm dòng để mở chi tiết, phân trang phía client, trạng thái rỗng. |
| `SearchBox`, `FilterSelect` | Ô tìm kiếm và bộ lọc gọn cho thanh công cụ (`.cm-tools`). |
| `ConfirmDialog` | Hộp xác nhận cho thao tác xoá/không hoàn tác được. |

Class tiện ích: `.cm-kpis` (hàng 4 chỉ số), `.cm-split` (nội dung + cột phải dính), `.cm-form`, `.cm-row2`, `.cm-kv`, `.cm-drop`, `.cm-prog`, `.cm-chip`, `.cm-id`, `.cm-title`, `.cm-sub`.

## Quy ước

- Màu: navy (`--navy-900`) cho chữ/nút chính, vàng gà con (`--chick-400`) cho điểm nhấn/streak, xanh (`--blue-500`) cho hành động và link. Mỗi kỹ năng có một màu: `--skill-reading`, `--skill-listening`, `--skill-writing`, `--skill-speaking` (kèm `-soft` làm nền).
- Font: Nunito (`--ah-font-display` cho tiêu đề, `--ah-font-text` cho nội dung). Số dùng class `ah-num` (tabular).
- Bo góc thẻ `--radius-lg` (16px), khoảng cách theo thang `--space-*` (4px).
- Mọi chuỗi hiển thị đều song ngữ; thuật ngữ IELTS (Reading, Band, Matching Headings…) giữ tiếng Anh ở cả hai ngôn ngữ.
- Chuyển động dùng `--dur-*` / `--ease-*`; tự tắt khi người dùng bật “reduce motion”.

## Component

`AdminShell`, `AimiChat`, `CmsCard`, `CmsTable`, `ConfirmDialog`, `FilterSelect`, `SearchBox`, `ToastHost`, `AppShell`, `ArticleCard`, `AskAimi`, `AudioPlayer`, `AudioStrip`, `AutosaveIndicator`, `AvatarFrame`, `Badge`, `BarChart`, `BlogMega`, `BottomNav`, `Breadcrumb`, `Button`, `ChartContainer`, `Checkbox`, `CoverArt`, `DataTable`, `Difficulty`, `Discussion`, `Drawer`, `Dropdown`, `Egg`, `EggField`, `EmptyState`, `ExamClock`, `ExamFrame`, `ExamHeader`, `ExamPassage`, `ExamProvider`, `ExamSettings`, `ExitModal`, `FeedbackPanel`, `Flashcard`, `GameArt`, `GameCard`, `GoalCard`, `Heatmap`, `HelpModal`, `HeroMascotBadge`, `HeroSkillCluster`, `Icon`, `IconButton`, `Input`, `LangProvider`, `LangSwitch`, `Leaderboard`, `LeagueCard`, `LineChart`, `ListeningTest`, `Logo`, `LogoMark`, `LookupPopover`, `Mascot`, `Modal`, `ModeCard`, `MultiSelect`, `NotesDrawer`, `PageHeader`, `Pagination`, `PartNav`, `Popover`, `PracticeCard`, `PracticeHeader`, `Progress`, `ProgressPath`, `ProgressRing`, `QuestionGroup`, `QuestionNav`, `Radio`, `RadioGroup`, `ReadingTest`, `Recorder`, `ResultCard`, `RichTextEditor`, `SearchField`, `Select`, `SelectionToolbar`, `Skeleton`, `SkeletonCard`, `SkillBadge`, `SkillCard`, `SplitPane`, `StarMark`, `StatTile`, `StatusPill`, `StreakCard`, `SubmitModal`, `TIERS`, `Tabs`, `TestBar`, `TestCard`, `TierBadge`, `Timer`, `Toast`, `ToolRail`, `Tooltip`, `TopNav`, `VocabSetCard`, `WritingEditor`, `WritingTest`

## Tokens

### navy

| Token | Value |
|---|---|
| `--navy-900` | `#0B1F3A` |
| `--navy-800` | `#142C4F` |
| `--navy-700` | `#1E3A63` |
| `--navy-100` | `#E3E9F3` |

### blue

| Token | Value |
|---|---|
| `--blue-500` | `#356DFF` |
| `--blue-600` | `#2E62F0` |
| `--blue-700` | `#2453D6` |
| `--blue-100` | `#DCE6FF` |
| `--blue-50` | `#EEF3FF` |

### chick

| Token | Value |
|---|---|
| `--chick-400` | `#FFD75E` |
| `--chick-600` | `#F2B632` |
| `--chick-100` | `#FFF1C2` |

### warm

| Token | Value |
|---|---|
| `--warm-50` | `#FFFBEF` |

### bg

| Token | Value |
|---|---|
| `--bg` | `#F7F9FC` |

### surface

| Token | Value |
|---|---|
| `--surface` | `#FFFFFF` |
| `--surface-sunken` | `#EFF3F8` |

### border

| Token | Value |
|---|---|
| `--border` | `#E1E7EF` |
| `--border-strong` | `#7F8DA2` |

### ink

| Token | Value |
|---|---|
| `--ink` | `#0E1B2E` |
| `--ink-secondary` | `#55637A` |
| `--ink-tertiary` | `#647187` |
| `--ink-inverse` | `#FFFFFF` |
| `--ink-inverse-secondary` | `#B8C4D6` |

### success

| Token | Value |
|---|---|
| `--success-600` | `#16784F` |
| `--success-500` | `#1F9D66` |
| `--success-50` | `#E4F5EC` |

### warning

| Token | Value |
|---|---|
| `--warning-700` | `#9A5B00` |
| `--warning-500` | `#F2A516` |
| `--warning-50` | `#FFF4DC` |

### error

| Token | Value |
|---|---|
| `--error-600` | `#C23434` |
| `--error-500` | `#D14343` |
| `--error-50` | `#FDECEC` |

### skill

| Token | Value |
|---|---|
| `--skill-reading` | `#2556DB` |
| `--skill-reading-soft` | `#E6EDFF` |
| `--skill-listening` | `#00876A` |
| `--skill-listening-soft` | `#DDF3EF` |
| `--skill-writing` | `#A8461A` |
| `--skill-writing-soft` | `#FBE9DF` |
| `--skill-speaking` | `#8E3B9E` |
| `--skill-speaking-soft` | `#F3E6F7` |

### heat

| Token | Value |
|---|---|
| `--heat-0` | `#EBEFF5` |
| `--heat-1` | `#FFEDB8` |
| `--heat-2` | `#FFD75E` |
| `--heat-3` | `#F0A92B` |
| `--heat-4` | `#B86E00` |

### highlight

| Token | Value |
|---|---|
| `--highlight` | `#FFE58A` |

### note

| Token | Value |
|---|---|
| `--note-mark` | `#CFE0FF` |

### tier

| Token | Value |
|---|---|
| `--tier-bronze` | `#9A5524` |
| `--tier-silver` | `#5B6778` |
| `--tier-gold` | `#946200` |
| `--tier-platinum` | `#16756B` |
| `--tier-diamond` | `#2453D6` |
| `--tier-master` | `#6A2FC2` |
| `--tier-legend` | `#B3261E` |

### focus

| Token | Value |
|---|---|
| `--focus-ring` | `#356DFF` |
| `--focus-ring-on-dark` | `#FFD75E` |

### scrim

| Token | Value |
|---|---|
| `--scrim` | `rgba(11, 31, 58, 0.48)` |

### shadow

| Token | Value |
|---|---|
| `--shadow-xs` | `0 1px 2px rgba(11, 31, 58, 0.06)` |
| `--shadow-sm` | `0 1px 3px rgba(11, 31, 58, 0.08), 0 1px 2px rgba(11, 31, 58, 0.04)` |
| `--shadow-md` | `0 8px 20px -6px rgba(11, 31, 58, 0.14), 0 2px 4px rgba(11, 31, 58, 0.04)` |
| `--shadow-lg` | `0 20px 44px -12px rgba(11, 31, 58, 0.24), 0 4px 10px rgba(11, 31, 58, 0.06)` |

### space

| Token | Value |
|---|---|
| `--space-0-5` | `2px` |
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--space-10` | `40px` |
| `--space-12` | `48px` |
| `--space-16` | `64px` |
| `--space-24` | `96px` |

### radius

| Token | Value |
|---|---|
| `--radius-xs` | `6px` |
| `--radius-sm` | `8px` |
| `--radius-md` | `12px` |
| `--radius-lg` | `16px` |
| `--radius-xl` | `18px` |
| `--radius-full` | `999px` |

### bp

| Token | Value |
|---|---|
| `--bp-mobile` | `390px` |
| `--bp-tablet` | `768px` |
| `--bp-tablet-l` | `1024px` |
| `--bp-laptop` | `1280px` |
| `--bp-desktop` | `1440px` |

### container

| Token | Value |
|---|---|
| `--container-max` | `1200px` |
| `--container-admin` | `1440px` |

### measure

| Token | Value |
|---|---|
| `--measure-passage` | `68ch` |

### nav

| Token | Value |
|---|---|
| `--nav-height` | `52px` |

### exam

| Token | Value |
|---|---|
| `--exam-bar-height` | `48px` |

### bottom

| Token | Value |
|---|---|
| `--bottom-nav-height` | `56px` |

### z

| Token | Value |
|---|---|
| `--z-sticky` | `10` |
| `--z-nav` | `100` |
| `--z-dropdown` | `200` |
| `--z-drawer` | `300` |
| `--z-modal` | `400` |
| `--z-toast` | `500` |
| `--z-tooltip` | `600` |

### font

| Token | Value |
|---|---|
| `--font-display` | `"Nunito", system-ui, -apple-system, "Segoe UI", sans-serif` |
| `--font-text` | `"Nunito", system-ui, -apple-system, "Segoe UI", sans-serif` |
