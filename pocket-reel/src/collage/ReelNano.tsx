import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import {WORDS} from './words';

// Style 08 "Pocket Collage" — editorial collage typography (ref: typography motion poster):
// light grey vignette page, cut-out speaker, one lime shape per beat, halftone collage props,
// big/small mixed kinetic words synced to the voice. Content: the speaker's talk about ChatGPT "Dot".
const C = {
  lime: '#f7fd92',
  limeHot: '#eefc5a',
  ink: '#111214',
  grey: '#8b8b92',
  font: "'Poppins', sans-serif",
  mono: "'JetBrains Mono', monospace",
};
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const io = Easing.bezier(0.65, 0, 0.35, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const k = (f: number, a: number, b: number, e = ease) => interpolate(f, [a, b], [0, 1], {...cl, easing: e});
const useSpr = (frame: number, damping = 13, stiffness = 170) => {
  const {fps} = useVideoConfig();
  return spring({frame, fps, config: {damping, stiffness}});
};
const s = (x: number) => Math.round(x * 30);
const W = (i: number) => s(WORDS[i][1]);

const VIDEO_END = s(78.95);
export const NANO_TOTAL = VIDEO_END + s(2.5);

// display spelling fixes for words the transcript heard differently
const FIX: Record<string, string> = {chatGBT: 'ChatGPT', DoT: 'Dot', sebagian: 'sebahagian', tim: 'team', berbuat: 'boleh buat', '-macam': '-macam', adu: 'ada', Nadi: 'Menarik', in: 'kan?'};
const shown = (i: number) => FIX[WORDS[i][0]] ?? WORDS[i][0];

type Shape = 'circle' | 'band' | 'panel' | 'brackets' | 'none';
type Prop = 'dot' | 'agent' | 'band' | 'nametag' | 'question' | 'computer' | 'apps' | 'offline' | 'report' | 'many' | 'explore' | 'calendar' | 'google' | 'team' | 'none';
// beats: word range, emphasised words, lime shape, collage prop, where the speaker stands
const BEATS: {a: number; b: number; big: number[]; chip?: number[]; shape: Shape; prop: Prop; dx: number; zoom: number}[] = [
  {a: 0, b: 8, big: [5, 6], shape: 'none', prop: 'none', dx: 0, zoom: 1},
  {a: 9, b: 9, big: [9], chip: [9], shape: 'circle', prop: 'dot', dx: 0, zoom: 1.12},
  {a: 10, b: 21, big: [14, 15, 16], shape: 'panel', prop: 'agent', dx: -150, zoom: 1},
  {a: 22, b: 31, big: [24, 25, 30], shape: 'band', prop: 'none', dx: 130, zoom: 1},
  {a: 32, b: 43, big: [40], chip: [40], shape: 'circle', prop: 'nametag', dx: -140, zoom: 1.05},
  {a: 44, b: 52, big: [45], shape: 'brackets', prop: 'question', dx: 0, zoom: 1},
  {a: 53, b: 59, big: [57, 58], shape: 'panel', prop: 'computer', dx: 150, zoom: 1},
  {a: 60, b: 68, big: [62, 68], shape: 'band', prop: 'apps', dx: -140, zoom: 1},
  {a: 69, b: 75, big: [71, 72], shape: 'brackets', prop: 'offline', dx: 0, zoom: 1.06},
  {a: 76, b: 90, big: [82, 83, 85, 88], shape: 'panel', prop: 'report', dx: 150, zoom: 1},
  {a: 91, b: 97, big: [92, 93], shape: 'circle', prop: 'none', dx: 0, zoom: 1.1},
  {a: 98, b: 107, big: [105], shape: 'band', prop: 'explore', dx: -130, zoom: 1},
  {a: 108, b: 114, big: [113, 114], shape: 'none', prop: 'none', dx: 0, zoom: 1},
  {a: 115, b: 125, big: [118], chip: [118], shape: 'panel', prop: 'calendar', dx: 150, zoom: 1},
  {a: 126, b: 132, big: [131], shape: 'brackets', prop: 'google', dx: 0, zoom: 1},
  {a: 133, b: 142, big: [136, 137, 141, 142], shape: 'circle', prop: 'team', dx: -120, zoom: 1},
  {a: 143, b: 144, big: [143, 144], chip: [143], shape: 'circle', prop: 'none', dx: 0, zoom: 1.1},
];
const HIDE = new Set<number>(); // all words confirmed by the speaker
const startOf = (i: number) => W(BEATS[i].a) - 4;
const endOf = (i: number) => (i + 1 < BEATS.length ? startOf(i + 1) : VIDEO_END);
const beatAt = (f: number) => {
  let r = 0;
  BEATS.forEach((_, i) => {
    if (f >= startOf(i)) r = i;
  });
  return r;
};

// ------------------------------------------------------------------ page
const Page: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #fbfbf9 0%, #e6e6e2 55%, #c9c9c4 100%)'}}>
    <AbsoluteFill style={{opacity: 0.32, mixBlendMode: 'multiply'}}>
      <svg width="100%" height="100%">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .4  0 0 0 0 .4  0 0 0 0 .4  0 0 0 .45 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** the lime shape for the current beat (behind the speaker) */
const LimeShape: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const b = BEATS[i];
  const a = startOf(i);
  const sp = useSpr(f - a, 14, 150);
  const out = k(f, endOf(i) - 6, endOf(i) + 2);
  const vis = (1 - out) * Math.min(1, sp * 1.4);
  const side = b.dx < 0 ? 1 : -1; // shape sits opposite the speaker's shift
  if (b.shape === 'circle')
    return <div style={{position: 'absolute', left: 540 - 380 + b.dx, top: 760, width: 760, height: 760, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${C.lime}, ${C.limeHot})`, boxShadow: '0 40px 80px rgba(0,0,0,.18)', transform: `scale(${sp})`, opacity: vis}} />;
  if (b.shape === 'band')
    return <div style={{position: 'absolute', left: -200, right: -200, top: 980, height: 320, background: C.limeHot, transform: `rotate(-14deg) translateX(${(1 - sp) * 1400 * side}px)`, opacity: vis, boxShadow: '0 30px 60px rgba(0,0,0,.12)'}} />;
  if (b.shape === 'panel')
    return <div style={{position: 'absolute', top: 620, bottom: 0, width: 560, left: side > 0 ? 540 : 0, background: C.limeHot, transform: `translateY(${(1 - sp) * 900}px)`, opacity: vis}} />;
  if (b.shape === 'brackets') {
    const d = (1 - sp) * 60;
    const L = (x: number, y: number, rx: number, ry: number) => <path d={`M${x} ${y + 90 * ry} L${x} ${y} L${x + 90 * rx} ${y}`} stroke={C.ink} strokeWidth={5} fill="none" />;
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: vis}}>
        {L(90 - d, 640 - d, 1, 1)}
        {L(990 + d, 640 - d, -1, 1)}
        {L(90 - d, 1820 + d, 1, -1)}
        {L(990 + d, 1820 + d, -1, -1)}
      </svg>
    );
  }
  return null;
};

/** halftone dot texture for collage props */
const halftone: React.CSSProperties = {backgroundImage: 'radial-gradient(rgba(17,18,20,.55) 1.3px, transparent 1.7px)', backgroundSize: '7px 7px'};
const Paper: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'absolute', background: '#fbfaf6', boxShadow: '0 24px 50px rgba(0,0,0,.22)', border: '2px solid #111', fontFamily: C.font, color: C.ink, ...style}}>{children}</div>
);

/** collage props, one per beat (behind the speaker unless noted) */
const Props: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const b = BEATS[i];
  const a = startOf(i);
  const sp = useSpr(f - a - 6, 13, 160);
  const out = k(f, endOf(i) - 6, endOf(i) + 2);
  const o = Math.min(1, sp * 1.4) * (1 - out);
  const R = b.dx < 0; // prop goes on the right when the speaker moves left
  const X = R ? 640 : 50;
  const tr = (rot: number) => `translateY(${(1 - sp) * 80}px) rotate(${rot + (1 - sp) * 12}deg) scale(${0.85 + sp * 0.15})`;
  switch (b.prop) {
    case 'agent':
      return (
        <Paper style={{left: X, top: 760, width: 380, padding: 22, opacity: o, transform: tr(4)}}>
          <div style={{fontFamily: C.mono, fontSize: 18, letterSpacing: 2}}>ID · AI AGENT</div>
          <div style={{display: 'flex', gap: 16, marginTop: 14, alignItems: 'center'}}>
            <div style={{width: 96, height: 96, borderRadius: 48, background: C.limeHot, ...halftone}} />
            <div>
              <div style={{fontWeight: 900, fontSize: 40, lineHeight: 1}}>Dot</div>
              <div style={{fontSize: 20, fontWeight: 500, marginTop: 6}}>Personal AI agent</div>
            </div>
          </div>
          <div style={{marginTop: 16, fontFamily: C.mono, fontSize: 16, color: '#555'}}>tugas: diberi tanggungjawab ✓</div>
        </Paper>
      );
    case 'nametag':
      return (
        <Paper style={{left: X, top: 720, width: 380, padding: 0, overflow: 'hidden', opacity: o, transform: tr(-6), borderRadius: 18}}>
          <div style={{background: C.ink, color: C.lime, textAlign: 'center', padding: '12px 0', fontWeight: 900, fontSize: 34}}>HELLO</div>
          <div style={{textAlign: 'center', fontSize: 20, fontWeight: 500, marginTop: 6}}>nama saya</div>
          <div style={{textAlign: 'center', fontWeight: 900, fontSize: 96, letterSpacing: -3, padding: '0 0 16px'}}>Nano</div>
        </Paper>
      );
    case 'question':
      return <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: C.font, fontWeight: 900, fontSize: 520, color: C.limeHot, opacity: o * 0.95, transform: tr(0), textShadow: '0 30px 60px rgba(0,0,0,.15)'}}>?</div>;
    case 'computer':
      return (
        <div style={{position: 'absolute', left: X, top: 760, width: 400, opacity: o, transform: tr(-4)}}>
          {/* cloud */}
          <svg width={260} height={130} style={{position: 'absolute', left: 120, top: -110}}>
            <path d="M40 110 Q0 110 10 75 Q15 45 55 50 Q65 10 115 15 Q160 10 170 50 Q225 40 230 85 Q235 115 195 110 Z" fill="#fff" stroke={C.ink} strokeWidth={4} />
          </svg>
          {/* retro computer, halftone body */}
          <div style={{width: 360, height: 250, borderRadius: 18, background: '#e9e7df', border: `4px solid ${C.ink}`, padding: 20, boxSizing: 'border-box', ...halftone, backgroundColor: '#ecebe4'}}>
            <div style={{width: '100%', height: '100%', background: C.limeHot, border: `4px solid ${C.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: 26}}>cloud PC_</div>
          </div>
          <div style={{width: 400, height: 70, marginTop: 10, marginLeft: -20, borderRadius: 12, border: `4px solid ${C.ink}`, ...halftone, backgroundColor: '#ecebe4'}} />
        </div>
      );
    case 'apps': {
      const apps = ['Emel', 'Drive', 'Kalendar', 'Sheets'];
      return (
        <div style={{position: 'absolute', left: X, top: 740, width: 400, opacity: o}}>
          {apps.map((t, j) => {
            const v = k(f, a + 10 + j * 8, a + 20 + j * 8);
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: j ? 18 : 0, opacity: v, transform: `translateX(${(1 - v) * (R ? 60 : -60)}px)`}}>
                <div style={{width: 72, height: 72, borderRadius: 18, border: `3px solid ${C.ink}`, background: j % 2 ? '#fff' : C.limeHot, ...(j % 2 ? halftone : {}), backgroundColor: j % 2 ? '#fff' : C.limeHot}} />
                <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 36, color: C.ink}}>{t}</div>
                <div style={{flex: 1, height: 3, background: C.ink, opacity: 0.6}} />
                <div style={{fontFamily: C.mono, fontSize: 18, color: C.ink}}>✓</div>
              </div>
            );
          })}
        </div>
      );
    }
    case 'offline': {
      const p = Math.round(interpolate(f, [a + 10, endOf(i)], [38, 84], cl));
      return (
        <Paper style={{left: 200, right: 200, top: 470, padding: 22, opacity: o, transform: tr(-2), borderRadius: 14}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: 18}}>
            <span>CHAT · offline</span>
            <span>Dot · masih bekerja</span>
          </div>
          <div style={{height: 16, background: '#ddd', borderRadius: 8, marginTop: 14, overflow: 'hidden'}}>
            <div style={{width: `${p}%`, height: '100%', background: C.ink}} />
          </div>
          <div style={{fontFamily: C.mono, fontSize: 18, marginTop: 8}}>tugasan {p}%</div>
        </Paper>
      );
    }
    case 'report': {
      const bars = [0.35, 0.55, 0.45, 0.8, 0.65, 1];
      return (
        <Paper style={{left: X, top: 720, width: 390, padding: 22, opacity: o, transform: tr(5)}}>
          <div style={{fontFamily: C.mono, fontSize: 18, letterSpacing: 2}}>LAPORAN · PRESTASI KONTEN</div>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 12, height: 200, marginTop: 16, borderBottom: `3px solid ${C.ink}`}}>
            {bars.map((h, j) => (
              <div key={j} style={{flex: 1, height: `${h * k(f, a + 20 + j * 4, a + 36 + j * 4) * 100}%`, background: j === bars.length - 1 ? C.limeHot : '#fff', border: `3px solid ${C.ink}`, ...(j === bars.length - 1 ? {} : halftone), backgroundColor: j === bars.length - 1 ? C.limeHot : '#fff'}} />
            ))}
          </div>
          {['kaji prestasi', 'research', 'laporan berskala'].map((t, j) => (
            <div key={t} style={{fontFamily: C.mono, fontSize: 18, marginTop: 8, opacity: k(f, W([81, 85, 88][j]), W([81, 85, 88][j]) + 8)}}>✓ {t}</div>
          ))}
        </Paper>
      );
    }
    case 'explore':
      return (
        <div style={{position: 'absolute', left: X + 60, top: 760, opacity: o, transform: tr(0)}}>
          <svg width={300} height={300}>
            <circle cx={120} cy={120} r={90} fill={C.limeHot} stroke={C.ink} strokeWidth={10} />
            <line x1={185} y1={185} x2={280} y2={280} stroke={C.ink} strokeWidth={24} strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'calendar':
      return (
        <Paper style={{left: X, top: 740, width: 360, padding: 0, overflow: 'hidden', opacity: o, transform: tr(-5), borderRadius: 14}}>
          <div style={{background: C.ink, color: '#fff', textAlign: 'center', fontFamily: C.mono, fontSize: 22, padding: '10px 0', letterSpacing: 3}}>JANUARI</div>
          <div style={{textAlign: 'center', fontWeight: 900, fontSize: 130, letterSpacing: -4, padding: '10px 0', ...halftone, backgroundColor: '#fbfaf6'}}>2027</div>
        </Paper>
      );
    case 'google':
      return (
        <Paper style={{left: 90, right: 90, top: 380, padding: '20px 26px', borderRadius: 50, opacity: o, transform: tr(0), display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={40} height={40}>
            <circle cx={16} cy={16} r={12} fill="none" stroke={C.ink} strokeWidth={4} />
            <line x1={25} y1={25} x2={37} y2={37} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          </svg>
          <div style={{fontSize: 34, fontWeight: 500}}>
            {'apa itu AI agent?'.slice(0, Math.round(interpolate(f, [a + 10, a + 50], [0, 17], cl)))}
            <span style={{opacity: Math.floor(f / 8) % 2 ? 1 : 0}}>|</span>
          </div>
        </Paper>
      );
    case 'team': {
      const people = ['Anda', 'Team', 'Team', 'AI'];
      return (
        <div style={{position: 'absolute', left: X - 20, top: 720, width: 420, opacity: o}}>
          <Paper style={{position: 'relative', left: 110, width: 200, padding: '12px 0', textAlign: 'center', fontWeight: 800, fontSize: 28}}>Bos</Paper>
          <svg width={420} height={60} style={{display: 'block'}}>
            <path d="M210 0 L210 26 M50 26 L370 26 M50 26 L50 60 M157 26 L157 60 M264 26 L264 60 M370 26 L370 60" stroke={C.ink} strokeWidth={4} fill="none" />
          </svg>
          <div style={{display: 'flex', gap: 10}}>
            {people.map((p, j) => {
              const v = k(f, a + 14 + j * 6, a + 24 + j * 6, Easing.bezier(0.3, 1.5, 0.5, 1));
              const ai = p === 'AI';
              return (
                <div key={j} style={{width: 96, height: 120, border: `3px solid ${C.ink}`, background: ai ? C.limeHot : '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 8, boxSizing: 'border-box', transform: `scale(${v})`, ...(ai ? {} : halftone), backgroundColor: ai ? C.limeHot : '#fff'}}>
                  <div style={{fontFamily: C.font, fontWeight: 900, fontSize: ai ? 34 : 20}}>{p}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    default:
      return null;
  }
};

/** cut-out speaker with soft shadow; slides and zooms between beats */
const Speaker: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const prev = BEATS[Math.max(0, i - 1)];
  const cur = BEATS[i];
  const t = k(f, startOf(i), startOf(i) + 9, io);
  const dx = interpolate(t, [0, 1], [prev.dx, cur.dx]);
  const z = interpolate(t, [0, 1], [prev.zoom, cur.zoom]);
  const blur = Math.sin(t * Math.PI) * (Math.abs(cur.dx - prev.dx) > 50 || cur.zoom !== prev.zoom ? 7 : 0);
  const inn = useSpr(f, 16, 120);
  const fade = k(f, VIDEO_END - 10, VIDEO_END);
  return (
    <AbsoluteFill style={{transform: `translateX(${dx}px) translateY(${100 + (1 - inn) * 120}px) scale(${z})`, transformOrigin: '50% 100%', filter: `blur(${blur}px) drop-shadow(0 30px 40px rgba(0,0,0,.25))`, opacity: 1 - fade}}>
      <OffthreadVideo src={staticFile('ref/nano_cut.webm')} transparent muted style={{width: 1080, height: 1920}} />
    </AbsoluteFill>
  );
};

/** big/small kinetic words for the current beat, in the top zone */
const Type: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const b = BEATS[i];
  const out = k(f, endOf(i) - 5, endOf(i) + 2);
  const solo = b.a === b.b; // single-word slam ("Dot")
  const items: React.ReactNode[] = [];
  for (let w = b.a; w <= b.b; w++) {
    if (HIDE.has(w)) continue;
    const big = b.big.includes(w);
    const chip = b.chip?.includes(w);
    const at = W(w) - 2;
    const v = k(f, at, at + 6);
    const pop = big ? 1 + (1 - k(f, at, at + 10, Easing.bezier(0.3, 1.6, 0.5, 1))) * 0.25 : 1;
    items.push(
      <span
        key={w}
        style={{
          display: 'inline-block',
          marginRight: big ? '0.16em' : '0.26em',
          fontSize: solo ? 300 : big ? 118 : 54,
          fontWeight: big ? 900 : 700,
          letterSpacing: big ? -4 : -1,
          lineHeight: big ? 0.98 : 1.15,
          verticalAlign: 'baseline',
          color: C.ink,
          background: chip ? C.limeHot : 'transparent',
          padding: chip ? '0 .1em' : 0,
          borderRadius: 10,
          opacity: v * (1 - out),
          filter: `blur(${(1 - v) * 10 + out * 10}px)`,
          transform: `translateY(${(1 - v) * 24}px) scale(${pop})`,
          transformOrigin: '0 100%',
        }}
      >
        {shown(w)}
      </span>,
    );
  }
  return <div style={{position: 'absolute', left: 70, right: 70, top: solo ? 210 : 150, fontFamily: C.font, textAlign: solo ? 'center' : 'left'}}>{items}</div>;
};

/** thin editorial furniture: rule, issue label, tiny body copy (magazine feel) */
const Furniture: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 96, height: 2, background: C.ink, opacity: 0.8}} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 108, display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: 19, letterSpacing: 2, color: C.ink}}>
        <span>AI · NOTA</span>
        <span>{('0' + (i + 1)).slice(-2)} / {BEATS.length}</span>
      </div>
      <div style={{position: 'absolute', left: 1028, top: 640, width: 2, height: 260 * k(f, 20, 60), background: C.ink, opacity: 0.7}} />
    </>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpr(f - VIDEO_END, 14, 140);
  const fade = k(f, NANO_TOTAL - 14, NANO_TOTAL - 1);
  if (f < VIDEO_END - 4) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', opacity: sp * (1 - fade), transform: `scale(${0.88 + sp * 0.12})`}}>
      <Img src={staticFile('logo-dark.png')} style={{width: 300}} />
    </div>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  ...BEATS.map((_, i) => [startOf(i), i % 2 ? 'min_swish' : 'min_whoosh', 0.22] as Cue),
  [W(9) - 2, 'min_thump', 0.5],
  [W(40) - 2, 'pop', 0.35],
  [W(118) - 2, 'min_thump', 0.4],
  [VIDEO_END, 'min_chime', 0.4],
];

export const ReelNano: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['300 40px Poppins', '500 40px Poppins', '700 40px Poppins', '800 40px Poppins', '900 40px Poppins', '400 20px "JetBrains Mono"', '700 20px "JetBrains Mono"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  return (
    <AbsoluteFill>
      <Audio src={staticFile('ref/nano_orig.mp4')} />
      <Audio src={staticFile('music.mp3')} volume={(fr) => interpolate(fr, [0, 20, VIDEO_END - 10, VIDEO_END + 10, NANO_TOTAL - 15, NANO_TOTAL - 1], [0, 0.1, 0.1, 0.35, 0.35, 0], cl)} />
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, fr)} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Page />
      <Furniture />
      <LimeShape />
      <Props />
      <Speaker />
      <Type />
      <Outro />
    </AbsoluteFill>
  );
};
