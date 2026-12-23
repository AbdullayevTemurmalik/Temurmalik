/**
 * Procedural Web Audio synthesizer for the Full-Portfolio Cursor Swarm.
 * - Zero external audio assets or libraries.
 * - Strictly disabled by default; AudioContext created only on explicit user click.
 * - Throttled playback prevents clipping or fatigue during fast scrolling.
 */
export class CursorSwarmAudio {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private lastTickAt = 0;
  private lastSnapAt = 0;
  private lastChimeAt = 0;
  private noiseBuffer: AudioBuffer | null = null;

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
        // Mobile autoplay policy — retry on next user gesture
      });
    }

    this.playSnap(2, true);
    return true;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      this.ctx = new AudioCtx();
      const length = Math.floor(this.ctx.sampleRate * 0.035);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      this.noiseBuffer = buffer;
      return this.ctx;
    } catch {
      return null;
    }
  }

  public playTick(progress: number): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (now - this.lastTickAt < 155) return;
    this.lastTickAt = now;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "sine";
      const freq = 580 + Math.min(1, Math.max(0, progress)) * 320;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.15, t + 0.016);

      filter.type = "highpass";
      filter.frequency.setValueAtTime(420, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.012, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.026);
    } catch {
      // Ignore transient scheduling errors
    }
  }

  public playSnap(index: number, bypassThrottle = false): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (!bypassThrottle && now - this.lastSnapAt < 75) return;
    this.lastSnapAt = now;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const scale = [0, 2, 4, 7, 9, 12];
      const startFreq = 310 * Math.pow(2, scale[index % scale.length] / 12);

      osc.type = "triangle";
      osc.frequency.setValueAtTime(startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 0.52, t + 0.042);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.032, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.046);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);

      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        const bp = this.ctx.createBiquadFilter();
        const ng = this.ctx.createGain();
        src.buffer = this.noiseBuffer;
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(2300, t);
        bp.Q.setValueAtTime(1.8, t);
        ng.gain.setValueAtTime(0.015, t);
        ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(this.ctx.destination);
        src.start(t);
        src.stop(t + 0.022);
      }
    } catch {
      // Ignore transient scheduling errors
    }
  }

  public playComplete(): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = performance.now();
    if (now - this.lastChimeAt < 1400) return;
    this.lastChimeAt = now;

    try {
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = t + i * 0.06;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.028 - i * 0.005, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.4);
      });
    } catch {
      // Ignore transient scheduling errors
    }
  }

  public dispose(): void {
    this.enabled = false;
    this.noiseBuffer = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {
        // Ignore teardown errors
      });
      this.ctx = null;
    }
  }
}
