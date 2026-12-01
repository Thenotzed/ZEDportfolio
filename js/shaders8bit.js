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

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
    // Quantize coordinates onto a crisp 3px 8-bit virtual pixel grid
    float pixelSize = 3.0;
    vec2 virtualCoord = floor(gl_FragCoord.xy / pixelSize);
    vec2 uv = (virtualCoord * pixelSize) / uResolution;

    // Gentle scroll & mouse phosphor field
    vec2 mUv = vec2(uMouse.x, 1.0 - uMouse.y);
    float mouseDist = length((uv - mUv) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0));
    float mouseGlow = exp(-mouseDist * 3.4) * 0.14;

    // Subtle quantized horizon wave field
    float wave = sin(uv.x * 5.0 + uTime * 0.18) * cos((uv.y - uScroll * 0.15) * 4.5 - uTime * 0.12);
    float radial = 1.0 - length(uv - vec2(0.5, 0.42)) * 1.1;
    float lum = clamp(radial * 0.14 + wave * 0.045 + mouseGlow, 0.0, 0.32) * uIntensity;

    // 4x4 Bayer ordered dithering across obsidian -> deep slate/cyan/amber bands
    float threshold = bayer4x4(virtualCoord);
    float band = floor(lum * 10.0 + threshold) / 10.0;

    vec3 voidCol = vec3(0.023, 0.024, 0.039);   // #06060a
    vec3 cyanTint = vec3(0.04, 0.14, 0.18);
    vec3 amberTint = vec3(0.14, 0.09, 0.03);

    vec3 col = mix(voidCol, cyanTint, smoothstep(0.05, 0.28, band));
    col = mix(col, amberTint, mouseGlow * 1.6 * uIntensity);

    // Sparse drifting 8-bit pixel stars
    vec2 starCell = floor(virtualCoord / 18.0 + vec2(0.0, floor(uScroll * 6.0)));
    float starSeed = hash(starCell);
    if (starSeed > 0.986) {
        vec2 inCell = mod(virtualCoord, 18.0);
        if (inCell.x < 1.5 && inCell.y < 1.5) {
            float twinkle = 0.45 + 0.55 * sin(uTime * 2.2 + starSeed * 40.0);
            vec3 starCol = starSeed > 0.994 ? vec3(1.0, 0.69, 0.0) : vec3(0.22, 0.96, 1.0);
            col += starCol * 0.22 * twinkle * uIntensity;
        }
    }

    // Subtle dark vignette for effortless text contrast
    vec2 vigUv = uv * (1.0 - uv);
    float vig = clamp(pow(vigUv.x * vigUv.y * 16.0, 0.25), 0.35, 1.0);
    col *= vig;

    gl_FragColor = vec4(col, 1.0);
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

        window.addEventListener('resize', this._onResize);
        window.addEventListener('pointermove', this._onMouse, { passive: true });
        window.addEventListener('scroll', this._onScroll, { passive: true });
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
                this.gl.clearColor(0.023, 0.024, 0.039, 1.0);
                this.gl.clear(this.gl.COLOR_BUFFER_BIT);
            }
        } else {
            this._startLoop();
        }
    }

    _startLoop() {
        if (!this.gl || this.rafId) return;
        const render = (now) => {
            if (this.mode === 'OFF') {
                this.rafId = null;
                return;
            }
            const t = this.prefersReducedMotion ? 0 : (now - this.startTime) / 1000;
            this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.08;
            this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.08;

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
    }
}
