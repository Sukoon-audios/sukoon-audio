/**
 * Sukoon Audio — Web Audio Soundscape & Media Engine
 * Plays real recorded audio files (with AnalyserNode frequency extraction)
 * and falls back to procedural ambient synthesis for generative sessions.
 */

class SukoonAudioEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.masterGain = null;
    this.audioElement = null;
    this.mediaSource = null;
    this.isPlaying = false;
    this.currentTrack = null;
    this.loadedTrackId = null;
    this.currentTime = 0;
    this.duration = 1800;
    this.timerInterval = null;
    this.onTimeUpdate = null;
    this.onStateChange = null;
    this.onTrackEnded = null;
    this.onBufferingChange = null;
    this.preloadedUrls = new Set();
    this.playbackRate = 0.5;

    // Seek synchronization state
    this.isSeeking = false;
    this.lastSeekTimestamp = 0;

    // Active synth references
    this.oscillators = [];
    this.noiseNode = null;
    this.filterNode = null;
  }

  getDuration() {
    if (this.audioElement && Number.isFinite(this.audioElement.duration) && this.audioElement.duration > 0) {
      return this.audioElement.duration;
    }
    if (this.currentTrack && Number.isFinite(this.currentTrack.durationSec) && this.currentTrack.durationSec > 0) {
      return this.currentTrack.durationSec;
    }
    return Number.isFinite(this.duration) && this.duration > 0 ? this.duration : 229;
  }

  preloadTrack(track) {
    if (!track || !track.audioUrl || this.preloadedUrls.has(track.audioUrl)) {
      return;
    }
    this.preloadedUrls.add(track.audioUrl);
    fetch(track.audioUrl, {
      headers: { Range: 'bytes=0-524287' }
    }).catch(() => {});
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.85;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Create audio element for real audio tracks
      this.audioElement = new Audio();
      this.audioElement.preload = 'auto';
      this.audioElement.crossOrigin = 'anonymous';
      this.applyPlaybackRate();

      try {
        this.mediaSource = this.ctx.createMediaElementSource(this.audioElement);
        this.mediaSource.connect(this.masterGain);
      } catch (e) {
        console.warn('MediaElementSource initialization warning:', e);
      }

      this.audioElement.addEventListener('seeking', () => {
        this.isSeeking = true;
      });

      this.audioElement.addEventListener('seeked', () => {
        this.isSeeking = false;
        this.lastSeekTimestamp = performance.now();
        if (Number.isFinite(this.audioElement.currentTime)) {
          this.currentTime = this.audioElement.currentTime;
        }
        if (this.onTimeUpdate) {
          this.onTimeUpdate(this.currentTime, this.getDuration());
        }
      });

      this.audioElement.addEventListener('loadedmetadata', () => {
        this.applyPlaybackRate();
        if (Number.isFinite(this.audioElement.duration) && this.audioElement.duration > 0) {
          this.duration = this.audioElement.duration;
          if (this.onTimeUpdate) {
            this.onTimeUpdate(this.currentTime, this.duration);
          }
        }
      });

      this.audioElement.addEventListener('play', () => {
        this.applyPlaybackRate();
      });

      this.audioElement.addEventListener('timeupdate', () => {
        // Discard any timeupdate that fires while seeking or within seek grace window
        if (this.isSeeking || this.audioElement.seeking) {
          return;
        }
        if (performance.now() - this.lastSeekTimestamp < 350) {
          if (Math.abs(this.audioElement.currentTime - this.currentTime) > 1.5) {
            return;
          }
        }

        if (this.currentTrack && this.currentTrack.audioUrl) {
          this.currentTime = this.audioElement.currentTime;
          this.duration = this.getDuration();
          if (this.onTimeUpdate) {
            this.onTimeUpdate(this.currentTime, this.duration);
          }
        }
      });

      this.audioElement.addEventListener('waiting', () => {
        if (this.isPlaying && this.onBufferingChange) {
          this.onBufferingChange(true);
        }
      });

      this.audioElement.addEventListener('playing', () => {
        if (this.onBufferingChange) {
          this.onBufferingChange(false);
        }
      });

      this.audioElement.addEventListener('canplay', () => {
        if (this.onBufferingChange) {
          this.onBufferingChange(false);
        }
      });

      this.audioElement.addEventListener('ended', () => {
        this.pauseTrack();
        this.currentTime = 0;
        if (this.onTimeUpdate) {
          this.onTimeUpdate(0, this.duration);
        }
        if (this.onTrackEnded) {
          this.onTrackEnded();
        }
      });
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  applyPlaybackRate() {
    if (!this.audioElement) return;
    this.audioElement.defaultPlaybackRate = this.playbackRate;
    this.audioElement.playbackRate = this.playbackRate;
    if ('preservesPitch' in this.audioElement) {
      this.audioElement.preservesPitch = true;
    }
    if ('mozPreservesPitch' in this.audioElement) {
      this.audioElement.mozPreservesPitch = true;
    }
    if ('webkitPreservesPitch' in this.audioElement) {
      this.audioElement.webkitPreservesPitch = true;
    }
  }

  playTrack(track) {
    this.ensureContext();
    const isDifferentTrack =
      (this.loadedTrackId !== null && this.loadedTrackId !== track.id) ||
      (this.currentTrack !== null && this.currentTrack.id !== track.id);
    this.currentTrack = track;
    this.isPlaying = true;

    if (track.audioUrl) {
      // PLAY REAL RECORDED AUDIO FILE
      this.stopActiveSynth();
      this.stopTimer();

      const isNewSource = !this.audioElement.src || (!this.audioElement.src.endsWith(track.audioUrl) && this.audioElement.src !== track.audioUrl);
      if (isNewSource || isDifferentTrack) {
        if (isDifferentTrack) {
          this.currentTime = 0;
        }
        this.isSeeking = false;
        this.lastSeekTimestamp = 0;
        this.loadedTrackId = track.id;
        this.audioElement.src = track.audioUrl;
        this.applyPlaybackRate();
        this.audioElement.currentTime = this.currentTime > 0 ? this.currentTime : 0;
        if (this.onTimeUpdate) {
          this.onTimeUpdate(this.currentTime, track.durationSec || 229);
        }
      }

      this.duration = track.durationSec || 229;
      this.applyPlaybackRate();
      if (this.onBufferingChange && this.audioElement.readyState < 3) {
        this.onBufferingChange(true);
      }
      this.audioElement.play().catch(err => {
        if (this.onBufferingChange) this.onBufferingChange(false);
        console.warn('Playback play request intercepted:', err);
      });

      if (this.onStateChange) this.onStateChange(true, track);
      return;
    }

    // PROCEDURAL AMBIENT SYNTH FALLBACK
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.stopActiveSynth();
    this.duration = track.durationSec || 1800;

    const baseFreq = track.freq || 108.0;
    const now = this.ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.01, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.75, now + 2.5);

    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(450, now);
    this.filterNode.Q.setValueAtTime(1.8, now);
    this.filterNode.connect(this.masterGain);

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, now);
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(180, now);
    lfo.connect(lfoGain);
    lfoGain.connect(this.filterNode.frequency);
    lfo.start();
    this.oscillators.push(lfo);

    const chordRatios = [1.0, 1.25, 1.5, 2.0, 2.25];
    chordRatios.forEach((ratio, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      const detune = (idx - 2) * 2.5;
      osc.frequency.setValueAtTime(baseFreq * ratio, now);
      osc.detune.setValueAtTime(detune, now);
      const amp = 0.28 / (idx + 1);
      oscGain.gain.setValueAtTime(amp, now);
      osc.connect(oscGain);
      oscGain.connect(this.filterNode);
      osc.start();
      this.oscillators.push(osc);
    });

    this.createPinkNoise(now);
    this.startTimer();
    if (this.onStateChange) this.onStateChange(true, track);
  }

  pauseTrack() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.stopActiveSynth();
    this.stopTimer();
    if (this.onStateChange) this.onStateChange(false, this.currentTrack);
  }

  resumeTrack() {
    if (this.currentTrack) {
      if (this.currentTrack.audioUrl && this.audioElement) {
        this.ensureContext();
        const needsSourceUpdate = !this.audioElement.src || (!this.audioElement.src.endsWith(this.currentTrack.audioUrl) && this.audioElement.src !== this.currentTrack.audioUrl);
        if (needsSourceUpdate) {
          this.playTrack(this.currentTrack);
          return;
        }
        this.isPlaying = true;
        this.applyPlaybackRate();
        this.audioElement.play().catch(e => console.warn(e));
        if (this.onStateChange) this.onStateChange(true, this.currentTrack);
      } else {
        this.playTrack(this.currentTrack);
      }
    }
  }

  seek(ratio) {
    const dur = this.getDuration();
    if (!Number.isFinite(dur) || dur <= 0) return;

    const clampedRatio = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
    const targetTime = Math.max(0, Math.min(dur, clampedRatio * dur));

    this.currentTime = targetTime;
    this.duration = dur;
    this.lastSeekTimestamp = performance.now();

    if (this.currentTrack && this.currentTrack.audioUrl && this.audioElement) {
      this.isSeeking = true;
      try {
        this.audioElement.currentTime = targetTime;
      } catch (e) {
        console.warn('Seek error on audioElement:', e);
        this.isSeeking = false;
      }
    }

    if (this.onTimeUpdate) {
      this.onTimeUpdate(this.currentTime, this.duration);
    }
  }

  seekToTime(seconds) {
    const dur = this.getDuration();
    if (!Number.isFinite(dur) || dur <= 0) return;
    const clamped = Math.max(0, Math.min(dur, Number.isFinite(seconds) ? seconds : 0));
    this.seek(clamped / dur);
  }

  setVolume(vol) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(vol, this.ctx.currentTime);
    }
  }

  startTimer() {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      this.currentTime += 1;
      if (this.currentTime >= this.duration) {
        this.currentTime = 0;
        this.pauseTrack();
        if (this.onTimeUpdate) {
          this.onTimeUpdate(0, this.duration);
        }
        if (this.onTrackEnded) {
          this.onTrackEnded();
        }
        return;
      }
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.currentTime, this.duration);
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  stopActiveSynth() {
    this.oscillators.forEach(osc => {
      try { osc.stop(); osc.disconnect(); } catch (e) {}
    });
    this.oscillators = [];

    if (this.noiseNode) {
      try { this.noiseNode.stop(); this.noiseNode.disconnect(); } catch (e) {}
      this.noiseNode = null;
    }
  }

  createPinkNoise(now) {
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(320, now);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, now);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start();
    this.noiseNode = whiteNoise;
  }

  getFrequencyData() {
    if (!this.analyser) {
      return new Uint8Array(32);
    }
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }
}

window.SukoonAudioEngine = SukoonAudioEngine;
