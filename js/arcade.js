import { RetroShaderBg } from './shaders8bit.js?v=11';
import { StageController } from './stages.js?v=20';
import { MailBeamController } from './mailbeam.js?v=6';
import { ExperienceGalleryController } from './gallery.js?v=5';
import { AsciiEyeController } from './asciieye.js?v=6';
import { RagestormController } from './ragestorm.js?v=11';

/* ======================================================================
   Main Portfolio & Optical PVM Startup Orchestrator
   ====================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const landing = document.getElementById('arcade-landing');
    const shaderBgCanvas = document.getElementById('retro-shader-bg');
    const skipBtn = document.getElementById('skip-intro-btn');
    const replayBtn = document.getElementById('replay-intro-btn');
    const crtFxBtn = document.getElementById('crt-fx-btn');
    const crtFxLabel = document.getElementById('crt-fx-label');
    const mastheadProgress = document.getElementById('masthead-progress');
    const portfolioRoot = document.getElementById('portfolio-root');

    const shaderBg = new RetroShaderBg(shaderBgCanvas);
    const stageController = new StageController(null);
    const galleryController = new ExperienceGalleryController(null);
    const asciiEye = new AsciiEyeController();
    new RagestormController(null);
    new MailBeamController(null);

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
            swapState(true);
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => swapState(false), 1800);
        });
    });

    let scrollMax = 1;
    let entered = false;
    let pvmTimers = [];

    function clearPvmTimers() {
        pvmTimers.forEach((id) => window.clearTimeout(id));
        pvmTimers = [];
    }

    function schedulePvm(fn, ms) {
        pvmTimers.push(window.setTimeout(fn, ms));
    }

    function measureScrollMax() {
        scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function updateMastheadProgress() {
        if (!mastheadProgress) return;
        const ratio = Math.min(1, Math.max(0, window.scrollY / scrollMax));
        mastheadProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    function updateCrtFxUi() {
        if (!crtFxBtn || !crtFxLabel) return;
        const mode = shaderBg.mode || 'LOW';
        crtFxLabel.textContent = mode.charAt(0) + mode.slice(1).toLowerCase();
    }

    function revealPortfolio(immediate = false) {
        if (entered) return;
        entered = true;

        body.classList.remove('arcade-locked');
        body.classList.add('hero-entered');

        if (immediate && landing) {
            clearPvmTimers();
            landing.classList.remove('is-spot', 'is-line');
            landing.classList.add('is-opening', 'is-settled', 'is-done', 'is-hidden');
        }

        if (portfolioRoot) {
            portfolioRoot.setAttribute('tabindex', '-1');
            portfolioRoot.focus({ preventScroll: true });
        }

        measureScrollMax();
        updateMastheadProgress();
        asciiEye.arm();
    }

    function playPvmIntro() {
        if (!landing) {
            revealPortfolio(true);
            return;
        }

        clearPvmTimers();
        entered = false;

        body.classList.remove('hero-entered');
        body.classList.add('arcade-locked');

        landing.classList.remove('is-hidden', 'is-spot', 'is-line', 'is-opening', 'is-settled', 'is-done');
        // Force reflow so replay restarts transitions cleanly from frame 0
        void landing.offsetWidth;

        schedulePvm(() => {
            landing.classList.add('is-spot');
        }, 160);

        schedulePvm(() => {
            landing.classList.remove('is-spot');
            landing.classList.add('is-line');
        }, 340);

        schedulePvm(() => {
            landing.classList.add('is-opening');
            revealPortfolio(false);
        }, 620);

        schedulePvm(() => {
            landing.classList.add('is-settled');
        }, 980);

        schedulePvm(() => {
            landing.classList.add('is-done');
        }, 1450);

        schedulePvm(() => {
            if (entered) landing.classList.add('is-hidden');
        }, 1900);
    }

    function replayPvmIntro() {
        stageController.close(true);
        galleryController.close(true, true);

        window.scrollTo({ top: 0, behavior: 'instant' });
        if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        playPvmIntro();
    }

    updateCrtFxUi();
    measureScrollMax();
    updateMastheadProgress();

    window.addEventListener('scroll', updateMastheadProgress, { passive: true });
    window.addEventListener(
        'resize',
        () => {
            measureScrollMax();
            updateMastheadProgress();
        },
        { passive: true }
    );

    skipBtn?.addEventListener('click', () => revealPortfolio(true));

    crtFxBtn?.addEventListener('click', () => {
        shaderBg.cycleMode();
        updateCrtFxUi();
    });

    replayBtn?.addEventListener('click', replayPvmIntro);

    document.addEventListener('keydown', (e) => {
        if (entered) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            revealPortfolio(true);
        }
    });

    // Bypass intro on direct deep-link section hashes; otherwise auto-play PVM Warmup
    const knownHashes = new Set(['#about', '#projects', '#skills', '#trophies', '#contact', '#skip']);
    if (knownHashes.has(window.location.hash.toLowerCase())) {
        revealPortfolio(true);
    } else {
        playPvmIntro();
    }
});
