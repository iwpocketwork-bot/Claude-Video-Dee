import React from 'react';
import {Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-sans/800.css';
import '@fontsource/dm-sans/900.css';

// ===== "Info Explainer" kit — 2D flat infographic, BM voiceover + karaoke subtitle =====
export const FPS = 30;
export const font = "'DM Sans', sans-serif";
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0→1 between frames a and b */
export const k = (f: number, a: number, b: number, e = ease) => interpolate(f, [a, b], [0, 1], {...cl, easing: e});
/** 1 while f in [a,b], fades over `fade` frames at both ends */
export const vis = (f: number, a: number, b: number, fade = 10) =>
  Math.min(k(f, a, a + fade, Easing.linear), 1 - k(f, b - fade, b, Easing.linear));
export const useSpr = (delay: number, damping = 12, stiffness = 140) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay + 5, fps, config: {damping, stiffness}});
};
export const fr = (s: number) => Math.round(s * FPS);

export type Phrase = {text: string; start: number; end: number};
export type VoData = {duration: number; phrases: Phrase[]};

/** Karaoke subtitle pill: words light up as they are spoken (timing weighted by word length) */
export const Caption: React.FC<{phrases: Phrase[]; accent: string; ink?: string; bottom?: number}> = ({phrases, accent, ink = '#14213d', bottom = 400}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let idx = -1;
  phrases.forEach((p, i) => {
    if (p.start - 0.06 <= t) idx = i;
  });
  if (idx < 0) return null;
  const p = phrases[idx];
  const words = p.text.split(/\s+/);
  const weights = words.map((w) => w.length + 1.5);
  const total = weights.reduce((a, b) => a + b, 0);
  const dur = p.end - p.start;
  let acc = 0;
  const bounds = weights.map((w) => {
    const s = p.start + (acc / total) * dur;
    acc += w;
    return [s, p.start + (acc / total) * dur] as [number, number];
  });
  const enter = k(f, fr(p.start) - 4, fr(p.start) + 4);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom, display: 'flex', justifyContent: 'center', opacity: Math.min(1, enter + 0.2), transform: `translateY(${(1 - enter) * 14}px) scale(${0.96 + enter * 0.04})`}}>
      <div
        style={{
          fontFamily: font,
          fontSize: 58,
          fontWeight: 800,
          letterSpacing: -1,
          padding: '22px 44px',
          borderRadius: 999,
          background: 'rgba(255,255,255,.95)',
          boxShadow: '0 14px 40px rgba(20,33,61,.18)',
          maxWidth: 960,
          textAlign: 'center',
          lineHeight: 1.12,
        }}
      >
        {words.map((w, i) => {
          const [s, e] = bounds[i];
          const state = t >= e ? 'done' : t >= s ? 'now' : 'next';
          return (
            <span key={i} style={{color: state === 'next' ? '#a9b2c3' : state === 'now' ? accent : ink, transition: 'none'}}>
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Top tag + step progress */
export const Tag: React.FC<{label: string; color: string; ink?: string}> = ({label, color, ink = '#fff'}) => (
  <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{fontFamily: font, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: ink, background: color, padding: '12px 30px', borderRadius: 999}}>{label}</div>
  </div>
);

export const Steps: React.FC<{n: number; active: number; color: string; track?: string; at: number[]}> = ({n, active, color, track = 'rgba(20,33,61,.12)', at}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 372, left: 150, right: 150, display: 'flex', gap: 14}}>
      {Array.from({length: n}).map((_, i) => (
        <div key={i} style={{flex: 1, height: 14, borderRadius: 7, background: track, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${(f >= at[i] ? k(f, at[i], at[i] + 14) : 0) * 100}%`, background: color, borderRadius: 7, opacity: i <= active ? 1 : 0.5}} />
        </div>
      ))}
    </div>
  );
};

/** Big title that swaps per scene with a slide/blur transition */
export const Title: React.FC<{items: {text: string; a: number; b: number; color?: string; size?: number}[]; ink: string; top?: number}> = ({items, ink, top = 230}) => {
  const f = useCurrentFrame();
  return (
    <>
      {items.map((it, i) => {
        const inn = k(f, it.a, it.a + 3);
        const out = k(f, it.b, it.b + 3);
        const o = inn * (1 - out);
        if (o <= 0.001) return null;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top,
              left: 40,
              right: 40,
              textAlign: 'center',
              whiteSpace: 'pre-line',
              fontFamily: font,
              fontWeight: 900,
              fontSize: it.size ?? 92,
              lineHeight: 1.02,
              letterSpacing: -3,
              color: it.color ?? ink,
              opacity: o,
              transform: `translateY(${(1 - inn) * 20 - out * 10}px)`,
              filter: `blur(${(1 - inn) * 4 + out * 3}px)`,
            }}
          >
            {it.text}
          </div>
        );
      })}
    </>
  );
};

export const Sfx: React.FC<{list: [number, string, number?][]}> = ({list}) => (
  <>
    {list.map(([fr0, name, vol], i) => (
      <Sequence key={i} from={Math.max(0, fr0)} durationInFrames={60} layout="none">
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol ?? 0.35} />
      </Sequence>
    ))}
  </>
);

export const money = (v: number) => 'RM ' + Math.round(v).toLocaleString('en-US');

// Fade in only; the scene stays fully opaque until the next scene (drawn above it) has faded in.
export const visIn = (f: number, a: number, b: number, fade0 = 8) => {
  const fade = Math.min(fade0, 2);
  return f > b + fade ? 0 : k(f, a, a + fade, Easing.linear);
};
