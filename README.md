# ZEDportfolio — Josef Zedril Duran

Interactive 3D arcade cabinet startup experience and 8-bit hardware OS developer portfolio for **Josef Zedril Duran** (Computer Science Developer — Pampanga, Philippines).

Built with zero build steps for static hosting and GitHub Pages, combining **Three.js**, custom **GLSL 8-bit CRT & Bayer dithering shaders**, and procedural **Web Audio API** sound synthesis.

---

## Features

### 1. Pitch-Black 3D Illuminated Arcade Cabinet Opening
- **Real-Time 3D Cabinet (`js/cabinet3d.js`)**: Procedural upright arcade cabinet rendered in a pitch-black (`#000000`) WebGL scene with a subtly reflective dark floor, recessed CRT bezel, angled control deck (joystick + 6 pushbuttons + 1P start), brushed-steel coin door (`25¢` lens), and animated 3D metallic gold coin.
- **Dynamic CRT Screen Illumination**: In standby, only the warm amber `25¢` coin slot and dim CRT standby glass glow in the dark room. Inserting a coin fires the CRT warm-up beam, boots the 8-bit BIOS (`JZD-OS 8-BIT BIOS v2.7`), illuminates the bezel, joystick, buttons, and floor with flickering phosphor light, and smoothly dolly-zooms into the screen.
- **Custom GLSL 8-Bit CRT Shader**: Barrel UV curvature, 4×4 Bayer ordered dithering, horizontal scanlines, RGB subpixel triad mask, chromatic aberration burst, and phosphor bloom.
- **Controls & Accessibility**: Click **INSERT COIN**, click the 3D cabinet directly, or press `Enter` / `Space` / `C` to start (`Esc` or **SKIP** to bypass). Includes a persistent **SFX ON/OFF** toggle, navbar **Cabinet** replay button, deep-link hash bypass (`#projects`, `#skills`, etc.), and `prefers-reduced-motion` support.

### 2. Ambient 8-Bit WebGL Background Shader
- **Bayer Dithered Backdrop (`js/shaders8bit.js`)**: Lightweight WebGL1 fragment shader rendering a low-contrast 4×4 Bayer ordered-dithered obsidian phosphor field with subtle mouse and scroll reactivity.
- **CRT FX Toggle**: Cycle between `CRT: HIGH`, `CRT: LOW`, and `CRT: OFF` directly from the top navbar.

### 3. 8-Bit Hardware OS Portfolio & Stage Select Level Showcase
- **Player Dossier (`#about`)**: Overview, location (`Pampanga, Philippines`), GitHub (`github.com/Thenotzed`), and education summary (**BS Computer Science — Pampanga State University, Expected 2027**).
- **Stage Select → Level Loader → Project Showcase (`js/stages.js`)**:
  - Compact stage cartridges displaying **Stage**, **Title**, and **Subtitle** for **Municipal Chatbot** *(Machine Learning & NLP Project)*, **Hitchhikers** *(Carpooling & Mapping Platform)*, and **Smilesys** *(Dental Patient Management System)*.
  - Clicking a stage triggers an 8-bit `NOW LOADING...` progress screen and opens a full-screen showcase with a CRT-framed UI gallery (custom SVG UI mockups ready to swap for real screenshots), CV engineering highlights, tech stack badges, prev/next stage switching, and conditional GitHub repository links.
- **Technical Skills (`#skills`)**: Segmented 8-bit LED stat bars across Languages (`Python`, `JavaScript`, `C++`, `PHP`, `SQL`, `HTML5`, `CSS3`), Frameworks & AI (`ReactJS`, `Flask`, `BERT`, `Tailwind CSS`), Tools & Platforms (`Docker`, `Git/GitHub`, `Firebase Firestore`, `Oracle DB`, `REST APIs`, `Linux`), and Core Competencies.
- **Awards & Education (`#trophies`)**:
  - **3rd Place — Zero to Hero Hackathon** *(Sponsored by Crinkle Robotics & DEVCON Manila)*
  - **RAITE Collegiate Coding Competition** *(C / Python algorithmic problem solving & dynamic programming)*
  - **CULAYIT Caravan** *(Future-Proofing the ICT Workforce — Pampanga State University)*

---

## Project Structure

```text
ZEDportfolio/
├── index.html               # 3D opening gate, 8-bit CV portfolio, level loader & modal markup
├── README.md
├── css/
│   ├── arcade.css           # Pitch-black 3D opening container, HUD pills & INSERT COIN prompt
│   └── retro-portfolio.css  # 8-bit hardware OS styles, stage tabs, loader & showcase modal
└── js/
    ├── arcade.js            # Procedural Web Audio 8-bit SFX engine & main orchestrator
    ├── cabinet3d.js         # Three.js 3D cabinet, dynamic CRT light rig, GLSL CRT shader & dolly-zoom
    ├── shaders8bit.js       # Ambient WebGL1 4x4 Bayer dithering backdrop & CRT FX mode controller
    └── stages.js            # Project stage data, custom SVG UI mockups & level showcase controller
```

---

## Local Preview & Customization

### Run Locally
Because the project uses ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` via `file://`:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`.

### Adding Real UI Screenshots & Public GitHub Links
Edit the `STAGES` array in `js/stages.js`:
- **UI Screenshots**: Place your images under e.g. `assets/stages/` and set `src: 'assets/stages/your-screenshot.png'` on any screenshot entry (if `src` is `null` or fails to load, the custom SVG UI mockup renders automatically).
- **GitHub Links**: Set `githubUrl: 'https://github.com/Thenotzed/your-repo'` on any stage to display a **`VIEW ON GITHUB`** button in its briefing panel (`null` shows `PRIVATE REPO // SOURCE RESTRICTED`).
