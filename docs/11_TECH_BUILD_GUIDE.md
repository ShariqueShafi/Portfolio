# TECHNICAL BUILD GUIDE
## How to Build the Cinematic 3D Portfolio — Step by Step

---

## 🗺️ OVERVIEW

This guide walks through building Sharique's cinematic scroll-driven portfolio from scratch. It is structured in **5 phases** with increasing complexity.

---

## ✅ PHASE 1 — SETUP (Day 1)

### Step 1: Create Project Structure
```
mkdir sharique-portfolio
cd sharique-portfolio
```

Create this folder structure:
```
sharique-portfolio/
├── index.html
├── style.css
├── main.js
├── assets/
│   ├── images/
│   ├── videos/
│   └── icons/
└── scenes/
    └── (scene JS files added later)
```

### Step 2: Install Required Libraries (via CDN — no build tool needed)

Add these to your HTML `<head>`:
```html
<!-- GSAP (Animation Engine) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

<!-- Three.js (3D Avatar) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
```

---

## ✅ PHASE 2 — 3D AVATAR SETUP (Days 2–4)

### Step 3: Get the Dummy Avatar (Ready Player Me — Free, No Account)

**Option A — Use a pre-made CDN URL directly (fastest, zero setup):**
```html
<!-- Paste this URL directly as avatar src in code -->
https://models.readyplayer.me/638df693d72bffc6fa17943c.glb
```

**Option B — Create your own free dummy (5 mins):**
1. Go to: https://demo.readyplayer.me (no login needed)
2. Click "Continue without photo"
3. Pick male base → skin: medium-warm brown, hair: short black, outfit of choice
4. Click Done → copy the URL: `https://models.readyplayer.me/[ID].glb`
5. Use this URL in all code references

> **To swap to real Sharique face later:** replace URL. All animations and scenes continue working.

### Step 4: Load Avatar in Three.js
```javascript
// In main.js — load directly from RPM CDN, no local file needed
const loader = new THREE.GLTFLoader();
loader.load(
  'https://models.readyplayer.me/638df693d72bffc6fa17943c.glb',
  function(gltf) {
    const avatar = gltf.scene;
    scene.add(avatar);
    // Play idle animation
    const mixer = new THREE.AnimationMixer(avatar);
    const idleClip = THREE.AnimationClip.findByName(gltf.animations, 'idle');
    if (idleClip) mixer.clipAction(idleClip).play();
  }
);
```

### Step 5: Avatar Animations Needed
Download from Mixamo.com (free Adobe account). RPM avatars are Mixamo-compatible — no rigging step needed:
```
✦ Idle (breathing)         → hero section
✦ Walking forward          → scene transitions
✦ Sitting / typing         → coding scene
✦ Standing / presenting    → marketing scene
✦ Writing on whiteboard    → finance scene
✦ Waving                   → contact scene
```

**How to get animations from Mixamo:**
1. Go to: https://www.mixamo.com
2. Upload your Ready Player Me `.glb` avatar
3. Search and apply animations
4. Download as FBX or GLB with animation
5. Blend animations using Three.js AnimationMixer

---

## ✅ PHASE 3 — SCROLL ENGINE (Days 5–7)

### Step 6: Setup GSAP ScrollTrigger

```javascript
gsap.registerPlugin(ScrollTrigger);

// Pin each scene section while scrolling through it
gsap.to(".scene-1", {
  scrollTrigger: {
    trigger: ".scene-1",
    start: "top top",
    end: "+=1000",
    pin: true,
    scrub: 1,
    onEnter: () => switchScene(1),
    onLeave: () => switchScene(2),
  }
});
```

### Step 7: Avatar Walk Triggered by Scroll

```javascript
// Move avatar forward as user scrolls
ScrollTrigger.create({
  trigger: "body",
  start: "top top",
  end: "bottom bottom",
  scrub: 1,
  onUpdate: (self) => {
    const progress = self.progress; // 0 to 1
    avatar.position.z = progress * -50; // walk forward
    
    // Switch animations based on scroll position
    if (progress < 0.12) playAnimation('idle');
    else if (progress < 0.25) playAnimation('walk');
    else if (progress < 0.37) playAnimation('typing');
    // ... etc
  }
});
```

### Step 8: Scene Environment Switching

```javascript
const scenes = {
  hero:       { bg: '#0A0E1A', light: '#C9A84C', env: 'void' },
  education:  { bg: '#1A1208', light: '#F4A261', env: 'library' },
  coding:     { bg: '#050C1A', light: '#3B82F6', env: 'devroom' },
  finance:    { bg: '#0A1A15', light: '#10B981', env: 'office' },
  marketing:  { bg: '#1A0A1A', light: '#A855F7', env: 'stage' },
  ai:         { bg: '#050A1A', light: '#06B6D4', env: 'lab' },
  creative:   { bg: '#1A1005', light: '#F59E0B', env: 'studio' },
  experience: { bg: '#0A0A1A', light: '#6366F1', env: 'conference' },
  contact:    { bg: '#0A0A0A', light: '#C9A84C', env: 'doorway' },
};

function switchScene(sceneName) {
  const s = scenes[sceneName];
  gsap.to('body', { backgroundColor: s.bg, duration: 1.5 });
  gsap.to('.scene-light', { color: s.light, duration: 1 });
}
```

---

## ✅ PHASE 4 — CONTENT SECTIONS (Days 8–12)

### Step 9: Build Each Section in HTML

Each section follows this structure:
```html
<section class="scene" id="scene-education">
  <div class="scene-label">CHAPTER ONE</div>
  <h2 class="scene-title">The Foundation</h2>
  <p class="scene-subtitle">Where curiosity was institutionalized.</p>
  
  <div class="content-area">
    <!-- Timeline / Cards / Grid goes here -->
  </div>
</section>
```

### Step 10: Animate Content Elements

```javascript
// Cards slide in when section is reached
gsap.from(".education-card", {
  scrollTrigger: {
    trigger: "#scene-education",
    start: "top center",
  },
  x: 100,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});

// Numbers count up
gsap.from(".count-number", {
  scrollTrigger: { trigger: ".count-number", start: "top 80%" },
  textContent: 0,
  duration: 2,
  snap: { textContent: 1 },
  ease: "power1.out"
});
```

---

## ✅ PHASE 5 — POLISH & DEPLOY (Days 13–15)

### Step 11: Add Cinematic Effects

```css
/* Grain overlay */
body::after {
  content: '';
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background-image: url('assets/grain.png');
  opacity: 0.04;
  pointer-events: none;
  z-index: 9999;
}

/* Vignette */
.vignette {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.7) 100%);
  pointer-events: none;
  z-index: 9998;
}
```

### Step 12: Performance Optimization
- Use `will-change: transform` on animated elements
- Lazy load images with `loading="lazy"`
- Compress `.glb` file using gltf.report or Meshopt
- Use WebP format for all images

### Step 13: Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (from project folder)
vercel

# Follow prompts — your site goes live at yourname.vercel.app
```

---

## 🔧 TROUBLESHOOTING

| Problem | Solution |
|---|---|
| Avatar not loading | Check `.glb` path, enable CORS, use local server |
| Scroll animations janky | Add `scrub: true` to ScrollTrigger, reduce complexity |
| Mobile performance poor | Reduce polygon count of avatar, disable grain on mobile |
| Animations not triggering | Ensure GSAP ScrollTrigger is registered at top of JS |

---

## 📱 MOBILE RESPONSIVENESS STRATEGY

- On mobile: Replace 3D avatar with a high-quality 2D animated illustration or lottie
- Reduce scroll distance per section
- Stack cards vertically instead of side-by-side
- Disable grain overlay on mobile
- Use `@media (max-width: 768px)` breakpoints throughout

---

## 🌐 RECOMMENDED RESOURCES

| Resource | URL | Use |
|---|---|---|
| Ready Player Me | readyplayer.me | Create 3D avatar |
| Mixamo | mixamo.com | Free avatar animations |
| GSAP Docs | gsap.com/docs | Animation reference |
| Three.js Docs | threejs.org/docs | 3D rendering |
| Spline | spline.design | Easier 3D alternative |
| Google Fonts | fonts.google.com | Typography |
| Vercel | vercel.com | Free hosting |
| gltf.report | gltf.report | Optimize 3D files |
| Lottie Files | lottiefiles.com | Mobile fallback animations |
