/**
 * Crisp, clearly audible, zero-buzz Web Audio synthesizer for the 8 AI specialists.
 * - Tuned specifically for laptop & phone speakers (400–2200Hz sweet spot, NOT sub-bass).
 * - Pure sine envelopes through a gentle 3200Hz low-pass filter (no harsh welding buzz).
 * - Auto-disconnects finished nodes for zero leaks.
 */

export class CursorSwarmAudio {
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private enabled = true;
  private lastTypeAt = 0;
  private lastSnapAt = 0;
  private lastScrollAt = 0;
  private lastChimeAt = 0;
  private noteIdx = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): boolean {
    this.enabled = next;
    if (!next) return false;

    const ctx = this.ensureContext();
    if (!ctx) {
      this.enabled = false;
      return false;
    }

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {
        // Retry on next gesture
      });
    }

    this.playSnap(0, true);
    return true;
  }

  public unlockFromGesture(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {
        // Retry on next gesture
      });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx && this.bus) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3200, ctx.currentTime);
      filter.Q.setValueAtTime(0.5, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.9, ctx.currentTime);

      filter.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.bus = filter;
      return ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    startFreq: number,
    endFreq: number,
    volume: number,
    durationSec: number,
    attackSec = 0.005,
    delaySec = 0
  ): void {
    const ctx = this.ctx;
    const bus = this.bus;
    if (!ctx || !bus || ctx.state !== "running") return;

    try {
      const start = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, start);
      if (endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + durationSec);
      }

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + attackSec);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

      osc.connect(gain);
      gain.connect(bus);

      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };

      osc.start(start);
      osc.stop(start + durationSec + 0.02);
    } catch {
      // Ignore transient scheduling errors
    }
  }

  /**
   * Clean tactile scroll blip (manual user scrolling only).
   */
  public playTick(progress: number): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (now - this.lastScrollAt < 220) return;
    this.lastScrollAt = now;

    const base = 360 + Math.min(1, Math.max(0, progress)) * 180;
    this.playTone(base, base * 0.72, 0.075, 0.036, 0.004);
  }

  /**
   * Crisp, audible mechanical key tap for live typing (tuned for laptop & phone speakers).
   */
  public playTypeTick(pitchOffset = 0): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (now - this.lastTypeAt < 165) return;
    this.lastTypeAt = now;

    const freqs = [440, 494, 523, 587];
    const f = freqs[(pitchOffset + this.noteIdx++) % freqs.length];
    this.playTone(f, f * 0.62, 0.11, 0.042, 0.004);
  }

  /**
   * Satisfying warm pop when a card, button, or image locks into place.
   */
  public playSnap(index: number, bypassThrottle = false): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (!bypassThrottle && now - this.lastSnapAt < 210) return;
    this.lastSnapAt = now;

    const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
    const f = scale[index % scale.length];
    this.playTone(f, f * 0.88, 0.14, 0.095, 0.005);
  }

  /**
   * Clear, uplifting 3-note chime when the entire portfolio finishes building.
   */
  public playComplete(): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (now - this.lastChimeAt < 2200) return;
    this.lastChimeAt = now;

    this.playTone(523.25, 523.25, 0.14, 0.42, 0.008, 0);    // C5
    this.playTone(659.25, 659.25, 0.13, 0.46, 0.008, 0.09); // E5
    this.playTone(783.99, 783.99, 0.12, 0.56, 0.008, 0.18); // G5
  }

  public dispose(): void {
    this.enabled = false;
    this.bus = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {
        // Ignore teardown errors
      });
      this.ctx = null;
    }
  }
}
