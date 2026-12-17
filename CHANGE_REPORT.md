# Portfolio Update — Change Report

**Date:** 17 December 2026  
**Target Positioning:** Data and AI | MBA (Finance & IT), IIM Sirmaur — tailored for Data Analytics, Data Science, AI/ML, FP&A, and Founder's Office roles.  
**Status:** Built and verified locally on `http://localhost:8080`. **Not pushed to GitHub or deployed** (awaiting Sharique's approval).

---

## 1. Section-by-Section Summary

### Navigation, Layout & Theme (`style.css`, `main.js`)
- **Kept:** Dark ("Lumia Spatial") and Light ("Clay & Pastel") theme toggle (`localStorage` persistence), clean Inter typography, rounded bento cards, and skill tags.
- **Removed:** 3D avatar (`avatar.glb`), `merge-animations.js`, Three.js, GSAP scroll-pinning, custom cursor, and crossfading scene avatars (`avatar-s1.png`–`avatar-s8.png`).
- **Added:** Sticky top navigation bar with mobile menu toggle (`aria-expanded`), skip-to-content link, `prefers-reduced-motion` support, high-contrast accessible text tokens, and a consistent footer (`© 2026 Sharique Shafi. Designed and built with AI coding agents (Antigravity). Hosted on Netlify.`) on every page.

### Home (`index.html`)
- **Updated:** Replaced `"MBA24155 | Data Analyst, Technical Manager & Digital Creator"` and `"Where data meets design"` with `"Data and AI | MBA (Finance & IT), IIM Sirmaur"` and an honest two-sentence value proposition noting project-based AI/ML experience.
- **Updated:** Replaced the placeholder visual with Sharique's formal portrait (`assets/headshot.webp`).
- **Removed:** Roll number (`MBA24155`) and public phone number (`+91 7004171130`).
- **Added:** Key numbers strip (`AUC 0.9894`, `684` reviews analysed, `₹17,336 Cr` hypothetical PPP model, `500+` beneficiaries tracked, `85+` blood donations organised), verified skill tags, "What I'm Looking For" block, embedded master Resume PDF preview + download (`assets/Sharique_Shafi_Resume.pdf`), and bento links to all 8 sub-pages.

### About (`about.html` — New)
- **Added:** Honest bio stating AI/ML experience is project-based, languages (English & Hindi — fluent speaking/reading/writing), immediate availability, relocation openness across India, and "Beyond Work" interests.

### Education (`education.html`)
- **Updated:** 4-row academic table showing MBA (Finance and IT) at IIM Sirmaur (2024–2026) at **58.6%** (corrected from 62.5% on the old live site/resume), B.Com (Hons.) Accounts 72.1%, Class XII 84.8%, Class X 81.0%.
- **Removed:** 10/10 Financial Management grade from the education table (moved to `achievements.html` and dated 2021 B.Com).

### Experience & Leadership (`experience.html`)
- **Updated PAPN (20 Apr – 19 Jun 2025):** Excel dashboard ensuring 100% programme coverage for 500+ beneficiaries; 50+ activity datasets & 60-page report identifying 7 gaps (15–20% projected dropout reduction, confirmed by Sharique); AI-assisted MIS improving data reliability & covenant tracking by 20%; 50-village impact assessment projecting 35% outreach boost.
- **Updated Urooj (4 Jul 2022 – 2 Feb 2024):** Title set to **Finance and Operations Associate** (per Sharique's instruction); revenue tracking ₹7.2L to ₹16.2L; ₹6.5L–₹11.5L operating budget; books of accounts & fund accounting; 3-year cash flow & P&L projections (₹70K to ₹9.7L net profit); 400+ ward member meetings across 20+ villages and 25% engagement boost (confirmed); **19 underprivileged girls** trained (corrected from 30+ / 28).
- **Updated Positions of Responsibility:** CSR Cell (Sankalp) Coordinator (10+ initiatives, 85+ blood donations, etc.), TEDxIIMSirmaur (Mosaic) Coordinator (100+ students, 8 speakers, live tech ops), Technical Head at Commercium P.G.D.A.V. (11-member team, 4 events, 60+ posts, 2 teasers, 500+ reach).
- **Removed:** Unverified certificates and achievements from this page (moved verified items to `skills.html` and `achievements.html`).

### Projects (`projects.html`)
- **Reordered into 3 groups** with honest status labels:
  1. *AI & Machine Learning:* **ArthScore** (10,000+ records, AUC 0.9894, KS 0.8830, SMOTENC, simulated PD prototype; removed unverified "92%+ accuracy" and "full-stack SaaS complete" claims), **Jawan (2023) IMDb Sentiment Analysis** (684 reviews, VADER/TextBlob, OLS R² 0.50 + downloadable PDF report `assets/Jawan_Audience_Perception_Analysis.pdf`), **ML Portfolio** (15 projects on GitHub `ML_Projects`), **CNC Shop Floor Digitization** (group project guided by Dr. Shashi Kant Srivastava, deployed on a real CNC shop floor; removed unverified "71.4% profit margin" / "4.8x cost reduction").
  2. *Finance & Modelling:* **Artefact Projects Ltd. Intrinsic Valuation** (FCFF/DCF ₹57.57 vs ₹100), **7 Indian Power Sector Companies Analysis**, **Vijayawada–Chennai Dedicated Freight Corridor PPP** (hypothetical ₹17,336 Cr DBFOT model), **Nova Bharat (NBEIL) & Bhadla Solar Project Finance Case**.
  3. *Built with AI Coding Agents:* **Shams Tailors ERP / CRM** (`In Progress · Personal project, built with agentic AI workflows`), **TorrentStream** (kept per Sharique's confirmation as a personal-use, login-gated app built with agentic AI workflows).
- **Excluded:** GPT Architect: MBA Learning Studio and GPT Excel: MBA Edition (excluded per Sharique's answer #5).
- **Removed:** Unverified LendingClub 290K / 50+ models card and Reliance Jio pricing card from the old folder.

### Skills & Certifications (`skills.html` — New)
- **Added:** Verified skill groupings (Data & ML, Finance, BI & Tools, AI-Assisted Building, Creative) using exact Section 3 proficiency levels. **No skill bars or "Expert" labels.**
- **Updated Certifications (8 verified only):** IBM Python (Coursera verify link), Google R (Coursera verify link), PwC Power BI Job Simulation (labelled job simulation), NISM Series V-A (labelled `"Passed 2023 · Validity Lapsed"`), SAP Project Essentials (Udemy course-level), Financial Management (Udemy/EDUCBA), Cash Flow (HP LIFE), Snowflake Data For Breakfast (labelled `"Attendance Only"`).
- **Removed:** Unbacked certificates (Google Data Analytics Professional, Cisco IoT, Google Digital Marketing, NPTEL Business Strategy, SAP FICO) and React/Node.js/Docker/HuggingFace as personal skills.

### Achievements (`achievements.html` — New)
- **Added:** 1st Runner-up among 400+ teams (8th National Social Enterprise Idea Challenge, Azim Premji University, 2024 — team count kept per Sharique's confirmation of Unstop registration/winning certificate) and 2021 B.Com Academic Excellence (10/10 in Financial Management; outstanding grades in Financial Accounting & Computer Application in Business).

### Creative & Media (`media.html`)
- **Updated:** 4-tab layout (**Graphic Design**, **Videos & Reels**, **Photography**, **AI Video**).
- **Optimized:** All 27 design images converted to WebP (1.5 MB total); all 13 videos compressed via `ffmpeg` to 720p/480p H.264 with WebP poster frames and `preload="none"`.
- **Removed:** Unverified Content Writing and SEO Optimization blocks (`earticleblog.com`, "Top 5 Google ranks").

### Contact (`contact.html` — New) & `404.html`
- **Added:** Netlify-ready contact form with hidden `bot-field` honeypot and `mailto:` fallback for local testing, direct email (`shariqueshafi5@gmail.com`), LinkedIn, GitHub, Instagram, Pinterest, and "Open to" list. Phone number excluded.

### SEO, Media & Repo Hygiene
- **Added:** `robots.txt`, `sitemap.xml`, canonical URLs, Open Graph tags (`assets/og-image.jpg` generated from formal headshot), `assets/favicon.png`, JSON-LD `Person` schema on `index.html`, `.gitignore`, and `docs/GITHUB_PROFILE_README_DRAFT.md`.
- **Cleaned:** Moved legacy planning `.md` files (`00_*.md`–`13_*.md`, `tasks.md`) into `docs/`. Excluded `Sharique Shafi (Portfolio)/` and `Sharique's Photo/` via `.gitignore`.

---

## 2. Still to Confirm (Visual Review on Localhost)

1. **Formal Headshot & Media Assets (Questions 7 & 8):** Sharique will review `http://localhost:8080` to confirm:
   - Whether `assets/headshot.webp` (`WhatsApp Image 2026-03-14 at 05.22.47.jpeg`) is the preferred hero portrait.
   - Whether the Mensome, AccioJob, and Sillionite creatives in `media.html` should remain public.
   - Whether to add local photography files into `assets/media/photography/` (currently linking to Pinterest & Google Drive).
2. **GitHub Profile README & Push/Deploy:** Ready to push `ShariqueShafi/Portfolio` (`main`) and update `ShariqueShafi/ShariqueShafi` README once Sharique says **"approved"**.
