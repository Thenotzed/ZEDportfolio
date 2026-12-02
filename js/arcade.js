import { ArcadeCabinet3D } from './cabinet3d.js?v=8';
import { RetroShaderBg } from './shaders8bit.js?v=9';
import { StageController } from './stages.js?v=20';
import { MailBeamController } from './mailbeam.js?v=6';
import { ExperienceGalleryController } from './gallery.js?v=2';
import { AsciiEyeController } from './asciieye.js?v=6';
import { RagestormController } from './ragestorm.js?v=3';

/* ======================================================================
   Procedural Retro 8-Bit Web Audio Engine (Zero External Assets)
   ====================================================================== */
class ArcadeAudio {
    constructor() {
        this.ctx = null;
        this.muted = false;
        try {
            this.muted = localStorage.getItem('zed_arcade_muted') === '1';
        } catch (_) {
            // Ignore storage errors in restricted contexts
        }
    }

    ensureContext() {
        if (this.muted) return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    }

    toggleMute() {
        this.muted = !this.muted;
        try {
            localStorage.setItem('zed_arcade_muted', this.muted ? '1' : '0');
        } catch (_) {
            // Ignore storage errors
        }
        return this.muted;
    }

    playTone(freq, startOffset, duration, type = 'square', volume = 0.08, endFreq = null) {
        const ctx = this.ensureContext();
        if (!ctx) return;

        const now = ctx.currentTime + startOffset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq !== null) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    playNoiseBurst(startOffset, duration, volume = 0.05, filterFreq = 1800) {
        const ctx = this.ensureContext();
        if (!ctx) return;

        const sampleRate = ctx.sampleRate;
        const length = Math.max(1, Math.floor(sampleRate * duration));
        const buffer = ctx.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const now = ctx.currentTime + startOffset;
        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(filterFreq, now);
        filter.Q.value = 1.2;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start(now);
        source.stop(now + duration + 0.02);
    }

    playCoinInsert() {
        this.playTone(2150, 0, 0.07, 'triangle', 0.07, 1700);
        this.playTone(3400, 0.04, 0.09, 'sine', 0.05, 2900);
        this.playTone(987.77, 0.12, 0.11, 'square', 0.065);
        this.playTone(1318.51, 0.22, 0.28, 'square', 0.07);
    }

    playCrtPowerOn() {
        this.playTone(92, 0, 0.28, 'sine', 0.14, 34);
        this.playNoiseBurst(0.04, 0.24, 0.045, 2400);
        this.playTone(1800, 0.08, 0.55, 'sine', 0.02, 5400);
    }

    playBiosTick(index) {
        this.playTone(540 + index * 65, 0, 0.045, 'square', 0.032);
    }

    playReadyFanfare() {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => {
            this.playTone(n, idx * 0.065, 0.16, 'triangle', 0.07);
        });
    }

    playZoomWhoosh() {
        this.playTone(160, 0, 0.72, 'sawtooth', 0.04, 620);
        this.playTone(320, 0.05, 0.68, 'sine', 0.055, 880);
        this.playNoiseBurst(0, 0.65, 0.035, 950);
    }

    playMenuHover() {
        this.playTone(720, 0, 0.025, 'square', 0.018);
    }

    playStageSelect() {
        this.playTone(587.33, 0, 0.075, 'square', 0.055);
        this.playTone(880, 0.065, 0.14, 'triangle', 0.065);
    }

    playLevelLoadTick(step) {
        this.playTone(440 + step * 90, 0, 0.035, 'square', 0.028);
    }

    playLevelReady() {
        this.playTone(523.25, 0, 0.08, 'triangle', 0.06);
        this.playTone(659.25, 0.07, 0.08, 'triangle', 0.06);
        this.playTone(1046.5, 0.14, 0.18, 'triangle', 0.07);
    }

    playStageClose() {
        this.playTone(520, 0, 0.08, 'triangle', 0.035, 330);
    }

    playTeleportCharge() {
        this.playTone(660, 0, 0.075, 'square', 0.045, 880);
        this.playTone(990, 0.08, 0.075, 'square', 0.05, 1320);
        this.playTone(1320, 0.16, 0.1, 'triangle', 0.055, 1760);
    }

    playTeleportBeamUp() {
        this.playTone(320, 0, 0.52, 'square', 0.055, 2400);
        this.playTone(480, 0.02, 0.5, 'triangle', 0.06, 2800);
        this.playTone(1960, 0.44, 0.16, 'sine', 0.05, 2600);
    }
}

/* ======================================================================
   Main Portfolio & 3D Arcade Gate Orchestrator
   ====================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const landing = document.getElementById('arcade-landing');
    const canvas3d = document.getElementById('arcade-3d-canvas');
    const shaderBgCanvas = document.getElementById('retro-shader-bg');
    const fallbackNotice = document.getElementById('webgl-fallback-notice');
    const insertBtn = document.getElementById('insert-coin-btn');
    const insertBtnLabel = document.getElementById('insert-coin-label');
    const skipBtn = document.getElementById('skip-intro-btn');
    const sfxBtn = document.getElementById('sfx-toggle-btn');
    const sfxLabel = document.getElementById('sfx-toggle-label');
    const replayBtn = document.getElementById('replay-intro-btn');
    const crtFxBtn = document.getElementById('crt-fx-btn');
    const crtFxLabel = document.getElementById('crt-fx-label');
    const exitVeil = document.getElementById('crt-exit-veil');
    const portfolioRoot = document.getElementById('portfolio-root');

    if (!landing || !insertBtn) return;

    const audio = new ArcadeAudio();
    const shaderBg = new RetroShaderBg(shaderBgCanvas);
    const stageController = new StageController(audio);
    const galleryController = new ExperienceGalleryController(audio);
    const asciiEye = new AsciiEyeController();
    new RagestormController(audio);
    new MailBeamController(audio);

    // Copy email button inside hero with subtle blur-masked crossfade
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
        let resetTimer = null;
        let swapTimer = null;
        const emailAddr = 'Thenotzedbutzed@gmail.com';
        const content = btn.querySelector('[data-copy-content]');
        const label = btn.querySelector('[data-copy-label]');
        const icon = btn.querySelector('i');

        function swapState(copied) {
            content?.classList.add('is-swapping');
            window.clearTimeout(swapTimer);
            swapTimer = window.setTimeout(() => {
                if (copied) {
                    btn.setAttribute('data-copied', 'true');
                    if (label) label.textContent = 'Copied to clipboard';
                    if (icon) icon.className = 'fas fa-check';
                } else {
                    btn.removeAttribute('data-copied');
                    if (label) label.textContent = emailAddr;
                    if (icon) icon.className = 'far fa-copy';
                }
                content?.classList.remove('is-swapping');
            }, 90);
        }

        btn.addEventListener('click', async () => {
            if (!btn.style.minWidth) {
                btn.style.minWidth = `${btn.offsetWidth}px`;
            }
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(emailAddr);
                }
            } catch (_) {
                // Clipboard unavailable in restricted context
            }
            audio.playMenuHover();
            swapState(true);
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => swapState(false), 1800);
        });
    });

    /* ------------------------------------------------------------------
       Zero-Layout-Shift Hero Name Typewriter
       ------------------------------------------------------------------ */
    const heroNameTypedEl = document.getElementById('hero-name-typed');
    const heroNameCaretEl = document.getElementById('hero-name-caret');
    const HERO_NAME_TEXT = heroNameTypedEl?.textContent?.trim() || 'Josef Zedril Duran';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let typeTimers = [];

    function clearTypeTimers() {
        typeTimers.forEach((id) => window.clearTimeout(id));
        typeTimers = [];
    }

    function resetHeroTypewriter() {
        clearTypeTimers();
        if (!heroNameTypedEl) return;
        if (prefersReducedMotion) {
            heroNameTypedEl.textContent = HERO_NAME_TEXT;
            heroNameCaretEl?.classList.remove('is-typing', 'is-settling', 'is-done');
            return;
        }
        heroNameTypedEl.textContent = '';
        heroNameCaretEl?.classList.remove('is-typing', 'is-settling', 'is-done');
    }

    function playHeroTypewriter(initialDelay = 220) {
        clearTypeTimers();
        if (!heroNameTypedEl) return;

        if (prefersReducedMotion) {
            heroNameTypedEl.textContent = HERO_NAME_TEXT;
            heroNameCaretEl?.classList.remove('is-typing', 'is-settling');
            heroNameCaretEl?.classList.add('is-done');
            return;
        }

        heroNameTypedEl.textContent = '';
        heroNameCaretEl?.classList.remove('is-settling', 'is-done');
        heroNameCaretEl?.classList.add('is-typing');

        let cursor = 0;

        const typeForward = () => {
            if (!entered) return;
            if (document.hidden) {
                typeTimers.push(window.setTimeout(typeForward, 400));
                return;
            }
            heroNameCaretEl?.classList.remove('is-settling');
            heroNameCaretEl?.classList.add('is-typing');

            cursor += 1;
            heroNameTypedEl.textContent = HERO_NAME_TEXT.slice(0, cursor);

            if (cursor < HERO_NAME_TEXT.length) {
                const ch = HERO_NAME_TEXT[cursor - 1];
                const delay = ch === ' ' ? 120 : 74 + ((cursor * 17) % 18);
                typeTimers.push(window.setTimeout(typeForward, delay));
            } else {
                heroNameCaretEl?.classList.remove('is-typing');
                heroNameCaretEl?.classList.add('is-settling');
                typeTimers.push(window.setTimeout(eraseBackward, 3600));
            }
        };

        const eraseBackward = () => {
            if (!entered) return;
            if (document.hidden) {
                typeTimers.push(window.setTimeout(eraseBackward, 400));
                return;
            }
            heroNameCaretEl?.classList.remove('is-settling');
            heroNameCaretEl?.classList.add('is-typing');

            cursor -= 1;
            heroNameTypedEl.textContent = HERO_NAME_TEXT.slice(0, Math.max(0, cursor));

            if (cursor > 0) {
                typeTimers.push(window.setTimeout(eraseBackward, 38));
            } else {
                heroNameCaretEl?.classList.remove('is-typing');
                heroNameCaretEl?.classList.add('is-settling');
                typeTimers.push(window.setTimeout(typeForward, 460));
            }
        };

        typeTimers.push(window.setTimeout(typeForward, initialDelay));
    }

    resetHeroTypewriter();

    let cabinet = null;
    let entered = false;
    let fadeTimer = null;

    function updateSfxUi() {
        if (!sfxBtn || !sfxLabel) return;
        sfxBtn.classList.toggle('is-muted', audio.muted);
        sfxBtn.setAttribute('aria-pressed', String(!audio.muted));
        sfxLabel.textContent = audio.muted ? 'SFX OFF' : 'SFX ON';
    }

    function updateCrtFxUi() {
        if (!crtFxBtn || !crtFxLabel) return;
        crtFxLabel.textContent = `CRT: ${shaderBg.mode}`;
    }

    function finishEnterPortfolio(immediate = false) {
        if (entered) return;
        entered = true;

        window.clearTimeout(fadeTimer);
        cabinet?.setPaused(true);

        body.classList.remove('arcade-locked');
        body.classList.add('arcade-revealing', 'hero-entered');
        landing.classList.remove('state-running');

        if (immediate) {
            body.classList.remove('arcade-revealing');
            landing.classList.add('is-hidden');
            landing.classList.remove('is-fading-out');
            exitVeil?.classList.remove('is-active');
            playHeroTypewriter(220);
        } else {
            landing.classList.add('is-fading-out');
            exitVeil?.classList.add('is-active');
            playHeroTypewriter(580);

            window.setTimeout(() => {
                exitVeil?.classList.remove('is-active');
            }, 180);

            fadeTimer = window.setTimeout(() => {
                if (entered) {
                    landing.classList.add('is-hidden');
                    body.classList.remove('arcade-revealing');
                }
            }, 720);
        }

        if (portfolioRoot) {
            portfolioRoot.setAttribute('tabindex', '-1');
            portfolioRoot.focus({ preventScroll: true });
        }

        asciiEye.arm();
    }

    function startCabinetSequence() {
        if (entered) return;
        audio.ensureContext();

        if (cabinet) {
            const started = cabinet.startSequence();
            if (!started) return;
            insertBtn.disabled = true;
            landing.classList.add('state-running');
        } else {
            // Non-WebGL fallback: play coin chime & transition cleanly
            insertBtn.disabled = true;
            insertBtnLabel.textContent = 'BOOTING...';
            audio.playCoinInsert();
            window.setTimeout(() => finishEnterPortfolio(false), 550);
        }
    }

    function replayCabinetIntro() {
        window.clearTimeout(fadeTimer);
        entered = false;
        stageController.close(true);
        galleryController.close(true, true);
        resetHeroTypewriter();

        window.scrollTo({ top: 0, behavior: 'instant' });
        if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        body.classList.remove('arcade-revealing', 'hero-entered');
        body.classList.add('arcade-locked');

        landing.classList.remove('is-hidden', 'is-fading-out', 'state-running');
        insertBtn.disabled = false;
        insertBtnLabel.textContent = 'INSERT COIN';

        cabinet?.reset();
        insertBtn.focus();
    }

    // Initialize Three.js 3D Cabinet
    if (canvas3d) {
        try {
            cabinet = new ArcadeCabinet3D(canvas3d, {
                onStateChange: (state) => {
                    if (state === 'COIN_DROP') insertBtnLabel.textContent = 'COIN INSERTED';
                    else if (state === 'CRT_POWER_ON') insertBtnLabel.textContent = 'CRT WARM-UP...';
                    else if (state === 'BIOS_BOOT') insertBtnLabel.textContent = 'LOADING ROM...';
                    else if (state === 'ZOOM_IN') insertBtnLabel.textContent = 'ENTERING...';
                    else if (state === 'IDLE') insertBtnLabel.textContent = 'INSERT COIN';
                },
                onCoinStart: () => {
                    insertBtn.disabled = true;
                    landing.classList.add('state-running');
                },
                onCoinAccepted: () => audio.playCoinInsert(),
                onCrtPowerOn: () => audio.playCrtPowerOn(),
                onBiosTick: (idx) => audio.playBiosTick(idx),
                onBiosReady: () => audio.playReadyFanfare(),
                onZoomStart: () => {
                    audio.playZoomWhoosh();
                    window.setTimeout(() => {
                        if (!entered) {
                            body.classList.remove('arcade-locked');
                            body.classList.add('arcade-revealing');
                            landing.classList.add('is-fading-out');
                            exitVeil?.classList.add('is-active');
                        }
                    }, 620);
                },
                onComplete: () => finishEnterPortfolio(false)
            });
        } catch (err) {
            console.warn('3D WebGL initialization failed, using fallback:', err);
            if (fallbackNotice) fallbackNotice.hidden = false;
        }
    }

    // Wire UI Controls
    updateSfxUi();
    updateCrtFxUi();

    insertBtn.addEventListener('click', startCabinetSequence);

    skipBtn?.addEventListener('click', () => finishEnterPortfolio(false));

    sfxBtn?.addEventListener('click', () => {
        audio.toggleMute();
        updateSfxUi();
        if (!audio.muted) {
            audio.playBiosTick(2);
        }
    });

    crtFxBtn?.addEventListener('click', () => {
        shaderBg.cycleMode();
        updateCrtFxUi();
        audio.playBiosTick(1);
    });

    replayBtn?.addEventListener('click', replayCabinetIntro);

    document.addEventListener('keydown', (e) => {
        if (entered) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            finishEnterPortfolio(false);
            return;
        }

        if (cabinet?.state === 'IDLE' && (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'c')) {
            if (document.activeElement === skipBtn || document.activeElement === sfxBtn) {
                return;
            }
            e.preventDefault();
            startCabinetSequence();
        }
    });

    // Bypass landing automatically on direct deep-link section hashes
    const knownHashes = new Set(['#about', '#projects', '#skills', '#trophies', '#contact', '#skip']);
    if (knownHashes.has(window.location.hash.toLowerCase())) {
        finishEnterPortfolio(true);
    } else {
        body.classList.add('arcade-locked');
    }
});
