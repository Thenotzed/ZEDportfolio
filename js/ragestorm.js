/* ==========================================================================
   "ragestorm" Secret Keyboard Easter Egg (js/ragestorm.js)
   Typing "ragestorm" triggers 1 of 3 random outcomes:
     0: Overlay typing "ragestorm huh? how about we play later?"
     1: Overlay typing "ragestorm... thats a name i havent heard in years"
     2: Secret Tree Room with clickable color-coded ASCII crimson tree
        -> "Well, there is a man behind the tree."
        -> "He hands something to you." -> Yes / No
           - Yes: "You received an Egg."
           - No : Weird flashy CRT glitch sequence -> restarts website
   ========================================================================== */

const SECRET_WORD = 'ragestorm';
const TREE_BGM_SRC = 'assets/audio/tree-theme.mp3';
const TREE_CHANCE = 0.25; // 1 in 4 chance to unlock the Secret Tree Room

const TEXT_OUTCOMES = [
    'ragestorm huh? how about we play later?',
    'ragestorm... thats a name i havent heard in years'
];

// Miniature ASCII multiverse fragments that multiply across the screen on receiving the Egg
const MULTIVERSE_ASCII_SHAPES = [
    {
        kind: 'tree',
        art: '   ███\n ███████\n  ▓▓██▓\n    █\n  █████'
    },
    {
        kind: 'egg',
        art: '  .-.\n ( @ )\n  \'-\''
    },
    {
        kind: 'egg-glow',
        art: '  .-.\n (   )\n  \'-\''
    },
    {
        kind: 'eye',
        art: ' .-~-.\n< (@) >\n \'-_-\''
    },
    {
        kind: 'rift',
        art: '╔═══════╗\n║ RIFT  ║\n╚═══════╝'
    },
    {
        kind: 'tree-tall',
        art: '  ▄███▄\n ███████\n  ▀▓█▓▀\n   ▐█▌\n  ▀▀▀▀▀'
    }
];

const MULTIVERSE_TINTS = ['amber', 'crimson', 'cyan', 'magenta', 'ivory'];

// Color-coded ASCII rendition of the crimson/magenta tree on the purple stepped clearing
// Legend: R = crimson canopy, M = magenta foliage, T = dark gnarled trunk/roots, P = purple clearing
const TREE_ROWS = [
    '                 RRRRR                  ',
    '              RRRRRRRRRR                ',
    '          RRRRRRRRRRRRRRRRR             ',
    '         PPRRRRMMRRRRRRRRRR             ',
    '      RRRRRRMMMRRRRRRRRRRRRRRR          ',
    '      PPPMMMMRMRRRRRRRRRRRRRRR          ',
    '    PPPPPMMMMMMRRRRRRRRRRRMMMMMP        ',
    '    PPPPPMMMMMRRRRRRRRRRRMMMMMMP        ',
    '    PPPPPPPRRRRRMMMRMMMMMMMMMPPP        ',
    '    PPPPPPPRRRRRPMMMMMMMMMPPPPPP        ',
    '    PPPPPPPPPPRRRPPTTPPPPPPPPPPP        ',
    '    PPPPPPPPPPPPPPTTPPTTPPPPPPPP        ',
    '    PPPPPPPPPPPTTTTTTPPPPPPPPPPP        ',
    '    PPPPPPPPPPTTTTPPPPPPPPPPPPPP        ',
    '    PPPPPPPPPTTTTTPPPPPPPPPPPPPP        ',
    '    PPPPPPTTTTTTTTTTPPPPPPPPPPPP        ',
    '    PPPPPPPPPPPPPPPPPPPPPPPPPPPP        ',
    '    PPPPPPPPPPPPPPPPPPPPPPPPPPPP        ',
    '         PPPPPPPPPPPPPPPPPP             ',
    '         PPPPPPPPPPPPPPPPPP             ',
    '         PPPPPPPPPPPPPPPPPP             ',
    '              PPPPPPPP                  ',
    '              PPPPPPPP                  ',
    '              PPPPPPPP                  ',
    '              PPPPPPPP                  ',
    '              PPPPPPPP                  '
];

const CHAR_MAP = {
    R: { cls: 'rs-crimson', ch: '█' },
    M: { cls: 'rs-magenta', ch: '▓' },
    T: { cls: 'rs-trunk', ch: '█' },
    P: { cls: 'rs-ground', ch: '█' }
};

function buildAsciiTreeHtml() {
    return TREE_ROWS.map((row, rowIdx) => {
        let out = '';
        let runCls = null;
        let runText = '';
        const isCanopyRow = rowIdx <= 10;

        const flush = () => {
            if (!runText) return;
            if (runCls) {
                out += `<span class="${runCls}">${runText}</span>`;
            } else {
                out += runText;
            }
            runText = '';
            runCls = null;
        };

        for (let i = 0; i < row.length; i++) {
            const code = row[i];
            const spec = CHAR_MAP[code];
            const cls = spec ? spec.cls : null;
            const ch = spec ? spec.ch : ' ';
            const leftCode = i > 0 ? row[i - 1] : ' ';
            const rightCode = i < row.length - 1 ? row[i + 1] : ' ';
            const isFoliageEdge =
                isCanopyRow &&
                (code === 'R' || code === 'M') &&
                (leftCode !== code || rightCode !== code || rowIdx <= 2 || ((i * 5 + rowIdx * 3) % 7 === 0));

            if (isFoliageEdge) {
                flush();
                out += `<span class="${cls} rs-leaf-flutter" data-base="${ch}">${ch}</span>`;
                continue;
            }

            if (cls !== runCls) {
                flush();
                runCls = cls;
            }
            runText += ch;
        }
        flush();

        if (isCanopyRow) {
            return `<span class="rs-canopy-row rs-canopy-row--${rowIdx % 3}">${out}</span>`;
        }
        return out;
    }).join('\n');
}

export class RagestormController {
    constructor(audio) {
        this.audio = audio;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.overlayEl = document.getElementById('ragestorm-overlay');
        this.closeBtn = document.getElementById('ragestorm-close');
        this.rerollBtn = document.getElementById('ragestorm-reroll');
        this.mobileTriggerBtn = document.getElementById('ragestorm-mobile-trigger');
        this.quoteWrapEl = document.getElementById('ragestorm-quote-wrap');
        this.quoteTextEl = document.getElementById('ragestorm-quote-text');
        this.secretHintEl = document.getElementById('ragestorm-secret-hint');
        this.quoteHintEl = document.getElementById('ragestorm-quote-hint');

        this.multiverseEl = document.getElementById('ragestorm-multiverse');
        this.multiverseNodesEl = document.getElementById('ragestorm-multiverse-nodes');
        this.eggBubbleEl = document.getElementById('ragestorm-egg-bubble');

        this.treeRoomEl = document.getElementById('ragestorm-tree-room');
        this.treeBtn = document.getElementById('ragestorm-tree-btn');
        this.treeArtEl = document.getElementById('ragestorm-tree-art');
        this.treePromptEl = document.getElementById('ragestorm-tree-prompt');

        this.dialogBoxEl = document.getElementById('ragestorm-dialogue');
        this.dialogTextEl = document.getElementById('ragestorm-dialogue-text');
        this.dialogNextEl = document.getElementById('ragestorm-dialogue-next');
        this.choicesEl = document.getElementById('ragestorm-choices');
        this.yesBtn = document.getElementById('ragestorm-yes');
        this.noBtn = document.getElementById('ragestorm-no');
        this.eggArtEl = document.getElementById('ragestorm-egg-art');
        this.glitchVeilEl = document.getElementById('ragestorm-glitch-veil');
        this.bgmAudio = new Audio(TREE_BGM_SRC);
        this.bgmAudio.loop = true;
        this.bgmAudio.preload = 'auto';
        this.bgmAudio.volume = 0.58;

        this.keyBuffer = '';
        this.isOpen = false;
        this.isRebooting = false;
        this.lastOutcome = -1;
        this.mode = null; // 'quote' | 'tree'
        this.treeStep = 0; // 0: waiting click on tree, 1: man behind tree, 2: hands something + yes/no, 3: egg
        this.isTyping = false;
        this.fullCurrentText = '';
        this.typeTimers = [];
        this.leafTimer = null;
        this.leafTick = 0;
        this.leafSpans = [];
        this.scrambleTimer = null;
        this.multiverseTimers = [];
        this.multiverseRafId = null;
        this.multiverseEntities = [];
        this.multiverseLastTime = 0;

        if (!this.overlayEl) return;
        if (this.treeArtEl) {
            this.treeArtEl.innerHTML = buildAsciiTreeHtml();
            this.leafSpans = Array.from(this.treeArtEl.querySelectorAll('.rs-leaf-flutter'));
        }

        this._bindEvents();
        // Dev/testing helper: triggerRagestorm(0 | 1 | 2)
        window.triggerRagestorm = (forcedIndex) => this.open(forcedIndex);
    }

    _clearTimers() {
        this.typeTimers.forEach((id) => window.clearTimeout(id));
        this.typeTimers = [];
        this.isTyping = false;
    }

    _bindEvents() {
        // Global keystroke detector for "ragestorm"
        document.addEventListener('keydown', (e) => {
            if (this.isRebooting) return;

            if (this.isOpen) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    this.close();
                    return;
                }

                if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) {
                    e.preventDefault();
                    this.audio?.playMenuHover?.();
                    this.open();
                    return;
                }

                if (this.mode === 'quote' && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    if (this.isTyping) {
                        this._finishTypingImmediate(this.quoteTextEl);
                        this.secretHintEl?.classList.add('is-visible');
                        this.quoteHintEl?.classList.add('is-visible');
                    } else {
                        this.close();
                    }
                    return;
                }

                if (this.mode === 'tree') {
                    if (this.treeStep === 2 && !this.isTyping && !this.choicesEl.hidden) {
                        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                            e.preventDefault();
                            const focusedYes = document.activeElement === this.yesBtn;
                            (focusedYes ? this.noBtn : this.yesBtn)?.focus();
                            this.audio?.playMenuHover?.();
                        }
                        return;
                    }
                    if (e.key === 'Enter' || e.key === ' ') {
                        if (document.activeElement === this.yesBtn || document.activeElement === this.noBtn) {
                            return;
                        }
                        e.preventDefault();
                        this._advanceTreeDialogue();
                    }
                }
                return;
            }

            // Ignore when typing into inputs or using shortcuts
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.target && (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable)) {
                return;
            }
            if (e.key.length !== 1 || !/[a-z]/i.test(e.key)) return;

            this.keyBuffer = (this.keyBuffer + e.key.toLowerCase()).slice(-SECRET_WORD.length);
            if (this.keyBuffer === SECRET_WORD) {
                this.keyBuffer = '';
                this.open();
            }
        });

        this.closeBtn?.addEventListener('click', () => {
            if (!this.isRebooting) this.close();
        });

        this.rerollBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.isRebooting) return;
            this.audio?.playMenuHover?.();
            this.open();
        });

        this.mobileTriggerBtn?.addEventListener('click', () => {
            if (!this.isRebooting && !this.isOpen) this.open();
        });

        this.quoteWrapEl?.addEventListener('click', () => {
            if (!this.isOpen || this.mode !== 'quote') return;
            if (this.isTyping) {
                this._finishTypingImmediate(this.quoteTextEl);
                this.secretHintEl?.classList.add('is-visible');
                this.quoteHintEl?.classList.add('is-visible');
            } else {
                this.close();
            }
        });

        this.treeBtn?.addEventListener('click', () => {
            if (!this.isOpen || this.mode !== 'tree' || this.isRebooting) return;
            if (this.treeStep === 0) {
                this._startTreeDialogue();
            } else {
                this._advanceTreeDialogue();
            }
        });

        this.dialogBoxEl?.addEventListener('click', (e) => {
            if (!this.isOpen || this.mode !== 'tree' || this.isRebooting) return;
            if (e.target.closest('button')) return;
            this._advanceTreeDialogue();
        });

        this.yesBtn?.addEventListener('click', () => this._chooseYes());
        this.noBtn?.addEventListener('click', () => this._chooseNo());
    }

    _pickOutcome(forcedIndex) {
        if (typeof forcedIndex === 'number' && forcedIndex >= 0 && forcedIndex <= 2) {
            this.lastOutcome = forcedIndex;
            return forcedIndex;
        }
        // 1 in 4 chance (25%) to unlock the Secret Tree Room
        if (Math.random() < TREE_CHANCE) {
            this.lastOutcome = 2;
            return 2;
        }
        // Otherwise alternate between Quote 0 and Quote 1
        let quoteIdx;
        if (this.lastOutcome === 0) quoteIdx = 1;
        else if (this.lastOutcome === 1) quoteIdx = 0;
        else quoteIdx = Math.random() < 0.5 ? 0 : 1;

        this.lastOutcome = quoteIdx;
        return quoteIdx;
    }

    _typeInto(el, text, onDone, speedMs = 42) {
        this._clearTimers();
        this.fullCurrentText = text;
        if (!el) {
            onDone?.();
            return;
        }

        el.textContent = '';
        this.isTyping = true;
        let i = 0;

        const step = () => {
            if (!this.isOpen) return;
            i += 1;
            el.textContent = text.slice(0, i);
            const ch = text[i - 1];
            if (ch !== ' ' && i % 2 === 1) {
                this.audio?.playBiosTick?.(i % 4);
            }
            if (i < text.length) {
                const pause = ch === '.' || ch === '?' ? 220 : ch === ',' ? 120 : speedMs;
                this.typeTimers.push(window.setTimeout(step, pause));
            } else {
                this.isTyping = false;
                onDone?.();
            }
        };

        this.typeTimers.push(window.setTimeout(step, 120));
    }

    _finishTypingImmediate(el) {
        this._clearTimers();
        if (el) el.textContent = this.fullCurrentText;
    }

    _startLeafBreeze() {
        this._stopLeafBreeze();
        if (!this.treeArtEl || this.leafSpans.length === 0) return;
        const rustleGlyphs = ['█', '▓', '▒'];
        this.leafTimer = window.setInterval(() => {
            if (!this.isOpen || this.mode !== 'tree' || document.hidden) return;
            this.leafTick += 1;
            const total = this.leafSpans.length;
            for (let i = 0; i < total; i++) {
                const span = this.leafSpans[i];
                const phase = (i * 5 + this.leafTick) % 11;
                if (phase === 0) {
                    span.textContent = rustleGlyphs[(this.leafTick + i) % rustleGlyphs.length];
                } else if (phase === 3) {
                    span.textContent = span.dataset.base || '█';
                }
            }
        }, 320);
    }

    _stopLeafBreeze() {
        if (this.leafTimer) {
            window.clearInterval(this.leafTimer);
            this.leafTimer = null;
        }
        if (this.leafSpans.length > 0) {
            this.leafSpans.forEach((span) => {
                span.textContent = span.dataset.base || '█';
            });
        }
    }

    _startTreeBgm() {
        if (!this.bgmAudio || this.audio?.muted) return;
        try {
            this.bgmAudio.currentTime = 0;
            const p = this.bgmAudio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {});
            }
        } catch (_) {
            // Ignore autoplay restriction errors
        }
    }

    _stopTreeBgm() {
        if (!this.bgmAudio) return;
        try {
            this.bgmAudio.pause();
            this.bgmAudio.currentTime = 0;
        } catch (_) {
            // Ignore
        }
    }

    open(forcedIndex) {
        if (this.isRebooting) return;
        this._clearTimers();
        this._stopTreeBgm();
        this._stopMultiverse();

        const outcome = this._pickOutcome(forcedIndex);
        this.isOpen = true;
        document.body.classList.add('stage-open');
        this.overlayEl.hidden = false;

        // Reset subviews
        this.quoteWrapEl.hidden = true;
        this.treeRoomEl.hidden = true;
        this.dialogBoxEl.hidden = true;
        this.choicesEl.hidden = true;
        if (this.eggArtEl) this.eggArtEl.hidden = true;
        this.secretHintEl?.classList.remove('is-visible');
        this.quoteHintEl?.classList.remove('is-visible');
        if (this.treePromptEl) this.treePromptEl.hidden = false;
        this.treeStep = 0;

        if (outcome === 0 || outcome === 1) {
            this.mode = 'quote';
            this.quoteWrapEl.hidden = false;
            window.requestAnimationFrame(() => this.overlayEl?.classList.add('is-open'));
            this._typeInto(this.quoteTextEl, TEXT_OUTCOMES[outcome], () => {
                this.secretHintEl?.classList.add('is-visible');
                this.quoteHintEl?.classList.add('is-visible');
            }, 46);
        } else {
            this.mode = 'tree';
            this.treeRoomEl.hidden = false;
            this._startTreeBgm();
            this._startLeafBreeze();
            window.requestAnimationFrame(() => this.overlayEl?.classList.add('is-open'));
            this.treeBtn?.focus({ preventScroll: true });
        }
    }

    _startTreeDialogue() {
        this.treeStep = 1;
        if (this.treePromptEl) this.treePromptEl.hidden = true;
        this.dialogBoxEl.hidden = false;
        this.choicesEl.hidden = true;
        if (this.dialogNextEl) this.dialogNextEl.hidden = true;
        this.audio?.playMenuHover?.();

        this._typeInto(this.dialogTextEl, '* Well, there is a man behind the tree.', () => {
            if (this.dialogNextEl) this.dialogNextEl.hidden = false;
        }, 38);
    }

    _advanceTreeDialogue() {
        if (this.treeStep === 0) {
            this._startTreeDialogue();
            return;
        }

        if (this.isTyping) {
            this._finishTypingImmediate(this.dialogTextEl);
            if (this.treeStep === 1 && this.dialogNextEl) {
                this.dialogNextEl.hidden = false;
            } else if (this.treeStep === 2) {
                this.choicesEl.hidden = false;
                this.yesBtn?.focus({ preventScroll: true });
            } else if (this.treeStep === 3 && this.dialogNextEl) {
                this.dialogNextEl.hidden = false;
            }
            return;
        }

        if (this.treeStep === 1) {
            this.treeStep = 2;
            if (this.dialogNextEl) this.dialogNextEl.hidden = true;
            this.choicesEl.hidden = true;
            this._typeInto(this.dialogTextEl, '* He hands something to you.', () => {
                this.choicesEl.hidden = false;
                this.yesBtn?.focus({ preventScroll: true });
            }, 38);
        } else if (this.treeStep === 3) {
            this.close();
        }
    }

    _playMultiverseAudio() {
        try {
            if (!this.audio || this.audio.muted) return;
            this.audio.ensureContext?.();
            const ctx = this.audio.ctx;
            if (!ctx) return;

            const now = ctx.currentTime;
            // Shimmering ascending multiverse chord cascade (C5 -> E5 -> G5 -> B5 -> D6 -> G6 -> C7)
            const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98, 2093.0];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
                const start = now + idx * 0.085;
                osc.frequency.setValueAtTime(freq, start);
                osc.frequency.exponentialRampToValueAtTime(freq * 1.015, start + 0.45);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.linearRampToValueAtTime(0.07, start + 0.025);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(start);
                osc.stop(start + 0.58);
            });
        } catch (_) {
            // Ignore audio errors
        }
    }

    _startMultiverse() {
        this._stopMultiverse();
        if (!this.multiverseEl || !this.multiverseNodesEl) return;

        this.multiverseEl.hidden = false;
        this.overlayEl?.classList.add('is-multiverse-open');
        void this.multiverseEl.offsetWidth;
        this.multiverseEl.classList.add('is-active');

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        this.multiverseEntities = [];

        // Spawn 46 ASCII multiverse entities + hyperspace speed streaks rushing left -> right
        const totalEntities = 46;
        for (let i = 0; i < totalEntities; i++) {
            const isStreak = i % 3 === 0;
            const tint = MULTIVERSE_TINTS[i % MULTIVERSE_TINTS.length];
            const depth = 0.42 + Math.random() * 1.18; // parallax depth layer
            const el = document.createElement('div');

            if (isStreak) {
                el.className = `rs-mv-streak rs-mv-node--${tint}`;
                el.textContent = '═'.repeat(6 + Math.floor(Math.random() * 14));
            } else {
                const shape = MULTIVERSE_ASCII_SHAPES[i % MULTIVERSE_ASCII_SHAPES.length];
                const universeNum = String(Math.floor(100 + Math.random() * 899));
                el.className = `rs-mv-node rs-mv-node--${tint}`;

                const label = document.createElement('span');
                label.className = 'rs-mv-tag';
                label.textContent = `U-${universeNum}`;

                const pre = document.createElement('pre');
                pre.className = 'rs-mv-art';
                pre.textContent = shape.art;

                el.appendChild(label);
                el.appendChild(pre);
            }

            this.multiverseNodesEl.appendChild(el);

            this.multiverseEntities.push({
                el,
                isStreak,
                depth,
                x: Math.random() * (vw + 360) - 180,
                baseY: 0.06 + Math.random() * 0.88, // normalized 0..1 screen height
                speed: (isStreak ? 760 : 390) * depth + Math.random() * 240,
                phase: Math.random() * Math.PI * 2,
                wobbleAmp: 6 + Math.random() * 18,
                baseScale: (isStreak ? 0.9 : 0.62) + depth * 0.42,
                spawnDelay: (i % 14) * 38
            });
        }

        this.multiverseStartTime = performance.now();
        this.multiverseLastTime = this.multiverseStartTime;
        this.multiverseRafId = window.requestAnimationFrame(this._tickMultiverse);
    }

    _tickMultiverse = (now) => {
        if (!this.isOpen || this.mode !== 'tree' || !this.multiverseEl?.classList.contains('is-active')) {
            this.multiverseRafId = null;
            return;
        }

        const dt = Math.min((now - this.multiverseLastTime) / 1000, 0.05);
        this.multiverseLastTime = now;
        const elapsed = now - this.multiverseStartTime;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cx = vw * 0.5;
        const cy = vh * 0.5;
        // Ramp warp speed smoothly up over the first 650ms for an explosive opening rush!
        const ramp = Math.min(1, elapsed / 650);
        const speedMult = 0.45 + 0.95 * ramp;

        for (let i = 0; i < this.multiverseEntities.length; i++) {
            const ent = this.multiverseEntities[i];
            if (elapsed < ent.spawnDelay) {
                ent.el.style.opacity = '0';
                continue;
            }

            // Rush rapidly left -> right across the viewport
            ent.x += ent.speed * speedMult * dt;
            if (ent.x > vw + 220) {
                ent.x = -200 - Math.random() * 140;
                ent.baseY = 0.06 + Math.random() * 0.88;
            }

            const rawY = ent.baseY * vh + Math.sin(elapsed * 0.0022 + ent.phase) * ent.wobbleAmp;

            // Fisheye lens distortion centered on the viewport
            const nx = (ent.x - cx) / Math.max(1, cx); // -1..1
            const ny = (rawY - cy) / Math.max(1, cy);  // -1..1
            const r2 = nx * nx + ny * ny;
            const centerProximity = Math.exp(-r2 * 2.1); // peaks strongly at center (fisheye bulge!)

            // Radial barrel curvature pushes outer bands outward in a fisheye arc
            const barrelY = cy + (rawY - cy) * (1 + 0.34 * centerProximity);
            const fisheyeScale = ent.baseScale * (0.72 + 1.28 * centerProximity);
            const stretchX = ent.isStreak
                ? fisheyeScale * (1.55 + 0.65 * centerProximity)
                : fisheyeScale * (1.06 + 0.22 * (1 - centerProximity));
            const stretchY = fisheyeScale;

            // Perspective wrap-around curvature (curved glass lens angle left -> center -> right)
            const rotY = nx * 46;
            const rotZ = nx * ny * 18;

            // Smooth fade-in at spawn and edges, blazing vivid through the fisheye center
            const entryFade = Math.min(1, (elapsed - ent.spawnDelay) / 260);
            const edgeFade = Math.max(0.18, 1 - Math.abs(nx) * 0.65);
            const opacity = entryFade * edgeFade * (ent.isStreak ? 0.58 : 0.88);

            ent.el.style.opacity = opacity.toFixed(3);
            ent.el.style.transform =
                `translate3d(${ent.x.toFixed(1)}px, ${barrelY.toFixed(1)}px, 0) ` +
                `translate(-50%, -50%) perspective(680px) ` +
                `rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) ` +
                `scale3d(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)}, 1)`;
        }

        this.multiverseRafId = window.requestAnimationFrame(this._tickMultiverse);
    };

    _stopMultiverse() {
        this.multiverseTimers.forEach((id) => window.clearTimeout(id));
        this.multiverseTimers = [];
        if (this.multiverseRafId) {
            window.cancelAnimationFrame(this.multiverseRafId);
            this.multiverseRafId = null;
        }
        this.multiverseEntities = [];
        this.overlayEl?.classList.remove('is-multiverse-open', 'is-egg-shake');
        if (this.eggBubbleEl) {
            this.eggBubbleEl.classList.remove('is-bursting');
            this.eggBubbleEl.hidden = true;
        }
        if (this.multiverseEl) {
            this.multiverseEl.classList.remove('is-active');
            this.multiverseEl.hidden = true;
        }
        if (this.multiverseNodesEl) {
            this.multiverseNodesEl.innerHTML = '';
        }
    }

    _chooseYes() {
        if (this.isRebooting) return;
        this.treeStep = 3;
        this.choicesEl.hidden = true;
        if (this.dialogNextEl) this.dialogNextEl.hidden = true;
        if (this.eggArtEl) this.eggArtEl.hidden = false;
        this.audio?.playReadyFanfare?.();
        this._playMultiverseAudio();
        this._triggerEggImpact();
        this._startMultiverse();

        this._typeInto(this.dialogTextEl, '* You received an Egg.', () => {
            if (this.dialogNextEl) {
                this.dialogNextEl.textContent = 'Click or press Enter to leave';
                this.dialogNextEl.hidden = false;
            }
        }, 44);
    }

    _triggerEggImpact() {
        if (this.overlayEl) {
            this.overlayEl.classList.remove('is-egg-shake');
            void this.overlayEl.offsetWidth;
            this.overlayEl.classList.add('is-egg-shake');
            const shakeTid = window.setTimeout(() => {
                this.overlayEl?.classList.remove('is-egg-shake');
            }, 800);
            this.multiverseTimers.push(shakeTid);
        }

        if (this.eggBubbleEl) {
            this.eggBubbleEl.hidden = false;
            this.eggBubbleEl.classList.remove('is-bursting');
            void this.eggBubbleEl.offsetWidth;
            this.eggBubbleEl.classList.add('is-bursting');
            const bubbleTid = window.setTimeout(() => {
                if (this.eggBubbleEl) {
                    this.eggBubbleEl.classList.remove('is-bursting');
                    this.eggBubbleEl.hidden = true;
                }
            }, 1240);
            this.multiverseTimers.push(bubbleTid);
        }
    }

    _playGlitchAudio() {
        try {
            if (!this.audio || this.audio.muted) return;
            this.audio.ensureContext?.();
            const ctx = this.audio.ctx;
            if (!ctx) return;

            const now = ctx.currentTime;
            const freqs = [960, 190, 710, 130, 520, 92, 62];
            freqs.forEach((f, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
                osc.frequency.setValueAtTime(f, now + idx * 0.11);
                osc.frequency.exponentialRampToValueAtTime(Math.max(32, f * 0.42), now + idx * 0.11 + 0.1);
                gain.gain.setValueAtTime(0.065, now + idx * 0.11);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.115);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.11);
                osc.stop(now + idx * 0.11 + 0.12);
            });

            // Low CRT power-down thump as cathode collapses
            const thump = ctx.createOscillator();
            const thumpGain = ctx.createGain();
            thump.type = 'sine';
            thump.frequency.setValueAtTime(140, now + 0.85);
            thump.frequency.exponentialRampToValueAtTime(28, now + 1.38);
            thumpGain.gain.setValueAtTime(0.11, now + 0.85);
            thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.42);
            thump.connect(thumpGain);
            thumpGain.connect(ctx.destination);
            thump.start(now + 0.85);
            thump.stop(now + 1.44);
        } catch (_) {
            // Ignore audio errors
        }
    }

    _chooseNo() {
        if (this.isRebooting) return;
        this.isRebooting = true;
        this._clearTimers();
        this._stopTreeBgm();
        this._stopLeafBreeze();
        this.choicesEl.hidden = true;
        if (this.closeBtn) this.closeBtn.hidden = true;
        if (this.rerollBtn) this.rerollBtn.hidden = true;
        if (this.dialogNextEl) this.dialogNextEl.hidden = true;
        this._playGlitchAudio();

        const glitchedLines = [
            '* ERR://REFUSED_EGG // 0xDEAD',
            '* █▓▒░ SIGNAL LOST ░▒▓█',
            '* RECALIBRATING TIMELINE...',
            '* !! MEMORY PARITY FAULT !!',
            '* ░░ DISCHARGING CATHODE ░░'
        ];
        let scrambleIdx = 0;
        if (this.dialogTextEl) {
            this.dialogTextEl.textContent = glitchedLines[0];
        }
        window.clearInterval(this.scrambleTimer);
        this.scrambleTimer = window.setInterval(() => {
            scrambleIdx += 1;
            if (this.dialogTextEl) {
                this.dialogTextEl.textContent = glitchedLines[scrambleIdx % glitchedLines.length];
            }
        }, 70);

        window.setTimeout(() => {
            window.clearInterval(this.scrambleTimer);
            this.scrambleTimer = null;
        }, 850);

        if (this.glitchVeilEl) {
            this.glitchVeilEl.hidden = false;
            this.glitchVeilEl.classList.remove('is-rebooting');
            // Force layout reflow so CSS animations are guaranteed to start cleanly
            void this.glitchVeilEl.offsetWidth;
            this.glitchVeilEl.classList.add('is-rebooting');
        }

        this.overlayEl.classList.remove('is-glitch-reboot');
        void this.overlayEl.offsetWidth;
        this.overlayEl.classList.add('is-glitch-reboot');
        document.body.classList.add('rs-body-glitch');

        window.setTimeout(() => {
            window.clearInterval(this.scrambleTimer);
            // Restart the website fresh at the 3D arcade intro
            window.location.replace(window.location.pathname);
        }, 1550);
    }

    close() {
        if (this.isRebooting) return;
        this._clearTimers();
        this._stopTreeBgm();
        this._stopLeafBreeze();
        this._stopMultiverse();
        this.isOpen = false;
        this.mode = null;
        this.treeStep = 0;
        if (this.dialogNextEl) this.dialogNextEl.textContent = '▼';
        document.body.classList.remove('stage-open');
        this.overlayEl?.classList.remove('is-open');
        window.setTimeout(() => {
            if (!this.isOpen && this.overlayEl) {
                this.overlayEl.hidden = true;
            }
        }, 200);
    }
}
