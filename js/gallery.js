/* ==========================================================================
   Experience Gallery Modal Controller (Apple-Design Fluid Carousel)
   - Physics-driven spring track with 1:1 Pointer Events drag & rubber-banding
   - Velocity handoff & Apple exponential-decay momentum projection
   - 4-second auto-scroll with compositor-only segmented progress bar
   - Pauses cleanly on drag, hover, hidden tab, or explicit user pause
   ========================================================================== */

export const EXPERIENCE_GALLERIES = {
    hackathon: {
        id: 'hackathon',
        code: '01',
        kicker: '3rd Place · Zero to Hero Launchpad Hackathon',
        title: 'Zero to Hero Hackathon',
        org: 'Crinkle Robotics & DEVCON Manila',
        slides: [
            {
                src: 'assets/certificates/zero-to-hero-awarding.jpg',
                label: '3rd Place Awarding Photo',
                caption: 'Zero to Hero Launchpad Hackathon 3rd Place podium awarding at Robinsons General Trias with Wavesparks, Crinkle Robotics, and DEVCON Manila.',
                externalUrl: 'assets/certificates/42.pdf',
                externalLabel: 'Open PDF'
            },
            {
                src: 'assets/certificates/zero-to-hero-certificate-excellence.jpg',
                label: 'Certificate of Excellence (3rd Place)',
                caption: 'Official Zero to Hero Certificate of Excellence awarded for achieving 3rd Place at Robinsons Place General Trias, recognizing creativity, technical skill, and teamwork in turning AI into a working web solution.',
                externalUrl: 'assets/certificates/zero-to-hero-certificate-excellence.jpg',
                externalLabel: 'Open Image'
            },
            {
                src: 'assets/certificates/Josef Zedril G. Duran.png',
                label: 'Certificate of Completion',
                caption: 'Official Zero to Hero — Launchpad: Dream, Design, Deploy Certificate of Completion recognizing excellence in building a human-centered AI web solution.',
                externalUrl: 'assets/certificates/42.pdf',
                externalLabel: 'Open PDF'
            },
            {
                src: 'assets/stages/agap-ai/sos-map.jpg',
                label: 'Family Map & SOS',
                caption: 'AGAP.AI interactive Leaflet family map with active SOS alert, 48-hour trails, and one-tap "I\'m safe" check-in.',
                externalUrl: 'https://agap-ai-sigma.vercel.app',
                externalLabel: 'Live Prototype'
            },
            {
                src: 'assets/stages/agap-ai/story-viewer.jpg',
                label: 'Story Viewer & AI Summary',
                caption: 'Full-screen check-in story viewer featuring privacy-filtered AI wellbeing summaries and Taglish captions.',
                externalUrl: 'https://github.com/Thenotzed/CRINKLE_ROBOTICS_GROUP_Z',
                externalLabel: 'View Repository'
            },
            {
                src: 'assets/stages/agap-ai/family-chat.jpg',
                label: 'Family Group Chat',
                caption: 'Messenger-style family circle chat connecting local and OFW family members with quick replies and voice notes.',
                externalUrl: 'https://agap-ai-sigma.vercel.app',
                externalLabel: 'Live Prototype'
            }
        ]
    },
    raite: {
        id: 'raite',
        code: '02',
        kicker: 'Competition · October 2, 2026',
        title: 'RAITE 2026 — Programming Challenge',
        org: 'PSITE Central Luzon · Pampanga State University',
        slides: [
            {
                src: 'assets/certificates/raite-2026-certificate.png',
                label: 'Certificate of Participation',
                caption: 'Official PSITE Central Luzon Certificate of Participation awarded for competing in the RAITE 2026 Programming Challenge.',
                externalUrl: 'assets/certificates/raite-2026-certificate.pdf',
                externalLabel: 'Open PDF'
            },
            {
                src: 'assets/certificates/raite-2026-photo.jpg',
                label: 'Competition Floor',
                caption: 'Representing Pampanga State University – Main Campus (College of Computing Studies) during the timed algorithmic contest.',
                externalUrl: 'assets/certificates/raite-2026-certificate.pdf',
                externalLabel: 'Open PDF'
            }
        ]
    },
    culayit: {
        id: 'culayit',
        code: '03',
        kicker: 'Certification · ICT Workforce Track',
        title: 'CULAYIT Caravan',
        org: 'Pampanga State University',
        slides: [
            {
                src: 'assets/certificates/culayit-qa.jpg',
                label: 'Open Forum & Q&A',
                caption: 'Engaging speakers during the CULAYIT Caravan open forum on software engineering and future-ready ICT careers.'
            },
            {
                src: 'assets/certificates/culayit-session.jpg',
                label: 'Pax Silica Tech Session',
                caption: 'Seminar session exploring semiconductors, AI hardware supply chains, and emerging technology ecosystems.'
            }
        ]
    }
};

const AUTO_INTERVAL_MS = 4000;
const DRAG_THRESHOLD_PX = 8;

// Apple exponential-decay momentum projection (WWDC 2018 Designing Fluid Interfaces)
function projectMomentum(velocityPxPerSec, decelerationRate = 0.996) {
    return (velocityPxPerSec / 1000) * decelerationRate / (1 - decelerationRate);
}

// Apple progressive boundary rubber-banding
function rubberband(overshoot, dimension, constant = 0.55) {
    if (dimension <= 0) return 0;
    return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

export class ExperienceGalleryController {
    constructor(audio) {
        this.audio = audio;
        this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
        this.prefersReducedMotion = this.reducedMotionQuery.matches;

        this.modalEl = document.getElementById('exp-gallery-modal');
        this.dialogEl = this.modalEl?.querySelector('.exp-gallery-dialog');
        this.kickerEl = document.getElementById('exp-gallery-kicker');
        this.titleEl = document.getElementById('exp-gallery-title');
        this.orgEl = document.getElementById('exp-gallery-org');
        this.countEl = document.getElementById('exp-gallery-count');
        this.progressEl = document.getElementById('exp-gallery-progress');
        this.stageEl = document.getElementById('exp-gallery-stage');
        this.trackEl = document.getElementById('exp-gallery-track');
        this.prevBtn = document.getElementById('exp-gallery-prev');
        this.nextBtn = document.getElementById('exp-gallery-next');
        this.playPauseBtn = document.getElementById('exp-gallery-autoplay');
        this.playPauseLabelEl = document.getElementById('exp-gallery-autoplay-label');
        this.closeBtn = document.getElementById('exp-gallery-close');
        this.slideLabelEl = document.getElementById('exp-gallery-slide-label');
        this.captionEl = document.getElementById('exp-gallery-caption');
        this.extLinkEl = document.getElementById('exp-gallery-ext-link');
        this.extLinkLabelEl = document.getElementById('exp-gallery-ext-label');
        this.thumbsEl = document.getElementById('exp-gallery-thumbs');

        this.triggers = Array.from(document.querySelectorAll('[data-gallery-id]'));
        this.cardTriggers = Array.from(document.querySelectorAll('[data-gallery-card]'));

        // State
        this.isOpen = false;
        this.activeGallery = null;
        this.activeIndex = 0;
        this.lastTriggerEl = null;

        // Spring & layout state
        this.stageWidth = 0;
        this.trackX = 0;
        this.targetX = 0;
        this.velocity = 0;
        this.springDampingRatio = 1.0;
        this.springResponse = 0.36;
        this.isSpringRunning = false;
        this.lastFrameTime = 0;
        this.rafId = null;

        // Pointer drag state
        this.pointerId = null;
        this.pointerDownX = 0;
        this.pointerDownY = 0;
        this.dragStartTrackX = 0;
        this.isDragging = false;
        this.dragAxisLocked = null;
        this.pointerSamples = [];

        // Auto-scroll state (4 seconds)
        this.userPaused = false;
        this.isHoveringStage = false;
        this.isTabHidden = document.hidden;
        this.autoElapsedMs = 0;
        this.progressFills = [];

        // Visibility timers
        this.closeTimer = null;
        this.openRaf = null;

        if (!this.modalEl || (this.triggers.length === 0 && this.cardTriggers.length === 0)) return;
        this._bindEvents();
    }

    _clearVisibilityTimers() {
        window.clearTimeout(this.closeTimer);
        if (this.openRaf) {
            window.cancelAnimationFrame(this.openRaf);
            this.openRaf = null;
        }
    }

    _startLoop() {
        if (this.rafId !== null) return;
        this.lastFrameTime = performance.now();
        this.rafId = window.requestAnimationFrame(this._tick);
    }

    _stopLoop() {
        if (this.rafId !== null) {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    _canAutoAdvance() {
        return (
            this.isOpen &&
            !!this.activeGallery &&
            this.activeGallery.slides.length > 1 &&
            !this.isDragging &&
            !this.isTabHidden
        );
    }

    _tick = (now) => {
        if (!this.isOpen) {
            this.rafId = null;
            return;
        }

        const dtMs = Math.min(now - this.lastFrameTime, 48);
        const dt = dtMs / 1000;
        this.lastFrameTime = now;

        // 1. Physics spring integration for horizontal slide track
        if (this.isSpringRunning && !this.isDragging) {
            const omega = (2 * Math.PI) / this.springResponse;
            const stiffness = omega * omega;
            const damping = 2 * this.springDampingRatio * omega;
            const displacement = this.trackX - this.targetX;
            const accel = -stiffness * displacement - damping * this.velocity;

            this.velocity += accel * dt;
            this.trackX += this.velocity * dt;

            if (Math.abs(this.trackX - this.targetX) < 0.35 && Math.abs(this.velocity) < 4) {
                this.trackX = this.targetX;
                this.velocity = 0;
                this.isSpringRunning = false;
            }
            this._applyTrackTransform();
        }

        // 2. 4-second auto-scroll timer + compositor-only progress bar
        if (this._canAutoAdvance()) {
            this.autoElapsedMs += dtMs;
            if (this.autoElapsedMs >= AUTO_INTERVAL_MS) {
                this.autoElapsedMs = 0;
                const nextIdx = (this.activeIndex + 1) % this.activeGallery.slides.length;
                this.goToSlide(nextIdx, { mode: 'auto' });
            }
            this._syncProgressBars();
        }

        this.rafId = window.requestAnimationFrame(this._tick);
    };

    _measureStage() {
        if (!this.stageEl) return;
        const rect = this.stageEl.getBoundingClientRect();
        if (rect.width > 0) {
            this.stageWidth = rect.width;
        }
    }

    _applyTrackTransform() {
        if (!this.trackEl || this.prefersReducedMotion) return;
        this.trackEl.style.transform = `translate3d(${this.trackX.toFixed(2)}px, 0, 0)`;
    }

    _syncProgressBars() {
        const ratio = Math.max(0, Math.min(1, this.autoElapsedMs / AUTO_INTERVAL_MS));
        this.progressFills.forEach((fill, idx) => {
            if (idx < this.activeIndex) {
                fill.style.transform = 'scaleX(1)';
            } else if (idx === this.activeIndex) {
                fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
            } else {
                fill.style.transform = 'scaleX(0)';
            }
        });
    }

    _updateAutoPlayUi() {
        if (!this.playPauseBtn || !this.playPauseLabelEl) return;
        const multi = (this.activeGallery?.slides?.length || 0) > 1;
        this.playPauseBtn.hidden = !multi;
        if (!multi) return;

        const isRunning = !this.userPaused;
        this.playPauseBtn.setAttribute('aria-pressed', isRunning ? 'true' : 'false');
        this.playPauseBtn.classList.toggle('is-active', isRunning);
        this.playPauseLabelEl.textContent = isRunning ? 'Auto 4s' : 'Paused';
    }

    _bindEvents() {
        // Trigger links/buttons inside #trophies
        this.triggers.forEach((trigger) => {
            trigger.addEventListener('click', (e) => {
                const galleryId = trigger.dataset.galleryId;
                if (!galleryId || !EXPERIENCE_GALLERIES[galleryId]) return;
                e.preventDefault();
                e.stopPropagation();
                const startIndex = Number.parseInt(trigger.dataset.galleryIndex || '0', 10) || 0;
                this.lastTriggerEl = trigger;
                this.open(galleryId, startIndex);
            });
        });

        // Full-row clickable Recognition & Education cards (mirrors #projects rows)
        this.cardTriggers.forEach((card) => {
            const galleryId = card.dataset.galleryCard;
            if (!galleryId || !EXPERIENCE_GALLERIES[galleryId]) return;

            card.addEventListener('click', (e) => {
                if (e.target.closest('a, button')) return;
                this.lastTriggerEl = card;
                this.open(galleryId, 0);
            });

            card.addEventListener('keydown', (e) => {
                if (e.target !== card) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.lastTriggerEl = card;
                    this.open(galleryId, 0);
                }
            });
        });

        this.closeBtn?.addEventListener('click', () => this.close());

        // Outside backdrop or outer border click closes modal (mirrors #stage-modal)
        let outsidePressStarted = false;
        this.modalEl.addEventListener('pointerdown', (e) => {
            outsidePressStarted =
                !this.dialogEl ||
                !this.dialogEl.contains(e.target) ||
                e.target === this.dialogEl;
        });

        this.modalEl.addEventListener('click', (e) => {
            if (!this.isOpen) return;
            const clickedOutside =
                !this.dialogEl ||
                !this.dialogEl.contains(e.target) ||
                e.target === this.dialogEl;
            if (clickedOutside && (outsidePressStarted || e.detail === 0)) {
                this.close();
            }
            outsidePressStarted = false;
        });

        this.prevBtn?.addEventListener('click', () => {
            if (!this.activeGallery) return;
            const len = this.activeGallery.slides.length;
            this.goToSlide((this.activeIndex - 1 + len) % len, { mode: 'click' });
        });

        this.nextBtn?.addEventListener('click', () => {
            if (!this.activeGallery) return;
            const len = this.activeGallery.slides.length;
            this.goToSlide((this.activeIndex + 1) % len, { mode: 'click' });
        });

        this.playPauseBtn?.addEventListener('click', () => {
            this.userPaused = !this.userPaused;
            this.audio?.playMenuHover?.();
            this._updateAutoPlayUi();
        });

        // Hover pause on fine pointer devices (never stuck on touch devices)
        this.stageEl?.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'mouse' && this.finePointerQuery.matches) {
                this.isHoveringStage = true;
            }
        });

        this.stageEl?.addEventListener('pointerleave', () => {
            this.isHoveringStage = false;
        });

        // 1:1 Pointer Drag + Interruptible Spring + Rubber-Banding + Momentum Projection
        this.stageEl?.addEventListener('pointerdown', this._onPointerDown);
        this.stageEl?.addEventListener('pointermove', this._onPointerMove);
        this.stageEl?.addEventListener('pointerup', this._onPointerUp);
        this.stageEl?.addEventListener('pointercancel', this._onPointerUp);

        // Pause auto-scroll when tab is hidden
        document.addEventListener('visibilitychange', () => {
            this.isTabHidden = document.hidden;
            if (!document.hidden && this.isOpen) {
                this.lastFrameTime = performance.now();
            }
        });

        // Re-measure cleanly on viewport resize
        window.addEventListener('resize', () => {
            if (!this.isOpen) return;
            this._measureStage();
            this.targetX = -this.activeIndex * this.stageWidth;
            if (!this.isDragging) {
                this.trackX = this.targetX;
                this.velocity = 0;
                this.isSpringRunning = false;
                this._applyTrackTransform();
            }
        });

        // Keyboard controls (zero delay on keyboard-initiated actions)
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen || !this.activeGallery) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                this.close(false, true);
                return;
            }

            const len = this.activeGallery.slides.length;
            if (e.key === 'ArrowLeft' && len > 1) {
                e.preventDefault();
                this.goToSlide((this.activeIndex - 1 + len) % len, { mode: 'keyboard' });
            } else if (e.key === 'ArrowRight' && len > 1) {
                e.preventDefault();
                this.goToSlide((this.activeIndex + 1) % len, { mode: 'keyboard' });
            } else if (e.key === ' ' && len > 1) {
                if (e.target && ['BUTTON', 'A'].includes(e.target.tagName)) return;
                e.preventDefault();
                this.userPaused = !this.userPaused;
                this._updateAutoPlayUi();
            }
        });
    }

    _onPointerDown = (e) => {
        if (!this.isOpen || !this.activeGallery || this.activeGallery.slides.length <= 1) return;
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        if (e.target.closest('button, a')) return;
        if (this.pointerId !== null) return; // Multi-touch protection

        this._measureStage();
        this.pointerId = e.pointerId;
        this.pointerDownX = e.clientX;
        this.pointerDownY = e.clientY;
        // Interrupt spring mid-flight from its live on-screen position!
        this.dragStartTrackX = this.trackX;
        this.isSpringRunning = false;
        this.velocity = 0;
        this.isDragging = false;
        this.dragAxisLocked = null;
        this.pointerSamples = [{ x: e.clientX, t: performance.now() }];
    };

    _onPointerMove = (e) => {
        if (this.pointerId !== e.pointerId || !this.activeGallery) return;
        const dx = e.clientX - this.pointerDownX;
        const dy = e.clientY - this.pointerDownY;

        if (!this.dragAxisLocked) {
            if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
            if (Math.abs(dx) >= Math.abs(dy)) {
                this.dragAxisLocked = 'x';
                this.isDragging = true;
                this.stageEl?.classList.add('is-dragging');
                try {
                    this.stageEl?.setPointerCapture(e.pointerId);
                } catch (_) {
                    // Ignore synthetic pointer events
                }
            } else {
                this.dragAxisLocked = 'y';
                return;
            }
        }

        if (this.dragAxisLocked !== 'x') return;

        const now = performance.now();
        this.pointerSamples.push({ x: e.clientX, t: now });
        while (this.pointerSamples.length > 6 || (this.pointerSamples.length > 2 && now - this.pointerSamples[0].t > 120)) {
            this.pointerSamples.shift();
        }

        if (this.prefersReducedMotion) return;

        const count = this.activeGallery.slides.length;
        const minX = -(count - 1) * this.stageWidth;
        const maxX = 0;
        let nextX = this.dragStartTrackX + dx;

        // Progressive rubber-banding past first/last slide
        if (nextX > maxX) {
            nextX = maxX + rubberband(nextX - maxX, this.stageWidth, 0.55);
        } else if (nextX < minX) {
            nextX = minX - rubberband(minX - nextX, this.stageWidth, 0.55);
        }

        this.trackX = nextX;
        this._applyTrackTransform();
    };

    _onPointerUp = (e) => {
        if (this.pointerId !== e.pointerId) return;
        const wasDragging = this.isDragging;
        this.pointerId = null;
        this.isDragging = false;
        this.dragAxisLocked = null;
        this.stageEl?.classList.remove('is-dragging');

        try {
            if (this.stageEl?.hasPointerCapture(e.pointerId)) {
                this.stageEl.releasePointerCapture(e.pointerId);
            }
        } catch (_) {
            // Ignore
        }

        if (!wasDragging || !this.activeGallery) return;

        // Compute release velocity (px/sec) from recent pointer history
        let releaseVelocity = 0;
        if (this.pointerSamples.length >= 2) {
            const first = this.pointerSamples[0];
            const last = this.pointerSamples[this.pointerSamples.length - 1];
            const dtSec = Math.max((last.t - first.t) / 1000, 0.008);
            releaseVelocity = (last.x - first.x) / dtSec;
        }

        const count = this.activeGallery.slides.length;
        if (this.prefersReducedMotion || this.stageWidth <= 0) {
            const dx = e.clientX - this.pointerDownX;
            let nextIdx = this.activeIndex;
            if (dx < -40 || releaseVelocity < -350) nextIdx = Math.min(count - 1, this.activeIndex + 1);
            else if (dx > 40 || releaseVelocity > 350) nextIdx = Math.max(0, this.activeIndex - 1);
            this.goToSlide(nextIdx, { mode: 'keyboard' });
            return;
        }

        // Project landing point using Apple's exponential-decay momentum formula
        const projectedX = this.trackX + projectMomentum(releaseVelocity, 0.996);
        let projectedIdx = Math.round(-projectedX / this.stageWidth);
        // Clamp to at most ±1 slide per flick so quick gestures stay predictable
        projectedIdx = Math.max(this.activeIndex - 1, Math.min(this.activeIndex + 1, projectedIdx));
        projectedIdx = Math.max(0, Math.min(count - 1, projectedIdx));

        const carriedMomentum = Math.abs(releaseVelocity) > 220;
        this.goToSlide(projectedIdx, {
            mode: 'gesture',
            velocity: releaseVelocity,
            dampingRatio: carriedMomentum ? 0.84 : 1.0,
            response: carriedMomentum ? 0.32 : 0.36
        });
    };

    open(galleryId, startIndex = 0) {
        const gallery = EXPERIENCE_GALLERIES[galleryId];
        if (!gallery) return;

        this._clearVisibilityTimers();
        this.prefersReducedMotion = this.reducedMotionQuery.matches;
        this.activeGallery = gallery;
        this.activeIndex = Math.max(0, Math.min(gallery.slides.length - 1, startIndex));
        // Respect reduced motion: don't auto-scroll unless user explicitly plays
        this.userPaused = this.prefersReducedMotion;
        this.isHoveringStage = false;
        this.autoElapsedMs = 0;

        this._renderGallery();

        this.modalEl.hidden = false;
        this.isOpen = true;
        document.body.classList.add('stage-open');
        this.audio?.playStageSelect?.();

        // Measure stage width immediately once unhidden and position track with zero jump
        this._measureStage();
        this.targetX = -this.activeIndex * this.stageWidth;
        this.trackX = this.targetX;
        this.velocity = 0;
        this.isSpringRunning = false;
        this._applyTrackTransform();
        this._syncSlideState();
        this._syncProgressBars();
        this._updateAutoPlayUi();

        if (this.prefersReducedMotion) {
            this.modalEl.classList.add('is-open');
        } else {
            this.openRaf = window.requestAnimationFrame(() => {
                this.openRaf = null;
                this._measureStage();
                this.targetX = -this.activeIndex * this.stageWidth;
                this.trackX = this.targetX;
                this._applyTrackTransform();
                this.modalEl?.classList.add('is-open');
            });
        }

        this._startLoop();
        this.closeBtn?.focus({ preventScroll: true });
    }

    _renderGallery() {
        const gallery = this.activeGallery;
        const slides = gallery.slides;
        const multi = slides.length > 1;

        if (this.kickerEl) this.kickerEl.textContent = gallery.kicker;
        if (this.titleEl) this.titleEl.textContent = gallery.title;
        if (this.orgEl) this.orgEl.textContent = gallery.org;

        // Segmented 4-second progress bar
        this.progressEl.innerHTML = '';
        this.progressFills = [];
        this.progressEl.hidden = !multi;
        if (multi) {
            slides.forEach((slide, idx) => {
                const seg = document.createElement('button');
                seg.type = 'button';
                seg.className = 'exp-progress-seg';
                seg.setAttribute('aria-label', `Go to slide ${idx + 1}: ${slide.label}`);
                const fill = document.createElement('span');
                fill.className = 'exp-progress-fill';
                seg.appendChild(fill);
                seg.addEventListener('click', () => {
                    this.goToSlide(idx, { mode: 'click' });
                });
                this.progressEl.appendChild(seg);
                this.progressFills.push(fill);
            });
        }

        // Slide track
        this.trackEl.innerHTML = '';
        slides.forEach((slide, idx) => {
            const item = document.createElement('figure');
            item.className = 'exp-gallery-slide';
            item.dataset.index = String(idx);

            const img = document.createElement('img');
            img.src = slide.src;
            img.alt = `${gallery.title} — ${slide.label}`;
            img.className = 'exp-gallery-img';
            img.draggable = false;
            img.decoding = 'async';

            item.appendChild(img);
            this.trackEl.appendChild(item);
        });

        // Prev / Next arrows
        if (this.prevBtn) this.prevBtn.hidden = !multi;
        if (this.nextBtn) this.nextBtn.hidden = !multi;

        // Bottom thumbnail filmstrip
        this.thumbsEl.innerHTML = '';
        this.thumbsEl.hidden = !multi;
        if (multi) {
            slides.forEach((slide, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'exp-thumb-btn';
                btn.setAttribute('role', 'tab');
                btn.setAttribute('aria-label', `View ${slide.label}`);
                btn.innerHTML = `
                    <img src="${slide.src}" alt="" class="exp-thumb-img" draggable="false" />
                    <span class="exp-thumb-label">0${idx + 1} · ${slide.label}</span>
                `;
                btn.addEventListener('click', () => {
                    this.goToSlide(idx, { mode: 'click' });
                });
                this.thumbsEl.appendChild(btn);
            });
        }
    }

    _syncSlideState() {
        const gallery = this.activeGallery;
        if (!gallery) return;
        const slides = gallery.slides;
        const slide = slides[this.activeIndex] || slides[0];

        if (this.countEl) {
            this.countEl.textContent = `0${this.activeIndex + 1} / 0${slides.length}`;
        }
        if (this.slideLabelEl) {
            this.slideLabelEl.textContent = slide.label;
        }
        if (this.captionEl) {
            this.captionEl.textContent = slide.caption;
        }

        if (this.extLinkEl && this.extLinkLabelEl) {
            if (slide.externalUrl) {
                this.extLinkEl.href = slide.externalUrl;
                this.extLinkLabelEl.textContent = slide.externalLabel || 'Open Original';
                this.extLinkEl.hidden = false;
            } else {
                this.extLinkEl.hidden = true;
            }
        }

        const slideEls = this.trackEl.querySelectorAll('.exp-gallery-slide');
        slideEls.forEach((el, idx) => {
            el.classList.toggle('is-active', idx === this.activeIndex);
            el.setAttribute('aria-hidden', idx === this.activeIndex ? 'false' : 'true');
        });

        const thumbBtns = this.thumbsEl.querySelectorAll('.exp-thumb-btn');
        thumbBtns.forEach((btn, idx) => {
            const isActive = idx === this.activeIndex;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
    }

    goToSlide(idx, options = {}) {
        if (!this.activeGallery) return;
        const count = this.activeGallery.slides.length;
        const clamped = Math.max(0, Math.min(count - 1, idx));
        const changed = clamped !== this.activeIndex;

        this.activeIndex = clamped;
        this.autoElapsedMs = 0;

        this._measureStage();
        this.targetX = -this.activeIndex * this.stageWidth;

        const mode = options.mode || 'click';
        if (changed && mode !== 'auto') {
            this.audio?.playMenuHover?.();
        }

        if (this.prefersReducedMotion || mode === 'keyboard') {
            this.trackX = this.targetX;
            this.velocity = 0;
            this.isSpringRunning = false;
            this._applyTrackTransform();
        } else {
            this.springDampingRatio = options.dampingRatio ?? 1.0;
            this.springResponse = options.response ?? (mode === 'auto' ? 0.44 : 0.36);
            if (typeof options.velocity === 'number') {
                this.velocity = options.velocity;
            }
            this.isSpringRunning = true;
        }

        this._syncSlideState();
        this._syncProgressBars();
    }

    close(silent = false, instant = false) {
        this._clearVisibilityTimers();
        this._stopLoop();
        const wasOpen = this.isOpen;
        this.isOpen = false;
        this.isDragging = false;
        this.pointerId = null;
        this.isSpringRunning = false;
        this.stageEl?.classList.remove('is-dragging');

        document.body.classList.remove('stage-open');

        if (this.modalEl) {
            this.modalEl.classList.remove('is-open');
            if (instant || this.prefersReducedMotion) {
                this.modalEl.hidden = true;
            } else {
                this.closeTimer = window.setTimeout(() => {
                    if (!this.isOpen && this.modalEl) {
                        this.modalEl.hidden = true;
                    }
                }, 170);
            }
        }

        if (wasOpen && !silent) {
            this.audio?.playStageClose?.();
            this.lastTriggerEl?.focus({ preventScroll: true });
        }
    }
}
