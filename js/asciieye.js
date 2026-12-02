/* ==========================================================================
   ASCII Eye Background Observer Easter Egg (js/asciieye.js)
   - Appears in the background (behind text) 5 minutes after entering
   - Opens eyes, blinks twice, then physically glides toward the cursor
   - If the cursor stays still for > 3 seconds, he moves in closer and
     emits a scanning light beam sweeping up and down over the cursor
     for up to 5 minutes (stopping immediately when the cursor moves)
   - Also appears in the outer backdrop around open modals, blocked by
     the modal border; slamming into it too fast triggers recoil + blink
     + disappear
   - Clicking him makes him close his eye and disappear
   - Preview immediately via `?eye=1` in URL or `window.triggerAsciiEye()`
   ========================================================================== */

const APPEAR_DELAY_MS = 5 * 60 * 1000;      // 5 minutes before appearing
const VISIBLE_DURATION_MS = 2 * 60 * 1000;  // 2 minutes normal lifetime
const IDLE_BEFORE_SCAN_MS = 3000;           // 3 seconds static cursor triggers approach & scan
const SCAN_MAX_DURATION_MS = 5 * 60 * 1000; // 5 minutes max continuous scan
const INTRO_DURATION_MS = 1040;             // Open (360ms) + Blink 1 + Blink 2 before moving
const DIZZY_DURATION_MS = 3800;             // 3.8s dizzy spiral + recovery blink
const ORBIT_TRIGGER_RAD = Math.PI * 3.6;    // ~1.8 full orbits around him triggers dizzy
const BUMP_SPEED_THRESHOLD = 380;           // px/sec into modal border

const COLS = 33;
const ROWS = 13;

export class AsciiEyeController {
    constructor() {
        this.rootEl = document.getElementById('ascii-eye-easter');
        this.preEl = document.getElementById('ascii-eye-pre');
        this.beamSvgEl = document.getElementById('ascii-eye-beam');
        this.beamGradEl = document.getElementById('eye-beam-grad');
        this.beamConeEl = document.getElementById('ascii-eye-cone');
        this.beamLineEl = document.getElementById('ascii-eye-scanline');
        this.beamBoxEl = document.getElementById('ascii-eye-scanbox');
        if (!this.rootEl || !this.preEl) return;

        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.started = false;
        this.active = false;
        this.hasShown = false;

        // Pointer & idle tracking
        this.pointerX = window.innerWidth * 0.5;
        this.pointerY = window.innerHeight * 0.42;
        this.lastPointerMoveTime = performance.now();

        // Physical position & velocity
        this.posX = window.innerWidth * 0.72;
        this.posY = window.innerHeight * 0.34;
        this.velX = 0;
        this.velY = 0;
        this.gazeX = 0;
        this.gazeY = 0;
        this.lastFrameTime = 0;

        // Blink, scan, spin/dizzy & dismissal state
        this.openness = 0;
        this.showStartTime = 0;
        this.nextBlinkAt = 0;
        this.blinkDuration = 260;
        this.dismissStartTime = null;
        this.dismissMode = null; // 'click' | 'bump'
        this.isScanning = false;
        this.scanStartTime = 0;
        this.lastOrbitAngle = null;
        this.orbitAccum = 0;
        this.spinAngleDeg = 0;
        this.spinVelDeg = 0;
        this.dizzyStartTime = null;
        this.dizzyDir = 1;
        this.rafId = null;

        // 5-minute countdown (pauses when tab is hidden)
        this.elapsedWaitMs = 0;
        this.waitTickTimer = null;
        this.lastWaitTick = 0;

        this._bindEvents();
        window.triggerAsciiEye = () => this.showNow();
    }

    _getActiveModalDialog() {
        const expModal = document.getElementById('exp-gallery-modal');
        if (expModal && !expModal.hidden && expModal.classList.contains('is-open')) {
            return expModal.querySelector('.exp-gallery-dialog');
        }
        const stageModal = document.getElementById('stage-modal');
        if (stageModal && !stageModal.hidden && stageModal.classList.contains('is-open')) {
            return stageModal.querySelector('.stage-modal-dialog');
        }
        return null;
    }

    _bindEvents() {
        this._onPointerMove = (e) => {
            const moved = Math.hypot(e.clientX - this.pointerX, e.clientY - this.pointerY);
            this.pointerX = e.clientX;
            this.pointerY = e.clientY;
            if (moved > 5) {
                this.lastPointerMoveTime = performance.now();
                if (this.isScanning) {
                    this._stopScan();
                }
            }
        };

        this._onDocumentClick = (e) => {
            if (!this.active || this.dismissStartTime !== null) return;
            if (e.target && e.target.closest('a, button, input, textarea')) return;
            const rect = this.rootEl?.getBoundingClientRect();
            if (!rect || rect.width <= 0) return;
            const pad = 16;
            const hit =
                e.clientX >= rect.left - pad &&
                e.clientX <= rect.right + pad &&
                e.clientY >= rect.top - pad &&
                e.clientY <= rect.bottom + pad;
            if (hit) {
                if (this._getActiveModalDialog()) {
                    e.stopPropagation();
                }
                this.dismissWithBlink('click');
            }
        };

        window.addEventListener('pointermove', this._onPointerMove, { passive: true });
        document.addEventListener('click', this._onDocumentClick, true);
    }

    arm() {
        if (this.started || this.hasShown) return;
        this.started = true;

        const params = new URLSearchParams(window.location.search);
        if (params.get('eye') === '1') {
            window.setTimeout(() => this.showNow(), 900);
            return;
        }

        this.lastWaitTick = performance.now();
        this.waitTickTimer = window.setInterval(() => {
            const now = performance.now();
            if (!document.hidden) {
                this.elapsedWaitMs += Math.min(now - this.lastWaitTick, 2000);
            }
            this.lastWaitTick = now;

            if (this.elapsedWaitMs >= APPEAR_DELAY_MS) {
                window.clearInterval(this.waitTickTimer);
                this.waitTickTimer = null;
                this.showNow();
            }
        }, 1000);
    }

    showNow() {
        if (!this.rootEl || !this.preEl) return;
        if (this.waitTickTimer) {
            window.clearInterval(this.waitTickTimer);
            this.waitTickTimer = null;
        }
        if (this.rafId) {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        this.hasShown = true;
        this.active = true;
        this.dismissStartTime = null;
        this.dismissMode = null;
        this.isScanning = false;
        this.scanStartTime = 0;
        this.lastOrbitAngle = null;
        this.orbitAccum = 0;
        this.spinAngleDeg = 0;
        this.spinVelDeg = 0;
        this.dizzyStartTime = null;

        const now = performance.now();
        this.showStartTime = now;
        this.lastFrameTime = now;
        this.lastPointerMoveTime = now;
        this.nextBlinkAt = INTRO_DURATION_MS + 4800 + Math.random() * 3200;
        this.openness = 0;
        this.velX = 0;
        this.velY = 0;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        this.posX = this.pointerX < vw * 0.5 ? vw * 0.76 : vw * 0.24;
        this.posY = Math.max(110, Math.min(vh - 120, this.pointerY * 0.65 + vh * 0.18));

        this._stopScan();
        this.rootEl.hidden = false;
        this._syncModalLayering();
        this._applyPosition();
        this._renderFrame();
        window.requestAnimationFrame(() => {
            this.rootEl?.classList.add('is-visible');
        });

        this.rafId = window.requestAnimationFrame(this._tick);
    }

    _startScan(now) {
        if (this.isScanning) return;
        this.isScanning = true;
        this.scanStartTime = now;
        if (this.beamSvgEl) {
            this.beamSvgEl.hidden = false;
            window.requestAnimationFrame(() => {
                if (this.isScanning) this.beamSvgEl?.classList.add('is-visible');
            });
        }
    }

    _stopScan() {
        this.isScanning = false;
        if (this.beamSvgEl) {
            this.beamSvgEl.classList.remove('is-visible');
            window.setTimeout(() => {
                if (!this.isScanning && this.beamSvgEl) {
                    this.beamSvgEl.hidden = true;
                }
            }, 260);
        }
    }

    _updateScanBeam(now) {
        if (!this.isScanning || !this.beamSvgEl || !this.beamConeEl || !this.beamLineEl || !this.beamBoxEl) {
            return;
        }

        const scanElapsed = (now - this.scanStartTime) / 1000;
        // Sweep smoothly up and down across the cursor (±28px)
        const sweepRange = 28;
        const scanOffsetY = Math.sin(scanElapsed * 3.4) * sweepRange;
        const scanY = this.pointerY + scanOffsetY;

        // Beam originates right from the eye's pupil
        const originX = this.posX + this.gazeX * 26;
        const originY = this.posY + this.gazeY * 10;

        const boxHalfW = 24;
        const boxHalfH = sweepRange + 6;
        const topY = this.pointerY - boxHalfH;
        const botY = this.pointerY + boxHalfH;

        // Volumetric cone from pupil to the scanning bracket around the cursor
        const points = `${originX.toFixed(1)},${originY.toFixed(1)} ${(this.pointerX - boxHalfW).toFixed(1)},${topY.toFixed(1)} ${(this.pointerX + boxHalfW).toFixed(1)},${topY.toFixed(1)} ${(this.pointerX + boxHalfW).toFixed(1)},${botY.toFixed(1)} ${(this.pointerX - boxHalfW).toFixed(1)},${botY.toFixed(1)}`;
        // Cleaner 3-point cone fanning from pupil to top/bottom of cursor scan column
        const isEyeLeft = originX <= this.pointerX;
        const edgeX = isEyeLeft ? this.pointerX + boxHalfW : this.pointerX - boxHalfW;
        this.beamConeEl.setAttribute(
            'points',
            `${originX.toFixed(1)},${originY.toFixed(1)} ${edgeX.toFixed(1)},${topY.toFixed(1)} ${edgeX.toFixed(1)},${botY.toFixed(1)}`
        );

        if (this.beamGradEl) {
            this.beamGradEl.setAttribute('x1', originX.toFixed(1));
            this.beamGradEl.setAttribute('y1', originY.toFixed(1));
            this.beamGradEl.setAttribute('x2', edgeX.toFixed(1));
            this.beamGradEl.setAttribute('y2', this.pointerY.toFixed(1));
        }

        // Scanning reticle box around the cursor
        this.beamBoxEl.setAttribute('x', (this.pointerX - boxHalfW).toFixed(1));
        this.beamBoxEl.setAttribute('y', topY.toFixed(1));
        this.beamBoxEl.setAttribute('width', String(boxHalfW * 2));
        this.beamBoxEl.setAttribute('height', String(boxHalfH * 2));

        // Sweeping horizontal laser scanline moving up & down
        this.beamLineEl.setAttribute('x1', (this.pointerX - boxHalfW - 4).toFixed(1));
        this.beamLineEl.setAttribute('x2', (this.pointerX + boxHalfW + 4).toFixed(1));
        this.beamLineEl.setAttribute('y1', scanY.toFixed(1));
        this.beamLineEl.setAttribute('y2', scanY.toFixed(1));

        return scanY;
    }

    dismissWithBlink(mode = 'click') {
        if (!this.active || this.dismissStartTime !== null) return;
        this._stopScan();
        this.dismissStartTime = performance.now();
        this.dismissMode = mode;
    }

    hide() {
        this.active = false;
        this.dismissStartTime = null;
        this.dismissMode = null;
        this._stopScan();
        if (this.rafId) {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.rootEl?.classList.remove('is-visible', 'is-modal-layer');
        this.beamSvgEl?.classList.remove('is-modal-layer');
        window.setTimeout(() => {
            if (!this.active && this.rootEl) {
                this.rootEl.hidden = true;
            }
        }, 420);
    }

    _syncModalLayering() {
        const dialog = this._getActiveModalDialog();
        const isModal = !!dialog;
        this.rootEl?.classList.toggle('is-modal-layer', isModal);
        this.beamSvgEl?.classList.toggle('is-modal-layer', isModal);
        return dialog;
    }

    _applyPosition() {
        if (!this.rootEl) return;
        this.rootEl.style.transform = `translate3d(${this.posX.toFixed(1)}px, ${this.posY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${this.spinAngleDeg.toFixed(1)}deg)`;
    }

    _updateOrbitSpin(now, dt) {
        const dx = this.pointerX - this.posX;
        const dy = this.pointerY - this.posY;
        const dist = Math.hypot(dx, dy);

        if (dist > 22 && dist < 380) {
            const angle = Math.atan2(dy, dx);
            if (this.lastOrbitAngle !== null) {
                let dTheta = angle - this.lastOrbitAngle;
                while (dTheta > Math.PI) dTheta -= Math.PI * 2;
                while (dTheta < -Math.PI) dTheta += Math.PI * 2;

                if (Math.abs(dTheta) < 1.35) {
                    this.orbitAccum += dTheta;
                    // Physically spin him along with your circular gesture once you've started orbiting
                    if (Math.abs(this.orbitAccum) > 0.7) {
                        this.spinVelDeg += (dTheta * 180 / Math.PI) * 5.2;
                    }
                }
            }
            this.lastOrbitAngle = angle;
        } else {
            this.lastOrbitAngle = null;
        }

        // Decay accumulated orbit if user stops circling
        this.orbitAccum *= Math.pow(0.42, dt);

        if (Math.abs(this.orbitAccum) >= ORBIT_TRIGGER_RAD) {
            this.dizzyDir = this.orbitAccum >= 0 ? 1 : -1;
            this.dizzyStartTime = now;
            this.orbitAccum = 0;
            this.lastOrbitAngle = null;
            this.spinVelDeg = this.dizzyDir * 540;
            this._stopScan();
        }
    }

    _tick = (now) => {
        if (!this.active) {
            this.rafId = null;
            return;
        }

        const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
        this.lastFrameTime = now;
        const elapsed = now - this.showStartTime;

        const activeDialog = this._syncModalLayering();

        // 1. Dismissal animations
        if (this.dismissStartTime !== null) {
            const de = now - this.dismissStartTime;
            if (this.dismissMode === 'bump') {
                this.posX += this.velX * dt;
                this.posY += this.velY * dt;
                this.velX *= Math.pow(0.06, dt);
                this.velY *= Math.pow(0.06, dt);
                this._applyPosition();

                if (de >= 720) {
                    this.hide();
                    return;
                }
                if (de < 220) {
                    this.openness = Math.abs((de / 220) * 2 - 1);
                } else if (de < 340) {
                    this.openness = 0.85;
                } else {
                    this.openness = Math.max(0, 0.85 * (1 - (de - 340) / 240));
                }
            } else {
                if (de >= 540) {
                    this.hide();
                    return;
                }
                this.openness = Math.max(0, 1 - de / 380);
            }

            this._renderFrame();
            this.rafId = window.requestAnimationFrame(this._tick);
            return;
        }

        // 2. Lifetime check:
        //    - Normally lasts 2 minutes.
        //    - While actively scanning a static cursor, stays alive up to 5 minutes of scan!
        if (this.isScanning) {
            if (now - this.scanStartTime >= SCAN_MAX_DURATION_MS) {
                this._stopScan();
                this.dismissWithBlink('click');
                this.rafId = window.requestAnimationFrame(this._tick);
                return;
            }
        } else if (elapsed >= VISIBLE_DURATION_MS) {
            this.hide();
            return;
        }

        // 3. Eyelid openness:
        //    Intro: open (0..360ms) -> Blink #1 (420..640ms) -> Blink #2 (740..960ms) -> awake!
        let open = 1.0;
        const inIntro = elapsed < INTRO_DURATION_MS;
        if (elapsed < 360) {
            open = elapsed / 360;
        } else if (elapsed >= 420 && elapsed < 640) {
            open = Math.abs(((elapsed - 420) / 220) * 2 - 1);
        } else if (elapsed >= 740 && elapsed < 960) {
            open = Math.abs(((elapsed - 740) / 220) * 2 - 1);
        } else if (!this.isScanning && elapsed > VISIBLE_DURATION_MS - 650) {
            open = Math.max(0, (VISIBLE_DURATION_MS - elapsed) / 650);
        } else if (!inIntro && !this.isScanning) {
            if (elapsed >= this.nextBlinkAt && elapsed < this.nextBlinkAt + this.blinkDuration) {
                const b = (elapsed - this.nextBlinkAt) / this.blinkDuration;
                open = Math.abs(b * 2 - 1);
            } else if (elapsed >= this.nextBlinkAt + this.blinkDuration) {
                this.nextBlinkAt = elapsed + 6500 + Math.random() * 4800;
            }
        }
        this.openness = Math.max(0, Math.min(1, open));

        // 4. Dizzy state (spin -> wobble -> recovery double-blink -> resume following)
        if (this.dizzyStartTime !== null) {
            const dz = now - this.dizzyStartTime;
            if (dz >= DIZZY_DURATION_MS) {
                this.dizzyStartTime = null;
                this.spinAngleDeg = 0;
                this.spinVelDeg = 0;
                this.orbitAccum = 0;
                this.lastOrbitAngle = null;
                this.lastPointerMoveTime = now;
                this._applyPosition();
            } else {
                // Spin fast at first, then decelerate into a wobbly dizzy settle
                this.spinAngleDeg += this.spinVelDeg * dt;
                this.spinVelDeg *= Math.pow(0.14, dt);
                if (dz > 1700) {
                    // Gently spring rotation back toward upright (nearest 360 multiple)
                    const nearestUpright = Math.round(this.spinAngleDeg / 360) * 360;
                    this.spinAngleDeg += (nearestUpright - this.spinAngleDeg) * Math.min(1, dt * 5.5);
                }

                // Wobble gaze in a dizzy spiral
                const t = dz / 1000;
                this.gazeX = Math.cos(t * 9.5 * this.dizzyDir) * 0.78;
                this.gazeY = Math.sin(t * 14.0 * this.dizzyDir) * 0.72;

                // Recovery double-blink near the end of dizzy state
                if (dz > 3050 && dz < 3300) {
                    this.openness = Math.abs(((dz - 3050) / 250) * 2 - 1);
                } else if (dz > 3400 && dz < 3650) {
                    this.openness = Math.abs(((dz - 3400) / 250) * 2 - 1);
                } else {
                    this.openness = 0.78 + 0.14 * Math.sin(t * 11.0);
                }

                // Slight dizzy sway in place
                this.velX *= Math.pow(0.08, dt);
                this.velY *= Math.pow(0.08, dt);
                this.posX += this.velX * dt;
                this.posY += this.velY * dt;
                this._applyPosition();
                this._renderFrame(true, dz);
                this.rafId = window.requestAnimationFrame(this._tick);
                return;
            }
        }

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const eyeRect = this.rootEl.getBoundingClientRect();
        const eyeHalfW = Math.max(60, (eyeRect.width || 180) * 0.5);
        const eyeHalfH = Math.max(36, (eyeRect.height || 100) * 0.5);

        const idleMs = now - this.lastPointerMoveTime;
        const wantsToScan = !inIntro && idleMs >= IDLE_BEFORE_SCAN_MS;

        // 5. Physical movement + orbit spin detection (starts after intro double-blink)
        if (!inIntro) {
            this._updateOrbitSpin(now, dt);
            if (this.dizzyStartTime !== null) {
                this.rafId = window.requestAnimationFrame(this._tick);
                return;
            }

            // Integrate gentle pre-dizzy spin while user circles him, then spring back upright
            this.spinAngleDeg += this.spinVelDeg * dt;
            this.spinVelDeg *= Math.pow(0.05, dt);
            const nearest = Math.round(this.spinAngleDeg / 360) * 360;
            this.spinAngleDeg += (nearest - this.spinAngleDeg) * Math.min(1, dt * 4.5);
            const dxToCursor = this.pointerX - this.posX;
            const dyToCursor = this.pointerY - this.posY;
            const distToCursor = Math.hypot(dxToCursor, dyToCursor);

            // When cursor is static > 3s, move in closer (horizontal side position) to scan it
            let targetX = this.posX;
            let targetY = this.posY;

            if (wantsToScan) {
                const side = this.posX <= this.pointerX ? -1 : 1;
                const closeOffsetX = eyeHalfW + 56;
                targetX = this.pointerX + side * closeOffsetX;
                targetY = this.pointerY;
            } else {
                const standoff = Math.min(150, Math.max(105, vw * 0.1));
                const driftX = Math.sin(elapsed * 0.00085) * 14;
                const driftY = Math.cos(elapsed * 0.00068) * 11;
                if (distToCursor > 1) {
                    const dirX = dxToCursor / distToCursor;
                    const dirY = dyToCursor / distToCursor;
                    targetX = this.pointerX - dirX * standoff + driftX;
                    targetY = this.pointerY - dirY * standoff + driftY;
                }
            }

            const accelStrength = wantsToScan ? 9.0 : (this.prefersReducedMotion ? 4.5 : 10.5);
            const damping = Math.pow(0.035, dt);
            this.velX = (this.velX + (targetX - this.posX) * accelStrength * dt) * damping;
            this.velY = (this.velY + (targetY - this.posY) * accelStrength * dt) * damping;

            let nextX = this.posX + this.velX * dt;
            let nextY = this.posY + this.velY * dt;

            // Clamp within viewport
            nextX = Math.max(eyeHalfW * 0.45, Math.min(vw - eyeHalfW * 0.45, nextX));
            nextY = Math.max(eyeHalfH * 0.45, Math.min(vh - eyeHalfH * 0.45, nextY));

            let blockedByModal = false;

            // Modal border collision
            if (activeDialog) {
                const dr = activeDialog.getBoundingClientRect();
                const pad = 6;
                const leftBound = dr.left - eyeHalfW - pad;
                const rightBound = dr.right + eyeHalfW + pad;
                const topBound = dr.top - eyeHalfH - pad;
                const bottomBound = dr.bottom + eyeHalfH + pad;

                if (nextX > leftBound && nextX < rightBound && nextY > topBound && nextY < bottomBound) {
                    blockedByModal = true;
                    const dLeft = Math.abs(nextX - leftBound);
                    const dRight = Math.abs(rightBound - nextX);
                    const dTop = Math.abs(nextY - topBound);
                    const dBottom = Math.abs(bottomBound - nextY);
                    const minD = Math.min(dLeft, dRight, dTop, dBottom);

                    let impactSpeed = 0;
                    if (minD === dLeft) {
                        impactSpeed = Math.max(0, this.velX);
                        nextX = leftBound;
                        this.velX = impactSpeed > BUMP_SPEED_THRESHOLD ? -Math.max(150, impactSpeed * 0.42) : 0;
                        if (impactSpeed > BUMP_SPEED_THRESHOLD) this.velY *= 0.4;
                    } else if (minD === dRight) {
                        impactSpeed = Math.max(0, -this.velX);
                        nextX = rightBound;
                        this.velX = impactSpeed > BUMP_SPEED_THRESHOLD ? Math.max(150, impactSpeed * 0.42) : 0;
                        if (impactSpeed > BUMP_SPEED_THRESHOLD) this.velY *= 0.4;
                    } else if (minD === dTop) {
                        impactSpeed = Math.max(0, this.velY);
                        nextY = topBound;
                        this.velY = impactSpeed > BUMP_SPEED_THRESHOLD ? -Math.max(150, impactSpeed * 0.42) : 0;
                        if (impactSpeed > BUMP_SPEED_THRESHOLD) this.velX *= 0.4;
                    } else {
                        impactSpeed = Math.max(0, -this.velY);
                        nextY = bottomBound;
                        this.velY = impactSpeed > BUMP_SPEED_THRESHOLD ? Math.max(150, impactSpeed * 0.42) : 0;
                        if (impactSpeed > BUMP_SPEED_THRESHOLD) this.velX *= 0.4;
                    }

                    if (impactSpeed > BUMP_SPEED_THRESHOLD) {
                        this.posX = nextX;
                        this.posY = nextY;
                        this._applyPosition();
                        this.dismissWithBlink('bump');
                        this._renderFrame();
                        this.rafId = window.requestAnimationFrame(this._tick);
                        return;
                    }
                }
            }

            this.posX = nextX;
            this.posY = nextY;
            this._applyPosition();

            // Trigger scan only once he is close enough to the cursor (and not blocked across a modal)
            const distNow = Math.hypot(this.pointerX - this.posX, this.pointerY - this.posY);
            const closeEnoughToScan = distNow <= eyeHalfW + 105 && !blockedByModal;
            if (wantsToScan && closeEnoughToScan) {
                this._startScan(now);
            } else if (!wantsToScan && this.isScanning) {
                this._stopScan();
            }
        }

        // 5. Update scanner beam (if scanning) and lock pupil gaze to the scan line or cursor
        let lookY = this.pointerY;
        if (this.isScanning) {
            const scanY = this._updateScanBeam(now);
            if (typeof scanY === 'number') lookY = scanY;
        }

        const gdx = this.pointerX - this.posX;
        const gdy = lookY - this.posY;
        const gDist = Math.hypot(gdx, gdy);
        const maxRange = Math.max(180, Math.min(vw, vh) * 0.45);
        const norm = Math.min(1, gDist / maxRange);
        const angle = Math.atan2(gdy, gdx);

        const targetGazeX = Math.cos(angle) * norm;
        const targetGazeY = Math.sin(angle) * norm;

        this.gazeX += (targetGazeX - this.gazeX) * 0.18;
        this.gazeY += (targetGazeY - this.gazeY) * 0.18;

        this._renderFrame();
        this.rafId = window.requestAnimationFrame(this._tick);
    };

    _renderFrame(isDizzy = false, dizzyMs = 0) {
        const halfW = (COLS - 1) / 2;
        const halfH = (ROWS - 1) / 2;
        const maxLidHeight = 5.1 * this.openness;

        const pupilCol = halfW + this.gazeX * 7.6;
        const pupilRow = halfH + this.gazeY * 2.25 * Math.max(0.25, this.openness);
        const dizzyFrame = Math.floor(dizzyMs / 85);
        const spiralGlyphs = ['@', 'S', '%', '*'];
        const starGlyphs = ['*', '+', 'o', '.'];

        const lines = [];
        for (let r = 0; r < ROWS; r++) {
            let line = '';
            const dy = r - halfH;

            for (let c = 0; c < COLS; c++) {
                const dx = c - halfW;
                const nx = dx / (halfW - 1.0);

                // Floating dizzy stars orbiting above his eyelid
                if (isDizzy && r === 0) {
                    const s1 = Math.round(halfW + Math.cos(dizzyMs * 0.008) * 9);
                    const s2 = Math.round(halfW + Math.cos(dizzyMs * 0.008 + 2.1) * 9);
                    const s3 = Math.round(halfW + Math.cos(dizzyMs * 0.008 + 4.2) * 9);
                    if (c === s1 || c === s2 || c === s3) {
                        const g = starGlyphs[(dizzyFrame + c) % starGlyphs.length];
                        line += `<span class="ascii-eye-pupil">${g}</span>`;
                        continue;
                    }
                }

                if (Math.abs(nx) > 1.02) {
                    line += ' ';
                    continue;
                }

                const curve = Math.pow(Math.max(0, 1 - nx * nx), 0.82);
                const lidY = maxLidHeight * curve;

                if (maxLidHeight < 0.48) {
                    if (Math.abs(dy) < 0.55 && Math.abs(nx) <= 0.96) {
                        line += Math.abs(nx) > 0.82 ? '.' : '-';
                    } else {
                        line += ' ';
                    }
                    continue;
                }

                const distFromLid = Math.abs(dy) - lidY;

                if (Math.abs(distFromLid) < 0.54) {
                    let ch = '-';
                    if (Math.abs(nx) > 0.88) {
                        ch = dx < 0 ? '<' : '>';
                    } else if (dy < 0) {
                        ch = nx < -0.45 ? '/' : nx > 0.45 ? '\\' : '~';
                    } else {
                        ch = nx < -0.45 ? '\\' : nx > 0.45 ? '/' : '_';
                    }
                    line += ch;
                    continue;
                }

                if (distFromLid > 0) {
                    line += ' ';
                    continue;
                }

                const pdx = (c - pupilCol) * 0.54;
                const pdy = r - pupilRow;
                const pDist = Math.hypot(pdx, pdy);

                if (pDist < 0.92) {
                    const glyph = isDizzy ? spiralGlyphs[dizzyFrame % spiralGlyphs.length] : '@';
                    line += `<span class="ascii-eye-pupil">${glyph}</span>`;
                } else if (pDist < 1.8) {
                    const irisChar = isDizzy
                        ? spiralGlyphs[(dizzyFrame + r + c) % spiralGlyphs.length]
                        : (pDist < 1.3 ? '#' : (c < pupilCol ? '(' : ')'));
                    line += `<span class="ascii-eye-iris">${irisChar}</span>`;
                } else if (pDist < 2.6) {
                    line += '<span class="ascii-eye-rim">:</span>';
                } else {
                    line += ' ';
                }
            }
            lines.push(line);
        }

        this.preEl.innerHTML = lines.join('\n');
    }
}
