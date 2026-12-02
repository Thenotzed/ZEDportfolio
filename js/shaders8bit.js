const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uIntensity;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float hash1(float n) {
    return fract(sin(n * 91.3458) * 47453.5453);
}

void main() {
    vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float aspect = uResolution.x / max(1.0, uResolution.y);

    // Smooth cursor parallax offset so the whole background field moves with the pointer
    vec2 mUv = vec2(uMouse.x, 1.0 - uMouse.y);
    vec2 parallax = (mUv - 0.5) * 0.24 * uIntensity;
    vec2 pUv = uv - parallax;

    // Organic, non-distracting CRT voltage hum + gentle double-blink tube dip (~4.8s cycle)
    float cycle = mod(uTime, 4.8);
    float dip1 = 1.0 - 0.13 * exp(-pow((cycle - 0.22) / 0.042, 2.0));
    float dip2 = 1.0 - 0.08 * exp(-pow((cycle - 0.36) / 0.036, 2.0));
    float microHum = 0.965 + 0.025 * sin(uTime * 27.0) + 0.01 * sin(uTime * 13.7 + 1.2);
    float voltage = mix(1.0, dip1 * dip2 * microHum, uIntensity);

    // Smooth cathode refresh beam gliding down every 4.4s (subtly tilted by cursor X)
    float sweepY = fract(1.0 - uTime / 4.4 + (mUv.x - 0.5) * 0.04);
    float distToBeam = abs(uv.y - sweepY);
    float beamWide = smoothstep(0.18, 0.0, distToBeam);
    float beamCore = smoothstep(0.016, 0.0, distToBeam);

    // Subtle secondary harmonic wave shifted by cursor parallax so the void feels alive
    float driftWave =
        sin(pUv.x * 4.2 + uTime * 0.28) *
        cos((pUv.y - uScroll * 0.16) * 3.8 - uTime * 0.21);
    float breathe = 0.5 + 0.5 * sin(uTime * 0.55);

    // Subtle horizontal raster shimmer confined to the rolling beam
    float lineShimmer =
        (hash1(floor(gl_FragCoord.y * 0.5) + floor(uTime * 22.0)) - 0.5) *
        0.055 * beamWide * uIntensity;

    // Cursor-reactive phosphor grid & warm spotlight halo
    float mDist = length((uv - mUv) * vec2(aspect, 1.0));
    float mGlow = exp(-mDist * 2.45) * 0.24 * uIntensity;
    float mCore = exp(-mDist * 6.5) * 0.10 * uIntensity;

    // Parallaxed subtle background phosphor dot matrix (makes cursor movement unmistakable)
    vec2 gridCoord = (uv * vec2(aspect, 1.0) - parallax * vec2(aspect, 1.0) * 0.9) * 28.0;
    vec2 gridCell = fract(gridCoord) - 0.5;
    float dotMask = smoothstep(0.11, 0.03, length(gridCell));
    float gridVis = (0.045 + mGlow * 0.55) * dotMask * uIntensity;

    // Base dark editorial void (#07080c) with cursor-parallaxed cathode depth
    float radial = 1.0 - length((pUv - vec2(0.5, 0.44)) * vec2(0.86, 1.0));
    vec3 col = vec3(0.025, 0.029, 0.045);
    col += vec3(0.06, 0.082, 0.135) * clamp(radial * 0.58 + driftWave * 0.09 + breathe * 0.06, 0.0, 0.68) * uIntensity;
    col += vec3(0.26, 0.165, 0.045) * mGlow;
    col += vec3(0.42, 0.30, 0.12) * mCore;
    col += vec3(0.55, 0.44, 0.24) * gridVis;

    // Warm ivory-amber rolling sync pulse beam
    col += vec3(0.14, 0.11, 0.065) * beamWide * 0.52 * uIntensity;
    col += vec3(0.36, 0.27, 0.13) * beamCore * 0.36 * uIntensity;
    col += vec3(0.20, 0.17, 0.12) * lineShimmer;

    col *= voltage;

    // Fine background raster scanlines
    float scan = 0.88 + 0.12 * sin(gl_FragCoord.y * 2.094);
    col *= mix(1.0, scan, uIntensity);

    // Very soft 14Hz cathode phosphor grain
    float grainFrame = floor(uTime * 14.0);
    float grain = (hash(floor(gl_FragCoord.xy / 2.0) + vec2(grainFrame * 19.1, grainFrame * 11.7)) - 0.5) * 0.02 * uIntensity;
    col += grain;

    // Calibrated curved-tube edge vignette subtly tracking pointer
    vec2 vigCenter = clamp(uv - parallax * 0.18, 0.0, 1.0);
    vec2 vigUv = vigCenter * (1.0 - vigCenter);
    float vig = clamp(pow(vigUv.x * vigUv.y * 16.0, 0.24), 0.30, 1.0);
    col *= vig;

    gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

export const CRT_MODES = ['HIGH', 'LOW', 'OFF'];

export class RetroShaderBg {
    constructor(canvas) {
        this.canvas = canvas;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.mode = this._loadMode();
        this.gl = null;
        this.program = null;
        this.rafId = null;
        this.startTime = performance.now();
        this.mouse = { x: 0.5, y: 0.35 };
        this.smoothMouse = { x: 0.5, y: 0.35 };
        this.scrollRatio = 0;

        this._initGl();
        this._bindEvents();
        this.applyMode(this.mode);
    }

    _loadMode() {
        try {
            const saved = localStorage.getItem('zed_crt_fx_mode');
            if (CRT_MODES.includes(saved)) return saved;
        } catch (_) {
            // Ignore storage access errors
        }
        return this.prefersReducedMotion ? 'LOW' : 'HIGH';
    }

    _saveMode(mode) {
        try {
            localStorage.setItem('zed_crt_fx_mode', mode);
        } catch (_) {
            // Ignore storage access errors
        }
    }

    _compileShader(type, source) {
        const shader = this.gl.createShader(type);
        this.gl.shaderSource(shader, source);
        this.gl.compileShader(shader);
        if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
            console.warn('RetroShaderBg compile warning:', this.gl.getShaderInfoLog(shader));
            this.gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    _initGl() {
        if (!this.canvas) return;
        const gl = this.canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
        if (!gl) return;

        this.gl = gl;
        const vs = this._compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = this._compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        if (!vs || !fs) {
            this.gl = null;
            return;
        }

        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            this.gl = null;
            return;
        }

        this.program = program;
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
        );

        const posLoc = gl.getAttribLocation(program, 'aPosition');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        this.uniforms = {
            uResolution: gl.getUniformLocation(program, 'uResolution'),
            uTime: gl.getUniformLocation(program, 'uTime'),
            uMouse: gl.getUniformLocation(program, 'uMouse'),
            uScroll: gl.getUniformLocation(program, 'uScroll'),
            uIntensity: gl.getUniformLocation(program, 'uIntensity')
        };

        this._resize();
    }

    _resize() {
        if (!this.gl || !this.canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.floor(window.innerWidth * dpr));
        const h = Math.max(1, Math.floor(window.innerHeight * dpr));
        this.canvas.width = w;
        this.canvas.height = h;
        this.gl.viewport(0, 0, w, h);
    }

    _bindEvents() {
        this._onResize = () => this._resize();
        this._onMouse = (e) => {
            this.mouse.x = e.clientX / Math.max(1, window.innerWidth);
            this.mouse.y = e.clientY / Math.max(1, window.innerHeight);
        };
        this._onScroll = () => {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            this.scrollRatio = window.scrollY / maxScroll;
        };
        this._onVisibility = () => {
            if (document.hidden) {
                this._stopLoop();
            } else if (this.mode !== 'OFF') {
                this._startLoop();
            }
        };

        window.addEventListener('resize', this._onResize);
        window.addEventListener('pointermove', this._onMouse, { passive: true });
        window.addEventListener('scroll', this._onScroll, { passive: true });
        document.addEventListener('visibilitychange', this._onVisibility);
    }

    cycleMode() {
        const nextIdx = (CRT_MODES.indexOf(this.mode) + 1) % CRT_MODES.length;
        this.applyMode(CRT_MODES[nextIdx]);
        return this.mode;
    }

    applyMode(mode) {
        this.mode = CRT_MODES.includes(mode) ? mode : 'HIGH';
        this._saveMode(this.mode);

        document.body.classList.remove('crt-fx-high', 'crt-fx-low', 'crt-fx-off');
        document.body.classList.add(`crt-fx-${this.mode.toLowerCase()}`);

        if (this.mode === 'OFF') {
            this._stopLoop();
            if (this.gl) {
                this.gl.clearColor(0.027, 0.031, 0.047, 1.0);
                this.gl.clear(this.gl.COLOR_BUFFER_BIT);
            }
        } else if (!document.hidden) {
            this._startLoop();
        }
    }

    _startLoop() {
        if (!this.gl || this.rafId) return;
        const render = (now) => {
            if (this.mode === 'OFF' || document.hidden) {
                this.rafId = null;
                return;
            }
            const t = this.prefersReducedMotion ? 0 : (now - this.startTime) / 1000;
            this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.11;
            this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.11;

            const intensity = this.mode === 'HIGH' ? 1.0 : 0.45;
            const gl = this.gl;
            gl.useProgram(this.program);
            gl.uniform2f(this.uniforms.uResolution, this.canvas.width, this.canvas.height);
            gl.uniform1f(this.uniforms.uTime, t);
            gl.uniform2f(this.uniforms.uMouse, this.smoothMouse.x, this.smoothMouse.y);
            gl.uniform1f(this.uniforms.uScroll, this.scrollRatio);
            gl.uniform1f(this.uniforms.uIntensity, intensity);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            this.rafId = window.requestAnimationFrame(render);
        };
        this.rafId = window.requestAnimationFrame(render);
    }

    _stopLoop() {
        if (this.rafId) {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    destroy() {
        this._stopLoop();
        window.removeEventListener('resize', this._onResize);
        window.removeEventListener('pointermove', this._onMouse);
        window.removeEventListener('scroll', this._onScroll);
        document.removeEventListener('visibilitychange', this._onVisibility);
    }
}
