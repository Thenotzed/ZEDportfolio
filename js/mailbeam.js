/* ==========================================================================
   Sonner-Inspired Email Dispatch & Confirmation Toast Controller
   ========================================================================== */

const TOAST_DURATION_MS = 4800;

export class MailBeamController {
    constructor(audio) {
        this.audio = audio;

        this.toast = document.getElementById('mail-beam-toast');
        this.toastEmail = document.getElementById('mail-toast-email');
        this.copyBtn = document.getElementById('mail-toast-copy');
        this.copyLabel = document.getElementById('mail-toast-copy-label');
        this.closeBtn = document.getElementById('mail-toast-close');

        this.currentEmail = '';
        this.isVisible = false;
        this.isHovered = false;
        this.remainingMs = TOAST_DURATION_MS;
        this.timerStart = 0;
        this.dismissTimer = null;
        this.hideTimer = null;
        this.copySwapTimer = null;
        this.copyResetTimer = null;

        this._bindEvents();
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
            if (!this.copyBtn.style.minWidth) {
                this.copyBtn.style.minWidth = `${this.copyBtn.offsetWidth}px`;
            }
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(this.currentEmail);
                }
            } catch (_) {
                // Clipboard unavailable in restricted context
            }
            this.audio?.playMenuHover?.();
            this._swapCopyState(true);
            window.clearTimeout(this.copyResetTimer);
            this.copyResetTimer = window.setTimeout(() => this._swapCopyState(false), 1800);
        });

        this.closeBtn?.addEventListener('click', () => this.dismiss());

        // Sonner craft: pause auto-dismiss on hover or when tab loses visibility
        this.toast?.addEventListener('mouseenter', () => {
            this.isHovered = true;
            this._pauseTimer();
        });

        this.toast?.addEventListener('mouseleave', () => {
            this.isHovered = false;
            this._resumeTimer();
        });

        document.addEventListener('visibilitychange', () => {
            if (!this.isVisible) return;
            if (document.hidden) {
                this._pauseTimer();
            } else if (!this.isHovered) {
                this._resumeTimer();
            }
        });
    }

    _swapCopyState(copied) {
        if (!this.copyBtn || !this.copyLabel) return;
        this.copyLabel.classList.add('is-swapping');
        window.clearTimeout(this.copySwapTimer);
        this.copySwapTimer = window.setTimeout(() => {
            if (copied) {
                this.copyBtn.setAttribute('data-copied', 'true');
                this.copyLabel.textContent = 'Copied';
            } else {
                this.copyBtn.removeAttribute('data-copied');
                this.copyLabel.textContent = 'Copy';
            }
            this.copyLabel.classList.remove('is-swapping');
        }, 85);
    }

    _startTimer(ms) {
        window.clearTimeout(this.dismissTimer);
        this.remainingMs = Math.max(800, ms);
        this.timerStart = Date.now();
        if (this.isHovered || document.hidden) return;
        this.dismissTimer = window.setTimeout(() => this.dismiss(), this.remainingMs);
    }

    _pauseTimer() {
        if (!this.dismissTimer) return;
        window.clearTimeout(this.dismissTimer);
        this.dismissTimer = null;
        const elapsed = Date.now() - this.timerStart;
        this.remainingMs = Math.max(800, this.remainingMs - elapsed);
    }

    _resumeTimer() {
        if (!this.isVisible || this.isHovered || document.hidden) return;
        this._startTimer(this.remainingMs);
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
        window.clearTimeout(this.hideTimer);
        window.clearTimeout(this.copyResetTimer);

        this.currentEmail = email;
        if (this.toastEmail) this.toastEmail.textContent = email;
        if (this.copyBtn) this.copyBtn.removeAttribute('data-copied');
        if (this.copyLabel) {
            this.copyLabel.classList.remove('is-swapping');
            this.copyLabel.textContent = 'Copy';
        }

        const alreadyShown = !this.toast.hidden && this.isVisible;
        this.toast.hidden = false;
        this.isVisible = true;

        if (!alreadyShown) {
            window.requestAnimationFrame(() => {
                this.toast?.classList.add('is-visible');
            });
        }

        this._startTimer(TOAST_DURATION_MS);
    }

    dismiss() {
        if (!this.toast || !this.isVisible) return;
        window.clearTimeout(this.dismissTimer);
        this.dismissTimer = null;
        this.isVisible = false;
        this.toast.classList.remove('is-visible');

        window.clearTimeout(this.hideTimer);
        this.hideTimer = window.setTimeout(() => {
            if (!this.isVisible && this.toast) {
                this.toast.hidden = true;
            }
        }, 200);
    }

    trigger(href) {
        const email = href.replace(/^mailto:/i, '').split('?')[0] || 'Thenotzedbutzed@gmail.com';
        this.audio?.playMenuHover?.();
        this._showToast(email);
        this._dispatchMailto(href, email);
    }
}
