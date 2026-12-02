import * as THREE from 'three';

const CRT_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CRT_FRAGMENT_SHADER = `
uniform sampler2D uTexture;
uniform float uTime;
uniform float uPower;
uniform float uGlitch;
uniform vec2 uResolution;
varying vec2 vUv;

float bayer4x4(vec2 pos) {
    int x = int(mod(pos.x, 4.0));
    int y = int(mod(pos.y, 4.0));
    int idx = x + y * 4;
    if (idx == 0)  return 0.0 / 16.0;
    if (idx == 1)  return 8.0 / 16.0;
    if (idx == 2)  return 2.0 / 16.0;
    if (idx == 3)  return 10.0 / 16.0;
    if (idx == 4)  return 12.0 / 16.0;
    if (idx == 5)  return 4.0 / 16.0;
    if (idx == 6)  return 14.0 / 16.0;
    if (idx == 7)  return 6.0 / 16.0;
    if (idx == 8)  return 3.0 / 16.0;
    if (idx == 9)  return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
}

vec2 barrelDistort(vec2 uv, float amount) {
    vec2 cc = uv - 0.5;
    float dist = dot(cc, cc);
    return uv + cc * dist * amount;
}

void main() {
    vec2 uv = barrelDistort(vUv, 0.14);

    // Smooth rounded CRT bezel mask (curved tube corners)
    vec2 centered = abs(uv - 0.5) * 2.0;
    vec2 cornerVec = max(centered - vec2(0.88), vec2(0.0));
    float cornerDist = length(cornerVec);
    float tubeMask = 1.0 - smoothstep(0.095, 0.125, cornerDist);

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || tubeMask <= 0.001) {
        gl_FragColor = vec4(0.008, 0.011, 0.016, 1.0);
        return;
    }

    // Subtle radial chromatic aberration + degauss glitch offset
    vec2 fromCenter = uv - 0.5;
    float ca = (0.0018 + length(fromCenter) * 0.0032) + uGlitch * 0.014 * sin(uTime * 42.0 + uv.y * 28.0);
    float r = texture2D(uTexture, vec2(uv.x + ca, uv.y)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, vec2(uv.x - ca, uv.y)).b;
    vec3 col = vec3(r, g, b);

    // 4x4 Bayer ordered dithering + 8-bit color quantization
    vec2 pixelPos = floor(uv * vec2(256.0, 192.0));
    float threshold = bayer4x4(pixelPos) - 0.5;
    float levels = 8.0;
    col = floor(clamp(col + threshold / levels * 0.78, 0.0, 1.0) * levels + 0.5) / levels;

    // Crisp horizontal CRT scanlines
    float scanline = 0.80 + 0.20 * sin(uv.y * uResolution.y * 3.14159 * 1.15);
    col *= scanline;

    // Rolling vertical sync/refresh bar
    float rollY = fract(1.0 - uTime * 0.18);
    float rollBand = smoothstep(0.11, 0.0, abs(uv.y - rollY)) * 0.08 * max(0.2, uPower);
    col += vec3(0.95, 0.82, 0.55) * rollBand;

    // Subtle Sony Trinitron RGB phosphor aperture grille triad
    float triad = mod(floor(uv.x * uResolution.x), 3.0);
    vec3 mask = vec3(0.86);
    if (triad < 0.5) mask.r = 1.16;
    else if (triad < 1.5) mask.g = 1.16;
    else mask.b = 1.16;
    col *= mix(vec3(1.0), mask, 0.46);

    // Two-ring warm phosphor halation bloom around bright pixels
    vec3 bloomInner = (
        texture2D(uTexture, uv + vec2(0.004, 0.0)).rgb +
        texture2D(uTexture, uv - vec2(0.004, 0.0)).rgb +
        texture2D(uTexture, uv + vec2(0.0, 0.005)).rgb +
        texture2D(uTexture, uv - vec2(0.0, 0.005)).rgb
    ) * 0.25;
    vec3 bloomOuter = (
        texture2D(uTexture, uv + vec2(0.010, 0.008)).rgb +
        texture2D(uTexture, uv - vec2(0.010, 0.008)).rgb +
        texture2D(uTexture, uv + vec2(-0.010, 0.008)).rgb +
        texture2D(uTexture, uv + vec2(0.010, -0.008)).rgb
    ) * 0.25;
    col += (bloomInner * 0.26 + bloomOuter * 0.14) * max(0.25, uPower);

    // Whisper-subtle cathode refresh micro-flicker
    float flicker = 0.988 + 0.012 * sin(uTime * 54.0);
    col *= mix(1.0, flicker, uPower);

    // Curved screen edge vignette & subtle glass corner sheen
    vec2 edge = uv * (1.0 - uv);
    float vig = clamp(pow(edge.x * edge.y * 18.0, 0.30), 0.0, 1.0);
    col *= mix(0.28, 1.0, vig);

    // Faint curved glass specular reflection
    float glassSpec = smoothstep(0.52, 0.0, length(vUv - vec2(0.24, 0.78))) * 0.042;
    col += vec3(0.22, 0.30, 0.38) * glassSpec;

    col *= tubeMask;
    gl_FragColor = vec4(col, 1.0);
}
`;

const BIOS_ENTRIES = [
    { text: 'CPU: PYTHON / C++ / JS / PHP', status: 'OK', pct: 24 },
    { text: 'GPU: 8-BIT BAYER 4x4 SHADER', status: 'OK', pct: 50 },
    { text: 'DB : BERT-NLP / ORACLE / DOCKER', status: 'OK', pct: 76 },
    { text: 'ROM: J.Z. DURAN PORTFOLIO v2.7', status: 'GO!', pct: 100, accent: true }
];

export class ArcadeCabinet3D {
    constructor(canvas, callbacks = {}) {
        this.canvas = canvas;
        this.callbacks = callbacks;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.state = 'IDLE'; // IDLE | COIN_DROP | CRT_POWER_ON | BIOS_BOOT | ZOOM_IN | ENTERED
        this.stateTime = 0;
        this.elapsed = 0;
        this.lastFrame = 0;
        this.rafId = null;
        this.paused = false;
        this.biosTickIndex = -1;
        this.previewShown = false;

        this.pointer = new THREE.Vector2(0, 0);
        this.smoothPointer = new THREE.Vector2(0, 0);
        this.raycaster = new THREE.Raycaster();
        this.clickNdc = new THREE.Vector2();

        this.camPos = new THREE.Vector3(0.34, 1.42, 3.55);
        this.camLook = new THREE.Vector3(0, 1.28, 0);
        this.targetCamPos = new THREE.Vector3();
        this.targetCamLook = new THREE.Vector3();

        this._initRendererAndScene();
        this._initCabinet();
        this._initLights();
        this._initCrtCanvas();
        this._initEvents();
        this._updateViewportCamera(true);
        this._startLoop();
    }

    _initRendererAndScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        this.scene.fog = new THREE.FogExp2(0x000000, 0.105);

        const w = this.canvas.clientWidth || window.innerWidth;
        const h = this.canvas.clientHeight || window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.05, 30);
        this.camera.position.copy(this.camPos);
        this.camera.lookAt(this.camLook);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.setSize(w, h, false);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;

        // Reflective pitch-dark floor catching CRT + coin-slot spill
        const floorGeo = new THREE.PlaneGeometry(18, 18);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0x050507,
            roughness: 0.34,
            metalness: 0.32
        });
        this.floorMesh = new THREE.Mesh(floorGeo, floorMat);
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.y = 0;
        this.scene.add(this.floorMesh);
    }

    _initCabinet() {
        this.cabinetGroup = new THREE.Group();
        this.scene.add(this.cabinetGroup);

        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0x15171f,
            roughness: 0.6,
            metalness: 0.22
        });
        const trimMat = new THREE.MeshStandardMaterial({
            color: 0x2a3244,
            roughness: 0.35,
            metalness: 0.5
        });
        const darkRecessMat = new THREE.MeshStandardMaterial({
            color: 0x090b10,
            roughness: 0.72,
            metalness: 0.2
        });
        const brushedMetalMat = new THREE.MeshStandardMaterial({
            color: 0x232834,
            roughness: 0.42,
            metalness: 0.65
        });

        // Side panel silhouette extruded along X
        const sideShape = new THREE.Shape();
        sideShape.moveTo(-0.46, 0.0);
        sideShape.lineTo(0.32, 0.0);
        sideShape.lineTo(0.32, 0.96);
        sideShape.lineTo(0.50, 1.06);   // Control deck underside
        sideShape.lineTo(0.50, 1.19);   // Control deck front lip
        sideShape.lineTo(0.24, 1.24);   // Deck back into monitor bay
        sideShape.lineTo(0.14, 1.92);   // Slanted CRT recess top
        sideShape.lineTo(0.42, 2.02);   // Unbranded overhead hood lip
        sideShape.lineTo(0.38, 2.26);   // Hood top front
        sideShape.lineTo(-0.46, 2.26);  // Top rear
        sideShape.closePath();

        const sideExtrude = new THREE.ExtrudeGeometry(sideShape, {
            depth: 0.055,
            bevelEnabled: true,
            bevelThickness: 0.012,
            bevelSize: 0.012,
            bevelSegments: 2
        });
        // Rotate so shape X -> +Z (cabinet depth) and extrude depth -> X (panel thickness)
        sideExtrude.rotateY(-Math.PI / 2);

        const leftPanel = new THREE.Mesh(sideExtrude, bodyMat);
        leftPanel.position.x = -0.53;
        this.cabinetGroup.add(leftPanel);

        const rightPanel = new THREE.Mesh(sideExtrude, bodyMat);
        rightPanel.position.x = 0.585;
        this.cabinetGroup.add(rightPanel);

        // Subtle T-molding trim strips along the outer side cheeks
        const trimShape = new THREE.Shape();
        trimShape.moveTo(0.31, 0.01);
        trimShape.lineTo(0.335, 0.01);
        trimShape.lineTo(0.335, 0.96);
        trimShape.lineTo(0.515, 1.06);
        trimShape.lineTo(0.515, 1.195);
        trimShape.lineTo(0.255, 1.245);
        trimShape.lineTo(0.155, 1.92);
        trimShape.lineTo(0.435, 2.02);
        trimShape.lineTo(0.395, 2.27);
        trimShape.lineTo(0.37, 2.27);
        trimShape.lineTo(0.405, 2.03);
        trimShape.lineTo(0.125, 1.925);
        trimShape.lineTo(0.225, 1.23);
        trimShape.lineTo(0.485, 1.18);
        trimShape.lineTo(0.485, 1.07);
        trimShape.lineTo(0.31, 0.97);
        trimShape.closePath();

        const trimExtrude = new THREE.ExtrudeGeometry(trimShape, {
            depth: 0.024,
            bevelEnabled: false
        });
        trimExtrude.rotateY(-Math.PI / 2);

        const leftTrim = new THREE.Mesh(trimExtrude, trimMat);
        leftTrim.position.x = -0.545;
        this.cabinetGroup.add(leftTrim);

        const rightTrim = new THREE.Mesh(trimExtrude, trimMat);
        rightTrim.position.x = 0.569;
        this.cabinetGroup.add(rightTrim);

        // Cabinet core back & lower box (kept behind z=0.06 so the recessed CRT bay stays open)
        const backBox = new THREE.Mesh(new THREE.BoxGeometry(1.06, 2.24, 0.52), bodyMat);
        backBox.position.set(0, 1.12, -0.20);
        this.cabinetGroup.add(backBox);

        const lowerFront = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.98, 0.44), bodyMat);
        lowerFront.position.set(0, 0.49, 0.09);
        this.cabinetGroup.add(lowerFront);

        // Completely unbranded dark overhead marquee hood (no text/logo)
        const hoodMesh = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.25, 0.46), bodyMat);
        hoodMesh.position.set(0, 2.13, 0.17);
        this.cabinetGroup.add(hoodMesh);

        const smokedAcrylicMat = new THREE.MeshStandardMaterial({
            color: 0x0b0d13,
            roughness: 0.18,
            metalness: 0.55
        });
        const unbrandedMarqueePanel = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.19, 0.03), smokedAcrylicMat);
        unbrandedMarqueePanel.position.set(0, 2.13, 0.39);
        unbrandedMarqueePanel.rotation.x = 0.14;
        this.cabinetGroup.add(unbrandedMarqueePanel);

        // Recessed CRT Monitor Bezel Cavity
        const bezelGroup = new THREE.Group();
        bezelGroup.position.set(0, 1.58, 0.15);
        bezelGroup.rotation.x = -0.22;
        this.cabinetGroup.add(bezelGroup);

        const bezelBack = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.80, 0.08), darkRecessMat);
        bezelBack.position.z = -0.05;
        bezelGroup.add(bezelBack);

        // Bezel frame strips around the curved CRT
        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.065, 0.13), darkRecessMat);
        frameTop.position.set(0, 0.37, 0.02);
        bezelGroup.add(frameTop);

        const frameBot = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.065, 0.13), darkRecessMat);
        frameBot.position.set(0, -0.37, 0.02);
        bezelGroup.add(frameBot);

        const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.72, 0.13), darkRecessMat);
        frameLeft.position.set(-0.49, 0, 0.02);
        bezelGroup.add(frameLeft);

        const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.72, 0.13), darkRecessMat);
        frameRight.position.set(0.49, 0, 0.02);
        bezelGroup.add(frameRight);

        // Curved 3D CRT Tube Mesh
        const crtGeo = new THREE.PlaneGeometry(0.92, 0.69, 24, 24);
        const posAttr = crtGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
            const px = posAttr.getX(i);
            const py = posAttr.getY(i);
            const nx = px / 0.46;
            const ny = py / 0.345;
            const bulge = Math.max(0, 1.0 - nx * nx * 0.55 - ny * ny * 0.55) * 0.045;
            posAttr.setZ(i, bulge);
        }
        crtGeo.computeVertexNormals();

        this.crtCanvas = document.createElement('canvas');
        this.crtCanvas.width = 512;
        this.crtCanvas.height = 384;
        this.crtCtx = this.crtCanvas.getContext('2d');

        this.crtTexture = new THREE.CanvasTexture(this.crtCanvas);
        this.crtTexture.minFilter = THREE.NearestFilter;
        this.crtTexture.magFilter = THREE.NearestFilter;
        this.crtTexture.generateMipmaps = false;

        this.crtShaderMat = new THREE.ShaderMaterial({
            uniforms: {
                uTexture: { value: this.crtTexture },
                uTime: { value: 0 },
                uPower: { value: 0.04 },
                uGlitch: { value: 0 },
                uResolution: { value: new THREE.Vector2(512, 384) }
            },
            vertexShader: CRT_VERTEX_SHADER,
            fragmentShader: CRT_FRAGMENT_SHADER
        });

        this.crtMesh = new THREE.Mesh(crtGeo, this.crtShaderMat);
        this.crtMesh.position.z = 0.004;
        bezelGroup.add(this.crtMesh);

        // Control Deck (sloped shelf with joystick + 6 concave buttons + 1P start)
        const deckGroup = new THREE.Group();
        deckGroup.position.set(0, 1.13, 0.36);
        deckGroup.rotation.x = 0.16;
        this.cabinetGroup.add(deckGroup);

        const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.12, 0.32), brushedMetalMat);
        deckGroup.add(deckSlab);

        const deckTopPlate = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.02, 0.28), darkRecessMat);
        deckTopPlate.position.y = 0.062;
        deckGroup.add(deckTopPlate);

        // Metallic Joystick
        this.joystickGroup = new THREE.Group();
        this.joystickGroup.position.set(-0.27, 0.072, 0.01);
        deckGroup.add(this.joystickGroup);

        const washer = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.06, 0.012, 20),
            darkRecessMat
        );
        this.joystickGroup.add(washer);

        const shaft = new THREE.Mesh(
            new THREE.CylinderGeometry(0.012, 0.012, 0.11, 14),
            new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.9, roughness: 0.18 })
        );
        shaft.position.y = 0.055;
        this.joystickGroup.add(shaft);

        const ballTop = new THREE.Mesh(
            new THREE.SphereGeometry(0.042, 20, 16),
            new THREE.MeshStandardMaterial({ color: 0xff3860, roughness: 0.16, metalness: 0.25 })
        );
        ballTop.position.y = 0.115;
        this.joystickGroup.add(ballTop);

        // 6 Arcade Pushbuttons + 1P Start Button
        const btnColors = [0xffb000, 0x38f6ff, 0xff3860, 0xffb000, 0x38f6ff, 0x4ade80];
        const btnPositions = [
            [0.08, -0.02], [0.18, -0.04], [0.28, -0.02],
            [0.08, 0.055], [0.18, 0.035], [0.28, 0.055]
        ];
        btnPositions.forEach(([bx, bz], idx) => {
            const bezelRing = new THREE.Mesh(
                new THREE.CylinderGeometry(0.032, 0.035, 0.014, 16),
                darkRecessMat
            );
            bezelRing.position.set(bx, 0.072, bz);
            deckGroup.add(bezelRing);

            const cap = new THREE.Mesh(
                new THREE.CylinderGeometry(0.024, 0.024, 0.018, 16),
                new THREE.MeshStandardMaterial({
                    color: btnColors[idx],
                    roughness: 0.28,
                    metalness: 0.15
                })
            );
            cap.position.set(bx, 0.078, bz);
            deckGroup.add(cap);
        });

        const startBtn = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.022, 0.016, 16),
            new THREE.MeshStandardMaterial({ color: 0xf3ebd8, roughness: 0.35 })
        );
        startBtn.position.set(-0.40, 0.074, -0.07);
        deckGroup.add(startBtn);

        // Recessed Brushed-Steel Coin Door
        this.coinDoorGroup = new THREE.Group();
        this.coinDoorGroup.position.set(0, 0.54, 0.312);
        this.cabinetGroup.add(this.coinDoorGroup);

        const doorPlate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.56, 0.035), brushedMetalMat);
        this.coinDoorGroup.add(doorPlate);

        const doorInner = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.02), darkRecessMat);
        doorInner.position.z = 0.014;
        this.coinDoorGroup.add(doorInner);

        // Glowing 25c Reject Lens (warm amber glow even in pitch darkness)
        const lensCanvas = document.createElement('canvas');
        lensCanvas.width = 128;
        lensCanvas.height = 128;
        const lctx = lensCanvas.getContext('2d');
        lctx.fillStyle = '#ff8c00';
        lctx.fillRect(0, 0, 128, 128);
        lctx.strokeStyle = '#451a03';
        lctx.lineWidth = 10;
        lctx.strokeRect(5, 5, 118, 118);
        lctx.fillStyle = '#1f0b00';
        lctx.font = 'bold 44px monospace';
        lctx.textAlign = 'center';
        lctx.textBaseline = 'middle';
        lctx.fillText('25¢', 64, 52);
        lctx.font = 'bold 18px monospace';
        lctx.fillText('PUSH', 64, 94);

        const lensTex = new THREE.CanvasTexture(lensCanvas);
        this.coinLensMat = new THREE.MeshStandardMaterial({
            map: lensTex,
            emissive: new THREE.Color(0xff8c00),
            emissiveMap: lensTex,
            emissiveIntensity: 1.75,
            roughness: 0.22
        });
        this.coinLensMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.028), this.coinLensMat);
        this.coinLensMesh.position.set(-0.075, 0.07, 0.022);
        this.coinDoorGroup.add(this.coinLensMesh);

        // Vertical Coin Slit Housing
        const slitHousing = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.13, 0.032), brushedMetalMat);
        slitHousing.position.set(0.065, 0.07, 0.022);
        this.coinDoorGroup.add(slitHousing);

        const slitOpening = new THREE.Mesh(
            new THREE.BoxGeometry(0.016, 0.088, 0.02),
            new THREE.MeshBasicMaterial({ color: 0x000000 })
        );
        slitOpening.position.set(0.065, 0.07, 0.032);
        this.coinDoorGroup.add(slitOpening);

        // Coin Return Pocket below
        const returnPocket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.028), darkRecessMat);
        returnPocket.position.set(0, -0.12, 0.02);
        this.coinDoorGroup.add(returnPocket);

        // Physical 3D Metallic Gold Coin Mesh
        const coinGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.012, 24);
        const coinMat = new THREE.MeshStandardMaterial({
            color: 0xffd54f,
            metalness: 0.92,
            roughness: 0.2,
            emissive: new THREE.Color(0x553300),
            emissiveIntensity: 0.35
        });
        this.coinMesh = new THREE.Mesh(coinGeo, coinMat);
        this.coinMesh.visible = false;
        this.cabinetGroup.add(this.coinMesh);
    }

    _initLights() {
        // Near-zero ambient + faint rear rim so cabinet emerges out of pure black
        this.ambientLight = new THREE.AmbientLight(0x0b0e18, 0.16);
        this.scene.add(this.ambientLight);

        this.rimLight = new THREE.DirectionalLight(0x283655, 0.26);
        this.rimLight.position.set(-2.2, 3.2, -2.5);
        this.scene.add(this.rimLight);

        // Warm amber coin-slot light illuminating only the coin door in standby darkness
        this.coinSlotLight = new THREE.PointLight(0xff8c00, 0.95, 1.45, 2.0);
        this.coinSlotLight.position.set(-0.04, 0.62, 0.44);
        this.scene.add(this.coinSlotLight);

        // Dynamic CRT Screen Illumination Rig (drives cabinet + floor lighting!)
        this.crtPointLight = new THREE.PointLight(0x38f6ff, 0.06, 6.8, 1.55);
        this.crtPointLight.position.set(0, 1.56, 0.34);
        this.scene.add(this.crtPointLight);

        this.crtFloorSpot = new THREE.SpotLight(0x38f6ff, 0.0, 9.5, Math.PI * 0.46, 0.82, 1.45);
        this.crtFloorSpot.position.set(0, 1.58, 0.28);
        this.crtFloorSpot.target.position.set(0, 0, 1.45);
        this.scene.add(this.crtFloorSpot);
        this.scene.add(this.crtFloorSpot.target);

        this.crtHoodBounce = new THREE.PointLight(0x38f6ff, 0.0, 3.2, 1.7);
        this.crtHoodBounce.position.set(0, 1.92, 0.38);
        this.scene.add(this.crtHoodBounce);
    }

    _initCrtCanvas() {
        this._drawStandbyScreen(0);
    }

    _drawStandbyScreen(t) {
        const ctx = this.crtCtx;
        ctx.fillStyle = '#030609';
        ctx.fillRect(0, 0, 512, 384);

        // Very dim standby text on curved glass
        const blink = Math.sin(t * 2.4) > -0.25 ? 0.38 : 0.14;
        ctx.fillStyle = `rgba(56, 246, 255, ${blink.toFixed(2)})`;
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CRT STANDBY', 256, 176);

        ctx.fillStyle = `rgba(255, 176, 0, ${(blink * 0.95).toFixed(2)})`;
        ctx.font = 'bold 16px monospace';
        ctx.fillText('[ INSERT COIN TO BOOT ]', 256, 214);

        this.crtTexture.needsUpdate = true;
    }

    _drawPowerOnScreen(progress) {
        const ctx = this.crtCtx;
        ctx.fillStyle = '#010306';
        ctx.fillRect(0, 0, 512, 384);

        if (progress < 0.28) {
            // Pinpoint phosphor bloom
            const r = 6 + (progress / 0.28) * 24;
            const grad = ctx.createRadialGradient(256, 192, 1, 256, 192, r * 2.2);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.45, '#38f6ff');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 512, 384);
        } else if (progress < 0.56) {
            // Horizontal scanline snap across screen
            const p = (progress - 0.28) / 0.28;
            const w = 40 + p * 472;
            const h = 4 + p * 8;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(256 - w / 2, 192 - h / 2, w, h);
            ctx.fillStyle = 'rgba(56, 246, 255, 0.55)';
            ctx.fillRect(0, 192 - 18, 512, 36);
        } else {
            // Vertical expansion flood
            const p = (progress - 0.56) / 0.44;
            const h = Math.max(10, p * 384);
            const alpha = 1.0 - p * 0.55;
            ctx.fillStyle = `rgba(180, 255, 255, ${alpha.toFixed(2)})`;
            ctx.fillRect(0, 192 - h / 2, 512, h);
        }

        this.crtTexture.needsUpdate = true;
    }

    _drawBiosScreen(t) {
        const ctx = this.crtCtx;
        ctx.fillStyle = '#070c14';
        ctx.fillRect(0, 0, 512, 384);

        // Header bar
        ctx.fillStyle = '#111d2c';
        ctx.fillRect(16, 16, 480, 34);
        ctx.strokeStyle = '#38f6ff';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, 480, 34);

        ctx.fillStyle = '#ffb000';
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('JZD-OS 8-BIT BIOS v2.7', 28, 38);
        ctx.fillStyle = '#38f6ff';
        ctx.textAlign = 'right';
        ctx.fillText('60Hz CRT', 484, 38);

        // Boot lines revealed progressively
        const interval = this.prefersReducedMotion ? 0.14 : 0.34;
        let currentPct = 0;
        let activeLine = -1;

        BIOS_ENTRIES.forEach((entry, idx) => {
            const appearAt = idx * interval + 0.08;
            if (t >= appearAt) {
                activeLine = idx;
                currentPct = entry.pct;
                const y = 92 + idx * 44;

                ctx.textAlign = 'left';
                ctx.font = 'bold 14px monospace';
                ctx.fillStyle = entry.accent ? '#ffb000' : '#f3ebd8';
                ctx.fillText(`> ${entry.text}`, 24, y);

                ctx.textAlign = 'right';
                ctx.fillStyle = entry.accent ? '#4ade80' : '#38f6ff';
                ctx.fillText(`[${entry.status}]`, 488, y);
            }
        });

        if (activeLine > this.biosTickIndex && activeLine >= 0) {
            this.biosTickIndex = activeLine;
            if (BIOS_ENTRIES[activeLine].accent) {
                this.callbacks.onBiosReady?.();
            } else {
                this.callbacks.onBiosTick?.(activeLine);
            }
        }

        // Progress bar at bottom
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9ca3b8';
        ctx.font = '13px monospace';
        ctx.fillText('MOUNTING PORTFOLIO.ROM', 24, 316);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#38f6ff';
        ctx.fillText(`${currentPct}%`, 488, 316);

        ctx.strokeStyle = '#38f6ff';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 328, 464, 24);
        ctx.fillStyle = currentPct === 100 ? '#ffb000' : '#38f6ff';
        ctx.fillRect(28, 332, Math.floor((456 * currentPct) / 100), 16);

        this.crtTexture.needsUpdate = true;
    }

    _drawPortfolioPreviewScreen() {
        const ctx = this.crtCtx;
        const sans = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        const mono = "'JetBrains Mono', ui-monospace, monospace";

        const roundRect = (x, y, w, h, r) => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        };

        // Main void background
        ctx.fillStyle = '#07080c';
        ctx.fillRect(0, 0, 512, 384);

        // Subtle ambient top glow
        const glow = ctx.createRadialGradient(256, 70, 10, 256, 120, 260);
        glow.addColorStop(0, 'rgba(56, 246, 255, 0.06)');
        glow.addColorStop(1, 'rgba(7, 8, 12, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 512, 384);

        // Minimal Top Navigation Bar
        ctx.fillStyle = 'rgba(10, 12, 18, 0.94)';
        ctx.fillRect(0, 0, 512, 42);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(0, 41, 512, 1);

        // Brand mark + name
        ctx.fillStyle = '#ffb000';
        ctx.fillRect(36, 18, 6, 6);
        ctx.fillStyle = '#f2ede2';
        ctx.font = `600 12px ${sans}`;
        ctx.textAlign = 'left';
        ctx.fillText('Josef Duran', 49, 25);

        // Center nav links
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 9.5px ${mono}`;
        ctx.fillText('Work   Skills   Background   Contact', 154, 24);

        // Right utility chips
        roundRect(388, 12, 46, 18, 3);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#b6bdcc';
        ctx.font = `500 8px ${mono}`;
        ctx.textAlign = 'center';
        ctx.fillText('CRT', 411, 24);

        roundRect(440, 12, 44, 18, 3);
        ctx.fillStyle = 'rgba(255, 176, 0, 0.06)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 176, 0, 0.35)';
        ctx.stroke();
        ctx.fillStyle = '#ffb000';
        ctx.fillText('3D', 462, 24);

        // Hero Section
        ctx.textAlign = 'left';
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 10px ${mono}`;
        ctx.fillText("Pampanga, PH  /  B.S. Computer Science '27", 38, 86);

        // Hero Display Name + Amber Typewriter Caret
        ctx.fillStyle = '#f2ede2';
        ctx.font = `600 30px ${sans}`;
        const heroName = 'Josef Zedril Duran';
        ctx.fillText(heroName, 36, 126);
        const nameW = ctx.measureText(heroName).width;
        ctx.fillStyle = '#ffb000';
        ctx.fillRect(39 + nameW, 101, 2.5, 27);

        // Lead + Summary lines
        ctx.fillStyle = '#e6e1d6';
        ctx.font = `500 13px ${sans}`;
        ctx.fillText('Software developer building full-stack web apps,', 38, 156);
        ctx.fillText('applied NLP services, and C++ systems.', 38, 175);

        ctx.fillStyle = '#9ca3b8';
        ctx.font = `400 10.5px ${sans}`;
        ctx.fillText('Pampanga State University · 3rd Place Zero to Hero Hackathon', 38, 200);

        // Action Row (Solid button + Copy email pill + GitHub link)
        roundRect(38, 218, 114, 28, 5);
        ctx.fillStyle = '#f2ede2';
        ctx.fill();
        ctx.fillStyle = '#07080c';
        ctx.font = `600 10.5px ${sans}`;
        ctx.textAlign = 'center';
        ctx.fillText('Selected Work ↓', 95, 236);

        roundRect(160, 218, 168, 28, 5);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#b6bdcc';
        ctx.font = `500 9.5px ${mono}`;
        ctx.fillText('Thenotzedbutzed@gmail.com', 244, 235);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 10px ${mono}`;
        ctx.fillText('GitHub ↗', 340, 235);

        // 01 Projects Ledger Preview below fold
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 9.5px ${mono}`;
        ctx.fillText('01', 38, 286);
        ctx.fillStyle = '#f2ede2';
        ctx.font = `600 12.5px ${sans}`;
        ctx.fillText('Projects', 58, 286);

        // First project row hairline + content
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(38, 298, 436, 1);

        ctx.fillStyle = '#ffb000';
        ctx.font = `500 9.5px ${mono}`;
        ctx.fillText('01', 38, 322);
        ctx.fillStyle = '#f2ede2';
        ctx.font = `600 12px ${sans}`;
        ctx.fillText('Municipal Chatbot', 64, 322);
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 9px ${mono}`;
        ctx.fillText('AI & NLP', 184, 322);
        ctx.textAlign = 'right';
        ctx.fillText('Python · BERT · Flask  →', 474, 322);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(38, 338, 436, 1);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 9.5px ${mono}`;
        ctx.fillText('02', 38, 360);
        ctx.fillStyle = '#d8d3c8';
        ctx.font = `600 12px ${sans}`;
        ctx.fillText('Hitchhikers', 64, 360);
        ctx.fillStyle = '#7e8698';
        ctx.font = `500 9px ${mono}`;
        ctx.fillText('Spatial Web', 142, 360);
        ctx.textAlign = 'right';
        ctx.fillText('Mapping APIs · Docker  →', 474, 360);

        this.crtTexture.needsUpdate = true;
    }

    _initEvents() {
        this._onPointerMove = (e) => {
            const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
            const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
            this.pointer.set(nx, ny);
        };

        this._onCanvasClick = (e) => {
            if (this.state !== 'IDLE') return;
            const rect = this.canvas.getBoundingClientRect();
            this.clickNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.clickNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            this.raycaster.setFromCamera(this.clickNdc, this.camera);
            const hits = this.raycaster.intersectObject(this.cabinetGroup, true);
            if (hits.length > 0) {
                this.startSequence();
            }
        };

        this._onResize = () => this._updateViewportCamera(false);

        window.addEventListener('pointermove', this._onPointerMove, { passive: true });
        this.canvas.addEventListener('click', this._onCanvasClick);
        window.addEventListener('resize', this._onResize);
    }

    _updateViewportCamera(snap = false) {
        const w = this.canvas.clientWidth || window.innerWidth;
        const h = this.canvas.clientHeight || window.innerHeight;
        const aspect = w / Math.max(1, h);

        this.camera.aspect = aspect;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);

        if (snap && this.state === 'IDLE') {
            const idleZ = aspect < 0.78 ? 4.85 : 3.55;
            const idleX = aspect < 0.78 ? 0.14 : 0.34;
            this.camPos.set(idleX, 1.42, idleZ);
            this.camLook.set(0, 1.24, 0);
            this.camera.position.copy(this.camPos);
            this.camera.lookAt(this.camLook);
        }
    }

    startSequence() {
        if (this.state !== 'IDLE') return false;
        this.state = 'COIN_DROP';
        this.stateTime = 0;
        this.biosTickIndex = -1;
        this.previewShown = false;
        this.coinMesh.visible = true;
        this.callbacks.onStateChange?.('COIN_DROP');
        this.callbacks.onCoinStart?.();
        return true;
    }

    reset() {
        this.state = 'IDLE';
        this.stateTime = 0;
        this.biosTickIndex = -1;
        this.previewShown = false;
        this.coinMesh.visible = false;
        this.coinLensMat.emissive.setHex(0xff8c00);
        this.coinLensMat.emissiveIntensity = 1.75;
        this.coinSlotLight.color.setHex(0xff8c00);
        this.coinSlotLight.intensity = 0.95;
        this.crtShaderMat.uniforms.uPower.value = 0.04;
        this.crtShaderMat.uniforms.uGlitch.value = 0;
        this.crtPointLight.intensity = 0.06;
        this.crtFloorSpot.intensity = 0.0;
        this.crtHoodBounce.intensity = 0.0;
        this._drawStandbyScreen(0);
        this._updateViewportCamera(true);
        this.setPaused(false);
        this.callbacks.onStateChange?.('IDLE');
    }

    setPaused(paused) {
        this.paused = paused;
        if (!paused && !this.rafId) {
            this.lastFrame = performance.now();
            this._startLoop();
        }
    }

    _startLoop() {
        if (this.rafId) return;
        this.lastFrame = performance.now();
        const tick = (now) => {
            if (this.paused) {
                this.rafId = null;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
            this.lastFrame = now;
            this._update(dt);
            this.renderer.render(this.scene, this.camera);
            this.rafId = window.requestAnimationFrame(tick);
        };
        this.rafId = window.requestAnimationFrame(tick);
    }

    _update(dt) {
        this.elapsed += dt;
        this.stateTime += dt;
        this.crtShaderMat.uniforms.uTime.value = this.elapsed;

        this.smoothPointer.lerp(this.pointer, 1 - Math.exp(-5 * dt));

        const aspect = this.camera.aspect || 1.6;
        const idleZ = aspect < 0.78 ? 4.85 : 3.55;
        const idleX = aspect < 0.78 ? 0.14 : 0.34;

        // Subtle joystick idle sway
        this.joystickGroup.rotation.z = Math.sin(this.elapsed * 1.4) * 0.04;

        if (this.state === 'IDLE') {
            this._drawStandbyScreen(this.elapsed);

            // Subtle ambient CRT whisper & pulsing amber 25c coin slot
            const pulse = 0.85 + Math.sin(this.elapsed * 3.0) * 0.18;
            this.coinSlotLight.intensity = 0.95 * pulse;
            this.coinLensMat.emissiveIntensity = 1.6 * pulse;

            this.crtPointLight.color.setHex(0x38f6ff);
            this.crtPointLight.intensity = 0.07 + Math.sin(this.elapsed * 2.4) * 0.02;
            this.crtFloorSpot.intensity = 0.0;
            this.crtHoodBounce.intensity = 0.0;

            const px = this.prefersReducedMotion ? 0 : this.smoothPointer.x * 0.26;
            const py = this.prefersReducedMotion ? 0 : -this.smoothPointer.y * 0.09;
            this.targetCamPos.set(idleX + px, 1.42 + py, idleZ);
            this.targetCamLook.set(0, 1.24, 0);
        } else if (this.state === 'COIN_DROP') {
            const dur = this.prefersReducedMotion ? 0.35 : 0.95;
            const p = Math.min(1, this.stateTime / dur);

            // 3D gold coin tumbles forward and drops upright into the vertical coin slit
            this.coinMesh.visible = p < 0.88;
            const arcY = Math.sin(p * Math.PI) * 0.24;
            this.coinMesh.position.set(
                THREE.MathUtils.lerp(0.28, 0.065, p),
                THREE.MathUtils.lerp(0.74, 0.61, p) + arcY,
                THREE.MathUtils.lerp(0.74, 0.34, p)
            );
            this.coinMesh.rotation.set(Math.PI / 2, p * Math.PI * 3.5, Math.PI / 2);

            if (p >= 0.56 && !this._coinChimeFired) {
                this._coinChimeFired = true;
                this.callbacks.onCoinAccepted?.();
                this.coinLensMat.emissive.setHex(0x38f6ff);
                this.coinSlotLight.color.setHex(0x38f6ff);
                this.coinSlotLight.intensity = 2.1;
            }

            // Camera dips slightly to showcase coin drop
            this.targetCamPos.set(0.14, 0.92, aspect < 0.78 ? 3.1 : 2.35);
            this.targetCamLook.set(0, 0.66, 0.32);

            if (p >= 1) {
                this._coinChimeFired = false;
                this.coinMesh.visible = false;
                this.state = 'CRT_POWER_ON';
                this.stateTime = 0;
                this.callbacks.onStateChange?.('CRT_POWER_ON');
                this.callbacks.onCrtPowerOn?.();
            }
        } else if (this.state === 'CRT_POWER_ON') {
            const dur = this.prefersReducedMotion ? 0.35 : 0.95;
            const p = Math.min(1, this.stateTime / dur);

            this._drawPowerOnScreen(p);

            // Surge CRT illumination across the pitch-dark cabinet & floor!
            const flash = p < 0.65 ? Math.sin((p / 0.65) * Math.PI) * 8.5 : 4.2;
            const flicker = 0.92 + Math.sin(this.elapsed * 55.0) * 0.08;
            const glow = (0.35 + flash) * flicker;

            this.crtShaderMat.uniforms.uPower.value = 0.8 + flash * 0.12;
            this.crtShaderMat.uniforms.uGlitch.value = Math.max(0, 1.0 - p * 1.4);

            this.crtPointLight.color.setHex(0x9ffcff);
            this.crtPointLight.intensity = glow * 1.15;
            this.crtFloorSpot.color.setHex(0x38f6ff);
            this.crtFloorSpot.intensity = glow * 1.85;
            this.crtHoodBounce.color.setHex(0x38f6ff);
            this.crtHoodBounce.intensity = glow * 0.65;

            this.targetCamPos.set(0.0, 1.56, aspect < 0.78 ? 3.15 : 2.28);
            this.targetCamLook.set(0, 1.52, 0.15);

            if (p >= 1) {
                this.crtShaderMat.uniforms.uGlitch.value = 0;
                this.state = 'BIOS_BOOT';
                this.stateTime = 0;
                this.callbacks.onStateChange?.('BIOS_BOOT');
            }
        } else if (this.state === 'BIOS_BOOT') {
            const biosDur = this.prefersReducedMotion ? 0.75 : 1.75;
            const totalDur = biosDur + (this.prefersReducedMotion ? 0.25 : 0.55);

            if (this.stateTime < biosDur) {
                this._drawBiosScreen(this.stateTime);
                // Dynamic BIOS light flicker shifting between cyan & amber
                const hueShift = Math.sin(this.elapsed * 18.0) > 0.35 ? 0x55f7ff : 0x38f6ff;
                const intensity = 3.8 + Math.sin(this.elapsed * 44.0) * 0.35;
                this.crtPointLight.color.setHex(hueShift);
                this.crtPointLight.intensity = intensity;
                this.crtFloorSpot.intensity = intensity * 1.7;
                this.crtHoodBounce.intensity = intensity * 0.55;
            } else {
                if (!this.previewShown) {
                    this.previewShown = true;
                    this._drawPortfolioPreviewScreen();
                }
                // Warm amber + cyan preview illumination
                this.crtPointLight.color.setHex(0x88f8ff);
                this.crtPointLight.intensity = 4.5;
                this.crtFloorSpot.intensity = 7.4;
                this.crtHoodBounce.intensity = 2.4;
            }

            this.targetCamPos.set(0.0, 1.58, aspect < 0.78 ? 2.95 : 2.15);
            this.targetCamLook.set(0, 1.56, 0.15);

            if (this.stateTime >= totalDur) {
                this.state = 'ZOOM_IN';
                this.stateTime = 0;
                this.callbacks.onStateChange?.('ZOOM_IN');
                this.callbacks.onZoomStart?.();
            }
        } else if (this.state === 'ZOOM_IN') {
            const dur = this.prefersReducedMotion ? 0.35 : 1.05;
            const p = Math.min(1, this.stateTime / dur);
            // Ease-in-out cubic dolly directly through the curved CRT glass
            const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

            const startZ = aspect < 0.78 ? 2.95 : 2.15;
            this.camPos.set(
                0,
                THREE.MathUtils.lerp(1.58, 1.60, ease),
                THREE.MathUtils.lerp(startZ, 0.44, ease)
            );
            this.camLook.set(0, 1.58, 0.05);
            this.camera.position.copy(this.camPos);
            this.camera.lookAt(this.camLook);

            if (p >= 1) {
                this.state = 'ENTERED';
                this.callbacks.onStateChange?.('ENTERED');
                this.callbacks.onComplete?.();
            }
            return;
        }

        const damp = 1 - Math.exp(-5.5 * dt);
        this.camPos.lerp(this.targetCamPos, damp);
        this.camLook.lerp(this.targetCamLook, damp);
        this.camera.position.copy(this.camPos);
        this.camera.lookAt(this.camLook);
    }

    destroy() {
        this.setPaused(true);
        window.removeEventListener('pointermove', this._onPointerMove);
        this.canvas.removeEventListener('click', this._onCanvasClick);
        window.removeEventListener('resize', this._onResize);
        this.renderer.dispose();
    }
}
