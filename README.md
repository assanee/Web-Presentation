# Humansoft Open API — Presentation

เว็บ Presentation สำหรับนำเสนอสรุปผลการพัฒนาระบบ **Humansoft Open API Platform** ครบทั้ง 5 ฟีเจอร์หลัก พร้อม Slide Navigation, Background Effects และ Responsive Design

## Features ที่นำเสนอ

| # | Feature | Status |
|---|---------|--------|
| 1 | Open API — API Key Management | Completed |
| 2 | Webhook Configuration & Event Subscription | Completed |
| 3 | OAuth 2.0 Client Configuration | Completed |
| 4 | Humansoft Open API Documentation | Completed |
| 5 | K-Cash Connect Plus & KCashSync Agent | Completed |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Libraries:** React Flow (`@xyflow/react`), Three.js
- **Fonts:** Outfit, Noto Sans Thai, JetBrains Mono

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Slide Navigation

| Input | Action |
|-------|--------|
| `→` / `↓` / `Space` | Slide ถัดไป |
| `←` / `↑` | Slide ก่อนหน้า |
| `Home` | กลับ Slide แรก |
| `End` | ไป Slide สุดท้าย |
| Swipe ซ้าย/ขวา | เปลี่ยน Slide (Touch) |

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout + fonts
│   ├── page.tsx            # Entry point
│   └── globals.css         # Global styles
├── components/
│   ├── Presentation.tsx    # Main presentation controller
│   ├── BackgroundEffects.tsx
│   ├── NavBar.tsx
│   ├── SlideIndicators.tsx
│   ├── ColorBends.tsx
│   ├── Icons.tsx
│   ├── KCashFlowDiagram.tsx
│   └── slides/
│       ├── TitleSlide.tsx
│       ├── AgendaSlide.tsx
│       ├── FeatureSlide.tsx
│       ├── SummarySlide.tsx
│       └── ThankYouSlide.tsx
├── data/
│   └── features.ts         # Slide content data
└── public/
    └── feature-list.html
```
