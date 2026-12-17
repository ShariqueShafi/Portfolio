# 🧍 HOW TO GET YOUR 3D AVATAR
## Using a Free Dummy Avatar — All Assets from the Internet

---

## 🎯 CURRENT APPROACH
Use a pre-made realistic dummy male avatar where **all assets are freely downloadable from the internet** — no 3D modeling, no selfie scan, no paid tools.

When you're ready to replace it with your real face later, just swap the single GLB URL — everything else (animations, scroll logic, scenes) stays the same.

---

## STEP 1 — GET THE DUMMY AVATAR (Ready Player Me)

### What is Ready Player Me?
A free platform that hosts realistic 3D avatars as GLB files on a public CDN. Load them directly in a browser — no file download needed.

### Option A: Use a Pre-Made URL Directly (Fastest)
These are real, publicly hosted GLB files — paste into code immediately:

```
CASUAL MALE:
https://models.readyplayer.me/638df693d72bffc6fa17943c.glb

FORMAL MALE:
https://models.readyplayer.me/64f2d4e5150f06db17c0dbca.glb
```

### Option B: Create Your Own Free Dummy (5 minutes, no login)
1. Go to: **https://demo.readyplayer.me**
2. Click **"Continue without photo"**
3. Pick male base → adjust skin (medium-warm brown), hair (short, black), outfit
4. Click Done → copy the URL shown: `https://models.readyplayer.me/[ID].glb`
5. Use that URL in all code references

### What These Avatars Include
```
✅ Full body — rigged and skinned
✅ Mixamo-compatible skeleton (works with all Mixamo animations)
✅ Realistic skin, hair, clothing textures
✅ CDN-hosted — loads live in browser, no local file needed
✅ Free for non-commercial use (CC BY-NC-SA 4.0)
✅ Works with Three.js, model-viewer, Spline, Babylon.js
```

---

## STEP 2 — GET FREE ANIMATIONS (Mixamo)

### What is Mixamo?
Free Adobe tool with 1000+ motion-captured human animations. Ready Player Me avatars are fully Mixamo-compatible out of the box.

### How to Get Animations
1. Go to: **https://www.mixamo.com** (free Adobe account)
2. Click **Find Animations** — use the built-in male character, no upload needed
3. Search and download each animation below

### Animations Needed for the Portfolio

| Animation | Mixamo Search Term | Scene Used In |
|---|---|---|
| Idle / Breathing | `Breathing Idle` | Hero |
| Walking forward | `Walking` | All transitions |
| Sitting idle | `Sitting Idle` | Education |
| Typing | `Typing` | Coding |
| Writing on board | `Writing` | Finance |
| Presenting speech | `Presenting Speech` | Marketing |
| Pointing forward | `Pointing Forward` | AI / Finance |
| Standing idle | `Standing Idle` | Experience |
| Waving | `Waving Gesture` | Contact |
| Thumbs up | `Thumbs Up` | Achievements |

### Download Settings for Each
```
Format:    FBX Binary (.fbx)
Skin:      With Skin    ← required to keep avatar mesh
FPS:       30
Keyframe:  None
```

---

## STEP 3 — COMBINE AVATAR + ANIMATIONS (Blender — Free)

### Download Blender
```
https://www.blender.org/download/
```
Free, open-source. Used only to merge all animations into one GLB file.

### Step-by-Step

```
1. Open Blender → delete default cube (X → Delete)

2. Import avatar:
   File > Import > glTF 2.0
   → Enter RPM avatar URL or select downloaded .glb

3. For each Mixamo animation (repeat 10 times):
   File > Import > FBX
   → Select the .fbx animation file

4. Open NLA Editor (bottom panel dropdown → "Nonlinear Animation"):
   → Select the armature
   → Push each animation as NLA strip
   → Label clearly: "idle", "walk", "type", "wave" etc.

5. Export final file:
   File > Export > glTF 2.0
   Format: GLB (Binary)
   ✅ Check: Include Animations
   Save as: avatar-dummy.glb
```

### Reference Tutorial
```
Full guide: https://robesantoro.medium.com/three-js-blender-mixamo-52304823046
Search YouTube: "Mixamo Ready Player Me Blender export GLB"
Time needed: ~2 hours first time
```

---

## STEP 4 — EMBED IN THE PORTFOLIO

### Option A — model-viewer (Easiest — One Tag)
Google's free web component. Shows 3D avatar with animations, user can rotate.

```html
<!-- In <head> -->
<script type="module"
  src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js">
</script>

<!-- In <body> -->
<model-viewer
  src="https://models.readyplayer.me/638df693d72bffc6fa17943c.glb"
  animation-name="idle"
  autoplay
  shadow-intensity="1"
  camera-controls
  style="width: 350px; height: 600px; background: transparent;">
</model-viewer>
```

### Option B — Three.js (For Scroll-Driven Walk Animation)
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

<script>
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.GLTFLoader();
loader.load(
  'avatar-dummy.glb',  // or direct RPM CDN URL
  function(gltf) {
    const avatar = gltf.scene;
    scene.add(avatar);
    camera.position.set(0, 1.6, 3);

    const mixer = new THREE.AnimationMixer(avatar);
    // Play walk animation on scroll via GSAP ScrollTrigger
    const walkClip = THREE.AnimationClip.findByName(gltf.animations, 'walk');
    const walkAction = mixer.clipAction(walkClip);

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      mixer.update(clock.getDelta());
      renderer.render(scene, camera);
    }
    animate();
  }
);
</script>
```

### Option C — Spline (Visual, Zero Code)
```
1. Go to: https://spline.design → New Project
2. Import > avatar-dummy.glb
3. Set lighting, camera, background visually
4. Add scroll or hover events in Spline's event panel
5. Share > Copy Embed Code → paste one <script> tag into HTML
```

---

## STEP 5 — OUTFIT PLAN PER SCENE

Create **8 RPM avatar URLs** with different outfits — one per scene. All free on demo.readyplayer.me.

| Scene | Outfit | RPM Category |
|---|---|---|
| Hero | Dark jeans + plain tee | Casual |
| Education | Navy suit + white shirt + tie | Formal |
| Coding | Black hoodie + joggers | Casual |
| Finance | Dark blazer + formal shirt | Business Casual |
| Marketing | Light blazer + open collar shirt | Smart Casual |
| AI Lab | Dark techwear jacket | Streetwear |
| Creative | Casual overshirt + t-shirt | Casual |
| Experience | Full formal suit | Formal |
| Contact | Plain t-shirt | Casual |

---

## 🔄 UPGRADING TO YOUR REAL FACE LATER

When ready to use your own face:
1. Go to **https://readyplayer.me** → create avatar with your selfie
2. Customize skin tone, hair, features to match you
3. Copy your new GLB URL
4. Find-and-replace all dummy URLs in the code with your URL
5. All animations and scenes continue to work — nothing else changes

---

## 🔧 COMPLETE TOOLS LIST — ALL FREE

| Tool | URL | Purpose |
|---|---|---|
| Ready Player Me | demo.readyplayer.me | Dummy avatar GLB — CDN hosted |
| Mixamo | mixamo.com | 1000+ free human animations |
| Blender | blender.org | Merge avatar + animations into one GLB |
| model-viewer | modelviewer.dev | One-tag 3D embed, no framework needed |
| Three.js | threejs.org | Scroll-driven 3D avatar control |
| Spline | spline.design | Visual 3D scene builder |
| GSAP + ScrollTrigger | gsap.com | Scroll animation engine |
| GLB Viewer (test) | gltf-viewer.donmccurdy.com | Test your GLB before building |

---

## ⏱️ TIME ESTIMATE

| Task | Time |
|---|---|
| Get dummy avatar URL (RPM) | 5 minutes |
| Download 10 animations (Mixamo) | 30 minutes |
| Merge in Blender | 1–2 hours |
| Test in GLB viewer | 10 minutes |
| Embed with model-viewer | 15 minutes |
| Hook up GSAP scroll animation | 3–5 hours |
| **Total** | **~1 day** |

---

## ✅ PRE-BUILD CHECKLIST

```
☐ Dummy avatar GLB URL ready (from RPM)
☐ 10 animation FBX files downloaded from Mixamo
☐ Blender installed
☐ avatar-dummy.glb exported (avatar + all animations merged)
☐ Tested in gltf-viewer.donmccurdy.com — loads correctly
☐ model-viewer embed test working in browser
☐ 8 outfit avatar URLs created (one per scene)
☐ GSAP + ScrollTrigger CDN links added to HTML
```
