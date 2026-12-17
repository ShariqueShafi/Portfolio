# 🎬 SHARIQUE SHAFI — CINEMATIC PORTFOLIO BLUEPRINT
**Master Planning Document | Version 1.0**

---

## 🧭 VISION STATEMENT

A scroll-driven, cinematic single-page portfolio where a **realistic 3D avatar of Sharique** walks through 8 distinct scenes — each representing a chapter of his life, skills, and work. As the visitor scrolls, the avatar transitions environments, costumes, and animations, creating an immersive storytelling experience unlike any standard portfolio.

---

## 🎨 DESIGN DIRECTION

| Property | Decision |
|---|---|
| **Aesthetic** | Cinematic & Story-like — dramatic, immersive |
| **Avatar Style** | Realistic 3D dummy (Ready Player Me free avatar — to be replaced with Sharique's own face later) |
| **Navigation** | Scroll-driven — avatar walks as user scrolls |
| **Layout** | Single-page, full-screen sections |
| **Color Palette** | Deep midnight navy `#0A0E1A` + cinematic gold `#C9A84C` + electric blue `#3B82F6` + off-white `#F0EDE8` |
| **Typography** | Display: *Playfair Display* / Body: *DM Sans* |
| **Mood** | Like a film — each section is a "scene" |
| **Bg Texture** | Cinematic grain overlay, subtle dark vignette |

---

## 🗺️ SITE STRUCTURE — 8 CINEMATIC SCENES

```
[SCENE 0] ——— HERO / TITLE CARD
[SCENE 1] ——— EDUCATION (avatar in formal suit)
[SCENE 2] ——— CODING & WEB DEV (avatar at computer)
[SCENE 3] ——— FINANCE & DATA (avatar at whiteboard with charts)
[SCENE 4] ——— DIGITAL MARKETING & SEO (avatar presenting PPT)
[SCENE 5] ——— AI & AUTOMATION (avatar surrounded by AI interfaces)
[SCENE 6] ——— CREATIVE PORTFOLIO (avatar with camera/design tools)
[SCENE 7] ——— EXPERIENCE & LEADERSHIP (avatar addressing a crowd)
[SCENE 8] ——— CONTACT (avatar waving goodbye)
```

---

## 📁 FILE STRUCTURE FOR DEVELOPMENT

```
portfolio/
├── index.html                  ← Main HTML shell
├── style.css                   ← Global styles, animations, cinematic effects
├── main.js                     ← Scroll controller, scene transitions
├── avatar/
│   ├── avatar-dummy.glb        ← Merged avatar+animations (from Blender)
│   │                             Source: Ready Player Me (free dummy)
│   │                             Animations: Mixamo (free)
│   │                             → Replace with Sharique's real avatar later
│   └── avatar-controller.js    ← Three.js / Spline avatar animation logic
├── scenes/
│   ├── scene0-hero.js
│   ├── scene1-education.js
│   ├── scene2-coding.js
│   ├── scene3-finance.js
│   ├── scene4-marketing.js
│   ├── scene5-ai.js
│   ├── scene6-creative.js
│   ├── scene7-experience.js
│   └── scene8-contact.js
├── assets/
│   ├── images/                 ← Project screenshots, photos
│   ├── videos/                 ← Demo reels (optional)
│   └── icons/                  ← Skill icons, logos
└── data/
    └── portfolio-content.js    ← All text content in one place
```

---

## 🛠️ TECHNOLOGY STACK RECOMMENDATION

### Option A — Full Custom (Advanced, Best Result)
| Layer | Technology |
|---|---|
| **3D Avatar & Scene** | Three.js + GSAP ScrollTrigger |
| **Avatar Model** | Ready Player Me (free realistic 3D avatar) |
| **Animations** | GSAP + CSS keyframes |
| **Scroll Engine** | GSAP ScrollTrigger |
| **Styling** | Tailwind CSS + custom CSS |
| **Build Tool** | Vite |

### Option B — Easier Build (Recommended to Start)
| Layer | Technology |
|---|---|
| **3D Avatar** | Spline (no-code 3D tool, embed via iframe/script) |
| **Scroll Animations** | GSAP ScrollTrigger |
| **Styling** | Vanilla CSS with animations |
| **Build** | Pure HTML/CSS/JS (no build tool needed) |

> **Recommendation:** Start with **Option B** — use Spline for the 3D avatar scene, GSAP for scroll-triggered animations on text/cards, and pure HTML/CSS/JS. This can be deployed directly to GitHub Pages or Vercel.

---

## 🧩 AVATAR COSTUME PLAN PER SCENE

> **Note:** All outfits use free Ready Player Me dummy avatars. Create 8 separate avatar URLs at demo.readyplayer.me — one per scene outfit. Replace with Sharique's real avatar URL when ready.

| Scene | Environment | Avatar Outfit | Animation |
|---|---|---|---|
| Hero | Dark cinematic void | Casual smart | Standing, subtle breathing |
| Education | Library / campus hall | Formal suit, tie | Walking in, sitting, reading |
| Coding | Dark dev room, monitors | Hoodie + casual | Typing at keyboard |
| Finance | Office with charts | Blazer, formal | Writing on whiteboard |
| Marketing | Stage with projector | Smart casual | Presenting, gesturing |
| AI & Automation | Futuristic lab, holograms | Techwear | Interacting with holographic UI |
| Creative | Studio with camera & screens | Creative casual | Holding camera, designing |
| Experience | Conference room / outdoor | Formal | Shaking hands, leading |
| Contact | Doorway / exit scene | Casual | Waving, smiling |

---

## 📋 CONTENT FILES TO BE CREATED

1. `01_SCENE0_HERO.md` — Hero section content
2. `02_SCENE1_EDUCATION.md` — Education section content
3. `03_SCENE2_CODING.md` — Web dev & coding projects
4. `04_SCENE3_FINANCE.md` — Finance & data analytics projects
5. `05_SCENE4_MARKETING.md` — Digital marketing content
6. `06_SCENE5_AI.md` — AI & automation projects
7. `07_SCENE6_CREATIVE.md` — Graphic design, films, photography
8. `08_SCENE7_EXPERIENCE.md` — Work experience & leadership
9. `09_SCENE8_CONTACT.md` — Contact section
10. `10_SKILLS_MATRIX.md` — All skills mapped for visual display
11. `11_TECH_GUIDE.md` — Step-by-step build guide for developer

---

## ⚠️ CONTENT PENDING FROM SHARIQUE

The following will be added in next conversation:
- [ ] Short films / reels / teaser details & titles
- [ ] Photography niche & platform links
- [ ] AI video details (tool used, purpose)
- [ ] earticleblog.com details (niche, ranking articles)
- [ ] LinkedIn URL, GitHub, social links
- [ ] Personal color preferences / brand logo

---

## 🚀 DEPLOYMENT PLAN

| Platform | Cost | Ease |
|---|---|---|
| **GitHub Pages** | Free | Easy — just push to repo |
| **Vercel** | Free | Very easy — drag & drop |
| **Netlify** | Free | Easy — drag & drop |

> Recommended: **Vercel** for fastest deployment with custom domain support.

---

*This document is the master reference. All scene content files reference this blueprint.*
