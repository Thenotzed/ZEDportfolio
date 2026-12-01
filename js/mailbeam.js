/* ==========================================================================
   Mega Man Recall / Teleport Beam-Up Email Transmission Controller
   ========================================================================== */

export class MailBeamController {
    constructor(audio) {
        this.audio = audio;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.overlay = document.getElementById('mail-beam-overlay');
        this.hudText = document.getElementById('mail-beam-hud');
        this.toast = document.getElementById('mail-beam-toast');
        this.toastEmail = document.getElementById('mail-toast-email');
        this.copyBtn = document.getElementById('mail-toast-copy');
        this.closeBtn = document.getElementById('mail-toast-close');

        this.isAnimating = false;
        this.currentEmail = '';
        this.timers = [];
        this.toastTimer = null;

        this._bindEvents();
    }

    _clearTimers() {
        this.timers.forEach((id) => window.clearTimeout(id));
        this.timers = [];
    }

    _schedule(fn, delay) {
        const id = window.setTimeout(fn, delay);
        this.timers.push(id);
        return id;
    }

    _bindEvents() {
        const mailLinks = document.querySelectorAll('a[href^="mailto:"]');
        mailLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href) return;
                e.preventDefault();
                this.trigger(href);
            });
        });

        this.copyBtn?.addEventListener('click', async () => {
            if (!this.currentEmail) return;
            try {
                await navigator.clipboard.writeText(this.currentEmail);
                this.audio?.playMenuHover?.();
                const original = this.copyBtn.textContent;
                this.copyBtn.textContent = 'COPIED!';
                window.setTimeout(() => {
                    if (this.copyBtn) this.copyBtn.textContent = original || 'COPY';
                }, 1600);
            } catch (_) {
                // Clipboard unavailable in restricted context
            }
        });

        this.closeBtn?.addEventListener('click', () => {
            window.clearTimeout(this.toastTimer);
            if (this.toast) this.toast.hidden = true;
        });
    }

    _dispatchMailto(href, email) {
        const event = new CustomEvent('mailbeam:dispatch', {
            cancelable: true,
            detail: { href, email }
        });
        const shouldNavigate = window.dispatchEvent(event);
        if (shouldNavigate) {
            window.location.href = href;
        }
    }

    _showToast(email) {
        if (!this.toast) return;
        this.currentEmail = email;
        if (this.toastEmail) this.toastEmail.textContent = email;
        if (this.copyBtn) this.copyBtn.textContent = 'COPY';
        this.toast.hidden = false;

        window.clearTimeout(this.toastTimer);
        this.toastTimer = window.setTimeout(() => {
            if (this.toast) this.toast.hidden = true;
        }, 5000);
    }

    trigger(href) {
        if (this.isAnimating) return;

        const email = href.replace(/^mailto:/i, '').split('?')[0] || 'Thenotzedbutzed@gmail.com';
        this.currentEmail = email;

        if (this.prefersReducedMotion || !this.overlay) {
            this.audio?.playLevelReady?.();
            this._showToast(email);
            window.setTimeout(() => {
                this._dispatchMailto(href, email);
            }, 180);
            return;
        }

        this._clearTimers();
        this.isAnimating = true;

        // Reset animation classes cleanly and force reflow for replayability
        this.overlay.classList.remove('phase-charge', 'phase-beam', 'phase-fade');
        this.overlay.hidden = false;
        void this.overlay.offsetWidth;

        // Phase 1: Cover the pixel mail sprite in bright cyan-white energy
        this.overlay.classList.add('phase-charge');
        if (this.hudText) this.hudText.textContent = 'CHARGING UPLINK...';
        this.audio?.playTeleportCharge?.();

        // Phase 2: Morph into Mega Man vertical light bolt & beam straight upward
        this._schedule(() => {
            this.overlay.classList.remove('phase-charge');
            this.overlay.classList.add('phase-beam');
            if (this.hudText) this.hudText.textContent = '▲ BEAMING EMAIL SIGNAL...';
            this.audio?.playTeleportBeamUp?.();
        }, 340);

        // Phase 3: Signal complete -> dispatch mailto & reveal confirmation toast
        this._schedule(() => {
            this.overlay.classList.add('phase-fade');
            this._showToast(email);
            this._dispatchMailto(href, email);
        }, 920);

        // Clean hide after fade
        this._schedule(() => {
            this.overlay.hidden = true;
            this.overlay.classList.remove('phase-charge', 'phase-beam', 'phase-fade');
            this.isAnimating = false;
        }, 1150);
    }
}
