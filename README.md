# Memory Book

A cinematic, interactive 3D memory book built with Next.js 15, React Three Fiber, GSAP, and Framer Motion. Flip through photographs, letters, video memories, milestones, and timelines — all rendered as physical pages in a candlelit 3D environment.

Primary target: **Samsung Galaxy Z Fold 3** — the physical hinge of the device aligns with the virtual book spine.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router), React 19 |
| 3D | Three.js, React Three Fiber, @react-three/drei |
| Post-processing | @react-three/postprocessing (Bloom + Vignette) |
| Animation | GSAP + @gsap/react (page flip), Framer Motion (UI) |
| Smooth scroll | Lenis |
| Audio | Howler.js |
| Video | React Player |
| Styling | Tailwind CSS |
| Language | TypeScript (strict mode) |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          Root layout with all providers
│   ├── page.tsx            Landing / intro page
│   └── book/
│       └── page.tsx        The 3D book viewer
├── components/
│   ├── book/               3D R3F components
│   ├── pages/              Per-page-type content components
│   ├── ui/                 Loading screen, audio player, nav
│   └── providers/          BookProvider, AudioProvider, LenisProvider
├── hooks/                  Custom React hooks
├── lib/                    content.ts, utils.ts
├── data/
│   ├── pages.json          All memory page content
│   └── music.json          Background music tracks
└── types/
    └── book.ts             Shared TypeScript types
```

---

## Adding a New Memory Page

Edit `src/data/pages.json` and add a new entry. The `type` field determines which component is used to render it.

### Supported Page Types

#### `cover`
The opening page of the book.
```json
{
  "id": "page-001",
  "type": "cover",
  "title": "Our Story",
  "subtitle": "A collection of moments",
  "date": "2018 — 2024",
  "imageSrc": "/images/cover.jpg",
  "imageAlt": "Description for screen readers"
}
```

#### `photo`
A full-bleed photo with optional caption.
```json
{
  "id": "page-002",
  "type": "photo",
  "title": "The Day We Met",
  "date": "March 14, 2018",
  "imageSrc": "/images/photo.jpg",
  "imageAlt": "Alt description",
  "caption": "Caption text displayed in the frosted glass panel."
}
```

#### `video`
An embedded video (YouTube, Vimeo, direct MP4).
```json
{
  "id": "page-003",
  "type": "video",
  "title": "The Proposal",
  "date": "September 3, 2022",
  "videoUrl": "https://www.youtube.com/watch?v=...",
  "videoPoster": "/images/poster.jpg",
  "caption": "Caption shown before the video plays."
}
```

#### `letter`
A handwritten-style letter on warm parchment.
Supports simple Markdown: `**bold**`, `*italic*`, paragraph breaks.
```json
{
  "id": "page-004",
  "type": "letter",
  "date": "December 25, 2019",
  "letterBody": "**Dear future self,**\n\nThis year taught me...",
  "letterSignature": "With love, your younger self",
  "backgroundColorHex": "#F5E6C8",
  "textColorHex": "#2C1810"
}
```

#### `timeline`
A horizontal (desktop) or vertical (mobile) chronological list.
```json
{
  "id": "page-005",
  "type": "timeline",
  "title": "The Years",
  "events": [
    { "year": "2018", "label": "First meeting", "description": "Optional detail." },
    { "year": "2019", "label": "Moving in together" }
  ]
}
```

#### `milestone`
A centered card with a Lucide icon.
Use any [Lucide icon name](https://lucide.dev) for the `icon` field (e.g. `"Heart"`, `"Star"`, `"Camera"`).
```json
{
  "id": "page-006",
  "type": "milestone",
  "title": "We Said Yes",
  "subtitle": "Engaged",
  "date": "September 3, 2022",
  "icon": "Heart",
  "description": "Description of this milestone."
}
```

### Common Optional Fields

| Field | Description |
|---|---|
| `backgroundColorHex` | Page background color (e.g. `"#0D0B08"`) |
| `textColorHex` | Page text color |
| `audioTrackId` | ID from `music.json` — crossfades to this track on page entry |

---

## Adding Audio Tracks

Edit `src/data/music.json`:

```json
[
  {
    "id": "track-001",
    "title": "Quiet Hours",
    "src": "/audio/quiet-hours.mp3",
    "loop": true
  }
]
```

Place audio files in `public/audio/`. Supported formats: MP3, OGG.

---

## Deployment

### Vercel (recommended)

```bash
npx vercel --prod
```

Or connect your GitHub repository to Vercel. The `vercel.json` is pre-configured.

### Environment Variables

No environment variables are required for the base app. If you integrate Supabase for content management, add:

```env
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

---

## Samsung Galaxy Z Fold 3 Testing Notes

### Testing in Chrome DevTools
1. Open DevTools → More tools → Sensors
2. Enable the **Dual screen** device emulation
3. Select "Samsung Galaxy Z Fold 3" from the device list

### What to Test

| Mode | Expected Behavior |
|---|---|
| Folded (cover screen, ~412×914) | CSS-only flip cards, no WebGL, large touch targets |
| Unfolded (inner screen, ~717×768) | Full WebGL book with two-page spread layout |
| Rotation between states | Layout should instantly adapt on `visualViewport` resize |

### Hinge Alignment
- Open the book on the inner display
- The 3D book spine (vertical center line) should visually align with the physical fold crease
- The HingeShadow component renders a subtle gradient at `50vw` to reinforce this

### S Pen Support
- The swipe gesture hook listens to both `touch` and `pointer` events simultaneously
- S Pen hover does not trigger page navigation — only intentional swipe/click does
- Minimum swipe threshold is 60px on fold devices to avoid accidental triggers near the hinge

### Performance
- On inner screen: Bloom is disabled, only Vignette is active
- Target: < 50 draw calls, 60fps on Snapdragon 888
- Three.js is not imported at all on cover screen or mobile — bundle is excluded via `next/dynamic`

---

## Development Scripts

```bash
npm run dev        # Start development server (localhost:3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

---

## Content Images

Place images in `public/images/`. Reference them as `/images/filename.jpg` in `pages.json`.

Recommended image sizes:
- Cover / Photo pages: `1920×1080` or `1200×1600` (landscape or portrait)
- Video posters: `1280×720`

All images are optimized by Next.js Image Optimization automatically.

---

## License

MIT
