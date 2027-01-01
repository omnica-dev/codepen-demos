import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DEPARTMENTS } from '../data/departments.js';
import { CTA, mailto } from '../components/shared.jsx';

const STATIONS = [
  ...DEPARTMENTS.map((d) => ({ f: d.freq, name: d.name, slug: d.slug, tag: d.tagline, list: d.examples })),
  { f: 107.1, name: 'The Price List', slug: null, tag: 'Clear published pricing, no surprises — customers hate surprises, so do we.', list: ['Landing Page $249 · Starter $499', 'Business $749 · Tool/App $999+', 'Care $49/$79/$99/mo · 14-day tool pilots'] },
];
const MIN = 88, MAX = 108, LOCK = 0.8;

export default function Radio() {
  const [freq, setFreq] = useState(88.1);
  const [sound, setSound] = useState(false);
  const audioRef = useRef(null);
  const scopeRef = useRef(null);
  const reduced = useMemo(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  const { station, dist } = useMemo(() => {
    let best = null, d = 1e9;
    for (const s of STATIONS) { const dd = Math.abs(s.f - freq); if (dd < d) { d = dd; best = s; } }
    return { station: best, dist: d };
  }, [freq]);
  let signal = Math.max(0, 1 - dist / 1.15); signal = signal * signal * (3 - 2 * signal);
  const locked = signal >= LOCK ? station : null;

  const tuneTo = (target) => {
    if (reduced) { setFreq(target); return; }
    const from = freq, t0 = performance.now(), dur = 650;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); setFreq(from + (target - from) * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  useEffect(() => { if (!reduced) { const id = setTimeout(() => tuneTo(96.5), 700); return () => clearTimeout(id); } }, []); // eslint-disable-line

  // Waveform scope (ported from static script.js drawScope)
  useEffect(() => {
    let raf, phase = 0;
    const draw = () => {
      const cv = scopeRef.current; if (!cv) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = cv.clientWidth * dpr, h = 150 * dpr;
      if (cv.width !== w) { cv.width = w; cv.height = h; }
      const ctx = cv.getContext('2d'); phase += reduced ? 0.004 : 0.03;
      ctx.clearRect(0, 0, w, h);
      const bars = 56, bw = w / bars;
      for (let i = 0; i < bars; i++) {
        const center = Math.exp(-Math.pow((i - bars / 2) / 7, 2));
        const noise = Math.random() * (1 - signal);
        const bh = (noise * 0.55 + center * signal * (0.75 + 0.25 * Math.sin(phase * 2 + i))) * h * 0.42;
        ctx.fillStyle = `rgba(77,232,255,${0.25 + 0.65 * Math.max(noise, center * signal)})`;
        ctx.fillRect(i * bw + 1, h * 0.46 - bh, bw - 2, bh);
      }
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const t = x / w;
        const y = h * 0.76 + Math.sin(t * Math.PI * 10 + phase * 3) * h * 0.17 * signal + (Math.random() - 0.5) * h * 0.34 * (1 - signal);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = signal >= LOCK ? '#ffb347' : 'rgba(159,176,216,.8)';
      ctx.lineWidth = Math.max(1.5, h / 90); ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [signal, reduced]);

  // Optional sound: static noise + tone, off until user turns it on (ported)
  useEffect(() => {
    const a = audioRef.current; if (!a) return;
    const t = a.ctx.currentTime;
    a.noiseGain.gain.setTargetAtTime((1 - signal) * 0.14, t, 0.08);
    a.toneGain.gain.setTargetAtTime(signal >= LOCK ? 0.035 : signal * 0.012, t, 0.08);
    if (locked) a.tone.frequency.setTargetAtTime(220 + STATIONS.indexOf(locked) * 55, t, 0.1);
  }, [signal, locked]);

  const toggleSound = () => {
    if (!audioRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
      const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = 1800;
      const noiseGain = ctx.createGain(); noiseGain.gain.value = 0;
      noise.connect(filter).connect(noiseGain).connect(ctx.destination); noise.start();
      const tone = ctx.createOscillator(); tone.type = 'sine'; tone.frequency.value = 330;
      const toneGain = ctx.createGain(); toneGain.gain.value = 0;
      tone.connect(toneGain).connect(ctx.destination); tone.start();
      audioRef.current = { ctx, noiseGain, tone, toneGain };
    }
    const on = !sound; setSound(on);
    if (on) audioRef.current.ctx.resume(); else audioRef.current.ctx.suspend();
  };

  const clamp = (f) => Math.min(MAX, Math.max(MIN, f));
  const angle = -135 + ((freq - MIN) / (MAX - MIN)) * 270;

  return (
    <main className="wrap radio">
      <header className="top"><span className="callsign">◉ ASR—FM</span><span className="muted">broadcasting from somewhere in the universe</span>
        <button type="button" className="btn ghost" aria-pressed={sound} onClick={toggleSound}>{sound ? '🔊 Sound: on (tap to mute)' : '🔇 Sound: off'}</button></header>
      <p className="eyebrow">“Fascinated by radio and the universe.”</p>
      <h1>Tune the dial.<br />Find <em>Omnica.</em></h1>
      <p className="lede">Seven departments and one very clear price list are hiding in the static between 88 and 108 MHz. Drag the knob, use your arrow keys, or slide — when a station locks in, you’ll know.</p>

      <section className="receiver" aria-label="Radio receiver">
        <div className="glass">
          <div className="readout-row">
            <div className="freq">{freq.toFixed(2)}<small> MHz · FM</small></div>
            <div className={locked ? 'lock locked' : 'lock'} aria-live="polite">{locked ? `◉ LOCKED — ${locked.name} ${locked.f.toFixed(1)}` : signal > 0.35 ? '◐ something out there… keep sweeping' : '··· searching the static ···'}</div>
            <div className="signal"><span>SIGNAL</span><span className="bars" aria-hidden="true">{[0,1,2,3,4].map((i) => <i key={i} className={signal * 5 > i ? (i >= 3 ? 'on hot' : 'on') : ''} />)}</span><span>{Math.round(signal * 100)}%</span></div>
          </div>
          <canvas ref={scopeRef} className="scope" height="150" role="img" aria-label="Live waveform and spectrum display" />
          <div className="band" aria-hidden="true">
            {STATIONS.map((s) => <span key={s.f} className={s === station && signal > 0.35 ? 'station-mark near' : 'station-mark'} style={{ left: `${((s.f - MIN) / (MAX - MIN)) * 100}%` }} />)}
            <div className="needle" style={{ left: `${((freq - MIN) / (MAX - MIN)) * 100}%` }} />
          </div>
          <div className="band-scale" aria-hidden="true"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
        </div>
        <div className="controls">
          <div className="knob-zone">
            <div className="knob" tabIndex="0" role="slider" aria-label="Tuning dial. Use left and right arrow keys to tune."
              aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={freq.toFixed(2)} aria-valuetext={`${freq.toFixed(2)} megahertz${locked ? `, locked on ${locked.name}` : ''}`}
              onWheel={(e) => setFreq(clamp(freq + (e.deltaY < 0 ? 0.08 : -0.08)))}
              onKeyDown={(e) => { const step = e.shiftKey ? 0.5 : 0.05;
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setFreq(clamp(freq + step)); e.preventDefault(); }
                if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setFreq(clamp(freq - step)); e.preventDefault(); }
                if (e.key === 'Home') setFreq(MIN); if (e.key === 'End') setFreq(MAX); }}>
              <span className="knob-pointer" style={{ transform: `rotate(${angle}deg)` }} aria-hidden="true" />
              <span className="knob-cap" aria-hidden="true">TUNE</span>
            </div>
            <p className="hint">scroll on knob · ← → keys</p>
          </div>
          <div className="slider-zone">
            <label htmlFor="freqSlider">Fine tuning</label>
            <input id="freqSlider" type="range" min={MIN} max={MAX} step="0.01" value={freq} aria-label="Frequency in megahertz" onChange={(e) => setFreq(parseFloat(e.target.value))} />
            <div className="presets" role="group" aria-label="Station presets"><span>PRESETS</span>
              {STATIONS.map((s) => <button key={s.f} type="button" className={s === locked ? 'preset active' : 'preset'} aria-label={`Tune to ${s.f.toFixed(1)} — ${s.name}`} onClick={() => tuneTo(s.f)}>{s.f.toFixed(1)}</button>)}
            </div>
            <p className="hint">Presets jump straight there — or hunt through the static like it’s 1974.</p>
          </div>
        </div>
      </section>

      <section className="station card" aria-live="polite" aria-label="Station now playing">
        {!locked ? (<div><p className="static-big">▓▒░ STATIC ░▒▓</p><p>No station locked. Sweep slowly — strong signals announce themselves in the meter before the card appears.</p></div>) : (
          <div>
            <div className="station-head"><span className="badge">{locked.f.toFixed(1)} FM</span><span className="on-air">● ON AIR</span></div>
            <h2>{locked.name}</h2><p className="lede">{locked.tag}</p>
            <ul>{locked.list.map((x) => <li key={x}>{x}</li>)}</ul>
            <p>{locked.slug
              ? <a className="btn big" href={`#/departments/${locked.slug}`}>Visit {locked.name} — products, demos &amp; pricing →</a>
              : <a className="btn big" href="#/departments">Browse all seven departments →</a>}</p>
            <p><a className="btn" href={mailto(locked.name === 'R&D' ? 'R&D pilot waitlist' : `Omnica — ${locked.name} (found you at ${locked.f.toFixed(1)} FM)`)}>
              {locked.name === 'R&D' ? 'Join the R&D pilot waitlist →' : locked.name === 'The Price List' ? 'Start with a $249 landing page →' : `Talk to ${locked.name} →`}</a></p>
            <p className="fine"><a href="#/departments">All seven department pages</a> · <a href="https://omnica-site.vercel.app">Main Omnica site (placeholder URL)</a></p>
          </div>)}
      </section>
      <CTA title="Found your station? Start with a $249 landing page" subject="Omnica — I found you on the dial, start my build" />
      <p className="fine">Interactive demo: stations and signal are simulated in your browser; no audio is recorded and nothing is sent.</p>
    </main>
  );
}
