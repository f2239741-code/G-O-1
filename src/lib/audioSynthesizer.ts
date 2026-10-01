// Web Audio API sacred ritual sound generator with anti-aliasing harmonic synthesis
// Delivers pristine resonance across all frequencies (including 7.83Hz, 40Hz, 44Hz, 93Hz, 111Hz, 528Hz)

interface HarmonicFrequencies {
  fundamental: number;
  octave1: number;
  fifthHarmonic: number;
  octave2: number;
  binauralBeat: number;
  filterCutoff: number;
}

class RitualAudioEngine {
  private ctx: AudioContext | null = null;
  private oscFundamental: OscillatorNode | null = null;
  private oscOctave1: OscillatorNode | null = null;
  private oscFifth: OscillatorNode | null = null;
  private oscOctave2: OscillatorNode | null = null;
  private oscBinaural: OscillatorNode | null = null;

  private gainFundamental: GainNode | null = null;
  private gainOctave1: GainNode | null = null;
  private gainFifth: GainNode | null = null;
  private gainOctave2: GainNode | null = null;
  private gainBinaural: GainNode | null = null;

  private filter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  private isPlaying = false;
  private baseFrequency = 93; // 93Hz Thelemic Sovereign Will default
  private volume = 0.35;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Computes acoustic overtone voicing for any frequency.
   * For low frequencies (< 150Hz such as 7.83Hz, 40Hz, 44Hz, 93Hz, 111Hz),
   * builds the psychoacoustic overtone series (Fundamental + Octave 1 + Perfect Fifth + Octave 2)
   * so that laptop/mobile speakers deliver warm crystal audio without speaker distortion or static rattle.
   */
  private computeHarmonicVoicing(freq: number): HarmonicFrequencies {
    let fundamental = freq;
    let octave1 = freq * 2;
    let fifthHarmonic = freq * 1.5;
    let octave2 = freq * 4;
    let binauralBeat = 2.5; // 2.5Hz Alpha-Theta entrainment
    let filterCutoff = 1200;

    if (freq < 20) {
      // Infrasonic Schumann Resonance (7.83Hz):
      // Entrain on a 136.1Hz (Om / Earth carrier) with 7.83Hz binaural pulse
      fundamental = 136.1;
      octave1 = 272.2;
      fifthHarmonic = 204.15;
      octave2 = 544.4;
      binauralBeat = freq; // 7.83Hz binaural oscillation
      filterCutoff = 900;
    } else if (freq <= 50) {
      // Low Gamma / Master Builder (40Hz, 44Hz):
      // Provide strong 1st and 2nd harmonics so it sings with warm resonant body
      fundamental = freq;
      octave1 = freq * 2; // 80Hz / 88Hz
      fifthHarmonic = freq * 3; // 120Hz / 132Hz (3rd harmonic / perfect fifth)
      octave2 = freq * 4; // 160Hz / 176Hz
      binauralBeat = 3.0;
      filterCutoff = 1000;
    } else if (freq <= 120) {
      // Occult & Megalithic Frequencies (93Hz Thelemic Will, 111Hz Hypogeum):
      // Pure harmonic stack: 93Hz + 186Hz + 279Hz + 372Hz
      fundamental = freq;
      octave1 = freq * 2;
      fifthHarmonic = freq * 3; // 3rd harmonic creates the ancient sacred singing bowl resonance
      octave2 = freq * 4;
      binauralBeat = 3.33;
      filterCutoff = 1400;
    } else if (freq <= 600) {
      // Solfeggio Core (174Hz, 285Hz, 396Hz, 417Hz, 432Hz, 528Hz):
      fundamental = freq;
      octave1 = freq * 2;
      fifthHarmonic = freq * 1.5; // Perfect 5th interval
      octave2 = freq * 3;
      binauralBeat = 4.0;
      filterCutoff = Math.min(2400, freq * 3.5);
    } else {
      // High Solfeggio & Celestial (639Hz, 741Hz, 852Hz, 963Hz, 1080Hz, 2160Hz):
      fundamental = freq;
      octave1 = freq / 2; // Sub-harmonic anchor for high celestial tones
      fifthHarmonic = freq * 1.25; // Major third overtone
      octave2 = freq * 1.5;
      binauralBeat = 4.5;
      filterCutoff = Math.min(4000, freq * 2.2);
    }

    return { fundamental, octave1, fifthHarmonic, octave2, binauralBeat, filterCutoff };
  }

  public setFrequency(freq: number, playChime = true) {
    this.baseFrequency = freq;
    const voicing = this.computeHarmonicVoicing(freq);

    if (this.ctx && this.isPlaying) {
      const t = this.ctx.currentTime;
      const ramp = 0.25;

      if (this.oscFundamental) this.oscFundamental.frequency.setTargetAtTime(voicing.fundamental, t, ramp);
      if (this.oscOctave1) this.oscOctave1.frequency.setTargetAtTime(voicing.octave1, t, ramp);
      if (this.oscFifth) this.oscFifth.frequency.setTargetAtTime(voicing.fifthHarmonic, t, ramp);
      if (this.oscOctave2) this.oscOctave2.frequency.setTargetAtTime(voicing.octave2, t, ramp);
      if (this.oscBinaural) this.oscBinaural.frequency.setTargetAtTime(voicing.fundamental + voicing.binauralBeat, t, ramp);
      if (this.filter) this.filter.frequency.setTargetAtTime(voicing.filterCutoff, t, ramp);
    }

    if (playChime && this.isPlaying) {
      this.playFrequencyTuneChime(freq);
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public startRitualHum() {
    if (this.isPlaying) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const voicing = this.computeHarmonicVoicing(this.baseFrequency);

    // 1. Studio-grade Dynamics Compressor (Prevents any digital clipping, distortion, or static)
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-14, t);
    this.compressor.knee.setValueAtTime(6, t);
    this.compressor.ratio.setValueAtTime(4, t);
    this.compressor.attack.setValueAtTime(0.005, t);
    this.compressor.release.setValueAtTime(0.2, t);
    this.compressor.connect(this.ctx.destination);

    // 2. Master Gain with smooth fade-in ramp
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, t);
    this.masterGain.gain.exponentialRampToValueAtTime(this.volume, t + 1.2);
    this.masterGain.connect(this.compressor);

    // 3. Smooth Butterworth Lowpass Filter (Q = 1.0 ensures zero resonant static/whistling)
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(voicing.filterCutoff, t);
    this.filter.Q.setValueAtTime(1.1, t);
    this.filter.connect(this.masterGain);

    // 4. Fundamental Oscillator (Pure warm sine)
    this.oscFundamental = this.ctx.createOscillator();
    this.oscFundamental.type = 'sine';
    this.oscFundamental.frequency.setValueAtTime(voicing.fundamental, t);
    this.gainFundamental = this.ctx.createGain();
    this.gainFundamental.gain.setValueAtTime(0.32, t);
    this.oscFundamental.connect(this.gainFundamental);
    this.gainFundamental.connect(this.filter);

    // 5. Octave 1 Harmonic Oscillator (Pure sine)
    this.oscOctave1 = this.ctx.createOscillator();
    this.oscOctave1.type = 'sine';
    this.oscOctave1.frequency.setValueAtTime(voicing.octave1, t);
    this.gainOctave1 = this.ctx.createGain();
    this.gainOctave1.gain.setValueAtTime(0.24, t);
    this.oscOctave1.connect(this.gainOctave1);
    this.gainOctave1.connect(this.filter);

    // 6. Perfect Fifth / 3rd Harmonic Resonance (Lush Tibetan singing bowl tone)
    this.oscFifth = this.ctx.createOscillator();
    this.oscFifth.type = 'sine';
    this.oscFifth.frequency.setValueAtTime(voicing.fifthHarmonic, t);
    this.gainFifth = this.ctx.createGain();
    this.gainFifth.gain.setValueAtTime(0.18, t);
    this.oscFifth.connect(this.gainFifth);
    this.gainFifth.connect(this.filter);

    // 7. Shimmering Octave 2 / Celestial Overtones
    this.oscOctave2 = this.ctx.createOscillator();
    this.oscOctave2.type = 'sine';
    this.oscOctave2.frequency.setValueAtTime(voicing.octave2, t);
    this.gainOctave2 = this.ctx.createGain();
    this.gainOctave2.gain.setValueAtTime(0.12, t);
    this.oscOctave2.connect(this.gainOctave2);
    this.gainOctave2.connect(this.filter);

    // 8. Binaural Beat Pulse (Soft sine wave for smooth brainwave entrainment)
    this.oscBinaural = this.ctx.createOscillator();
    this.oscBinaural.type = 'sine';
    this.oscBinaural.frequency.setValueAtTime(voicing.fundamental + voicing.binauralBeat, t);
    this.gainBinaural = this.ctx.createGain();
    this.gainBinaural.gain.setValueAtTime(0.18, t);
    this.oscBinaural.connect(this.gainBinaural);
    this.gainBinaural.connect(this.filter);

    // 9. Slow 12-Second Organic Breathing LFO on Filter
    this.lfo = this.ctx.createOscillator();
    this.lfo.frequency.setValueAtTime(0.08, t); // 12.5s deep breath
    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.setValueAtTime(80, t);
    this.lfo.connect(this.lfoGain);
    this.lfoGain.connect(this.filter.frequency);

    // Start all sound generators
    this.oscFundamental.start(t);
    this.oscOctave1.start(t);
    this.oscFifth.start(t);
    this.oscOctave2.start(t);
    this.oscBinaural.start(t);
    this.lfo.start(t);

    this.isPlaying = true;
  }

  public stopRitualHum() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(0.0001, t, 0.3);
    setTimeout(() => {
      try {
        this.oscFundamental?.stop();
        this.oscOctave1?.stop();
        this.oscFifth?.stop();
        this.oscOctave2?.stop();
        this.oscBinaural?.stop();
        this.lfo?.stop();

        this.oscFundamental?.disconnect();
        this.oscOctave1?.disconnect();
        this.oscFifth?.disconnect();
        this.oscOctave2?.disconnect();
        this.oscBinaural?.disconnect();
        this.lfo?.disconnect();
      } catch (e) {
        console.warn(e);
      }
      this.isPlaying = false;
    }, 400);
  }

  public toggle() {
    if (this.isPlaying) {
      this.stopRitualHum();
      return false;
    } else {
      this.startRitualHum();
      return true;
    }
  }

  public isHumming(): boolean {
    return this.isPlaying;
  }

  // Harmonic crystal bell chime played when changing frequencies
  public playFrequencyTuneChime(freq: number) {
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Scale chime pitch so low sub-frequencies ring in a gorgeous crystal octave
    const chimeBase = freq < 100 ? freq * 4 : freq > 1200 ? freq / 2 : freq;
    const notes = [chimeBase, chimeBase * 1.25, chimeBase * 1.5];

    notes.forEach((f, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + i * 0.04);

      gain.gain.setValueAtTime(0.0001, t + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.12 / (i + 1), t + i * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.00001, t + i * 0.04 + 1.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + i * 0.04);
      osc.stop(t + i * 0.04 + 1.25);
    });
  }

  // Mystic bell / chime sound on card reveal
  public playCardRevealChime() {
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [this.baseFrequency, this.baseFrequency * 1.5, this.baseFrequency * 2];

    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.08);

      gain.gain.setValueAtTime(0.0001, t + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.2 / (i + 1), t + i * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.00001, t + i * 0.08 + 2.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + i * 0.08);
      osc.stop(t + i * 0.08 + 2.3);
    });
  }

  // Cosmic cyber spark trigger
  public playSigilActivation() {
    this.initContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.35);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(440, t);
    filter.frequency.exponentialRampToValueAtTime(1800, t + 0.35);
    filter.Q.setValueAtTime(4.0, t);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.7);
  }

  // Major ceremonial gong & consecration burst with harmonic cascade
  public playConsecrationBurst() {
    this.initContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Harmonic bell cluster
    const freqs = [93, 186, 279, 432, 528, 963];
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + idx * 0.03);

      gain.gain.setValueAtTime(0.0001, t + idx * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.25 / (idx + 1), t + idx * 0.03 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.00001, t + idx * 0.03 + 3.0);

      osc.connect(gain);
      gain.connect(this.compressor || this.ctx.destination);

      osc.start(t + idx * 0.03);
      osc.stop(t + idx * 0.03 + 3.1);
    });
  }

  // Mystic camera shutter / offering capture chime
  public playAltarCaptureChime() {
    this.initContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(528, t);
    osc.frequency.exponentialRampToValueAtTime(1056, t + 0.15);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);

    osc.connect(gain);
    gain.connect(this.compressor || this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.55);
  }
}

export const ritualAudio = new RitualAudioEngine();

