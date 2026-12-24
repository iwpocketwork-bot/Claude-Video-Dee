import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';

// "Janji" — AI raya short film, 9:16 soft-sell teaser in the Minimal Elegan (Style 02) language.
// Story first, no selling in the intro; the AI reveal is a reflection, Pocket logo signs off last.
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const soft = Easing.bezier(0.22, 1, 0.36, 1);
const v = (fr: number, a: number, b: number, e = soft) => interpolate(fr, [a, b], [0, 1], {...cl, easing: e});

const INK = '#0b0b0c';
const CREAM = '#f3e6c8'; // warm lamp-light cream for Mak's words
const FONT = "'Poppins', sans-serif";

// edit decision list: source seconds → output seconds
type Seg = {src: [number, number]; at: number; fadeIn?: number; fadeOut?: number; audioOnly?: boolean};
const SEGS: Seg[] = [
  {src: [25.25, 27.2], at: 0.5, audioOnly: true}, // "Besok kalau Mak dah tak ada…" over black
  {src: [0.0, 14.8], at: 2.8, fadeIn: 0.9}, // Januari 1996 → the kids' dreams
  {src: [23.03, 35.75], at: 17.6}, // Mak's hands → the promise
  {src: [52.05, 57.0], at: 30.6, fadeIn: 0.35, fadeOut: 0.6}, // Malam Raya 1996
];
const REVEAL = 35.9;
const END = 41.6;
export const JANJI_TOTAL = f(47.4);

// band geometry: 16:9 film band centred in the 9:16 frame
const BW = 1080;
const BH = 608;
const BY = 656;

// subtitles in SOURCE seconds (mapped to output through SEGS)
const SUBS: [number, number, string, boolean?][] = [
  [2.7, 4.7, 'Nanti bila Adik besar,'],
  [5.04, 7.75, 'Adik bawa balik kereta sport kat kampung.'],
  [9.92, 12.7, 'Kakak pula nanti ada rumah besar kat KL.'],
  [13.14, 14.7, 'Ada swimming pool tau.'],
  [25.35, 27.15, 'Besok kalau Mak dah tak ada,', true],
  [27.49, 29.4, 'tetap balik ke rumah ni ya.', true],
  [30.05, 31.8, 'Berkumpul adik-beradik.', true],
  [32.25, 33.85, 'Jangan bergaduh.', true],
  [34.17, 35.7, 'Waktu raya paling utama.', true],
];
const toOut = (s: number) => {
  for (const g of SEGS) if (!g.audioOnly && s >= g.src[0] && s <= g.src[1]) return g.at + (s - g.src[0]);
  return null;
};

const Footage: React.FC<{g: Seg}> = ({g}) => {
  const fr = useCurrentFrame(); // local to the Sequence
  const len = f(g.src[1] - g.src[0]);
  const op = (g.fadeIn ? v(fr, 0, f(g.fadeIn), Easing.linear) : 1) * (g.fadeOut ? 1 - v(fr, len - f(g.fadeOut), len, Easing.linear) : 1);
  return (
    <div style={{position: 'absolute', left: 0, top: BY, width: BW, height: BH, opacity: op, overflow: 'hidden'}}>
      <OffthreadVideo src={staticFile('ref/janji_hd.mp4')} startFrom={f(g.src[0])} muted style={{width: BW, height: BH}} />
    </div>
  );
};

/** source audio for a segment with short fades at both joins (no clicks) */
const SegAudio: React.FC<{g: Seg}> = ({g}) => {
  const len = f(g.src[1] - g.src[0]);
  return <Audio src={staticFile('ref/janji_hd.mp4')} startFrom={f(g.src[0])} endAt={f(g.src[1])} volume={(fr) => interpolate(fr, [0, 6, len - 8, len], [0, 1, 1, 0], cl)} />;
};

/** words rising out of an invisible mask (Style 02) */
const Mask: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dur?: number}> = ({at, children, style, dur = 26}) => {
  const fr = useCurrentFrame();
  const k = v(fr, at, at + dur);
  return (
    <div style={{overflow: 'hidden', paddingBottom: '0.1em', ...style}}>
      <div style={{transform: `translateY(${(1 - k) * 110}%)`}}>{children}</div>
    </div>
  );
};

const Subtitle: React.FC = () => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  for (const [a, b, txt, mak] of SUBS) {
    const oa = toOut(a);
    const ob = toOut(b);
    if (oa === null || ob === null) continue;
    if (t < oa - 0.1 || t > ob + 0.25) continue;
    const o = v(fr, f(oa) - 3, f(oa) + 6) * (1 - v(fr, f(ob), f(ob) + 7));
    return (
      <div style={{position: 'absolute', left: 80, right: 80, top: BY + BH + 64, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 8}px)`}}>
        <span style={{fontFamily: FONT, fontWeight: mak ? 400 : 300, fontSize: 40, lineHeight: 1.4, color: mak ? CREAM : 'rgba(255,255,255,.88)', letterSpacing: 0.3}}>{txt}</span>
      </div>
    );
  }
  return null;
};

/** opening: Mak's words on black before any picture */
const Opening: React.FC = () => {
  const fr = useCurrentFrame();
  const words: [string, number][] = [
    ['Besok', 25.35],
    ['kalau', 25.69],
    ['Mak', 25.93],
    ['dah', 26.09],
    ['tak', 26.29],
    ['ada…', 26.51],
  ];
  const out = v(fr, f(2.7), f(3.3));
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 900, textAlign: 'center', fontFamily: FONT, fontWeight: 300, fontSize: 50, color: CREAM, opacity: 1 - out, filter: `blur(${out * 8}px)`}}>
      {words.map(([w, s], i) => {
        const o = v(fr, f(0.5 + (s - 25.25)) - 2, f(0.5 + (s - 25.25)) + 10);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.3em', opacity: o, filter: `blur(${(1 - o) * 8}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** lip-lap: tiny warm lights that switch on one by one */
const COLS = ['#ffd27a', '#ff8a5c', '#9fe3a0', '#ffd27a', '#ff6b6b'];
const LipLap: React.FC<{at: number; y: number; n?: number; x0?: number; x1?: number; out?: number}> = ({at, y, n = 17, x0 = 90, x1 = 990, out = 0}) => {
  const fr = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const on = v(fr, at + i * 2, at + i * 2 + 6);
        const tw = 0.75 + 0.25 * Math.sin((fr + i * 11) / 9);
        const c = COLS[i % COLS.length];
        const x = x0 + ((x1 - x0) * i) / (n - 1);
        const sag = Math.sin((i / (n - 1)) * Math.PI) * 18;
        return <div key={i} style={{position: 'absolute', left: x - 5, top: y + sag - 5, width: 10, height: 10, borderRadius: 5, background: c, opacity: on * tw * (1 - out), boxShadow: `0 0 14px 4px ${c}88`}} />;
      })}
      <svg width={1080} height={y + 40} style={{position: 'absolute', left: 0, top: 0, opacity: v(fr, at, at + 10) * 0.25 * (1 - out)}}>
        <path d={`M${x0},${y} Q540,${y + 36} ${x1},${y}`} stroke="#fff" strokeWidth={1.2} fill="none" />
      </svg>
    </>
  );
};

const Reveal: React.FC = () => {
  const fr = useCurrentFrame();
  const a = f(REVEAL);
  const out = v(fr, f(END) - 12, f(END));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center', fontFamily: FONT, color: '#fff', opacity: 1 - out}}>
      <Mask at={a + 6} style={{fontSize: 56, fontWeight: 300, letterSpacing: -0.5}}>Tiada kamera.</Mask>
      <Mask at={a + 30} style={{fontSize: 56, fontWeight: 300, letterSpacing: -0.5, marginTop: 6}}>Tiada pelakon.</Mask>
      <div style={{width: 80 * v(fr, a + 60, a + 84), height: 1.5, background: 'rgba(255,255,255,.45)', margin: '46px auto 40px'}} />
      <Mask at={a + 78} dur={32} style={{fontSize: 58, fontWeight: 500, letterSpacing: -0.5, color: CREAM}}>Tapi rindu tu</Mask>
      <Mask at={a + 88} dur={32} style={{fontSize: 58, fontWeight: 500, letterSpacing: -0.5, color: CREAM}}>tetap sampai.</Mask>
    </div>
  );
};

const EndCard: React.FC = () => {
  const fr = useCurrentFrame();
  const a = f(END);
  const fade = v(fr, JANJI_TOTAL - 24, JANJI_TOTAL - 1, Easing.linear);
  const logo = v(fr, a + 70, a + 96);
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <LipLap at={a + 4} y={700} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: FONT, color: '#fff'}}>
        <Mask at={a + 10} dur={30} style={{fontSize: 150, fontWeight: 300, letterSpacing: 40, paddingLeft: 40}}>JANJI</Mask>
        <Mask at={a + 34} style={{fontSize: 52, fontWeight: 400, color: CREAM, marginTop: 30}}>Raya ni, balik.</Mask>
        <div style={{fontSize: 24, fontWeight: 300, letterSpacing: 4, color: 'rgba(255,255,255,.55)', marginTop: 40, opacity: v(fr, a + 52, a + 70)}}>ARAHAN OLEH SHAZROL SUHAIME</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', opacity: logo * 0.9, transform: `translateY(${(1 - logo) * 10}px)`}}>
        <Img src={staticFile('logo-white.png')} style={{height: 54}} />
      </div>
    </AbsoluteFill>
  );
};

export const ReelJanjiTeaser: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['300 40px Poppins', '400 40px Poppins', '500 40px Poppins'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  const fr = useCurrentFrame();
  const mr = SEGS[3];
  return (
    <AbsoluteFill style={{background: INK}}>
      {SEGS.map((g, i) => (
        <Sequence key={i} from={f(g.at)} durationInFrames={f(g.src[1] - g.src[0])} layout="none">
          {!g.audioOnly && <Footage g={g} />}
          <SegAudio g={g} />
        </Sequence>
      ))}
      {/* the film's own closing score under the reveal and title, faded in and out */}
      <Sequence from={f(35.4)} layout="none">
        <Audio src={staticFile('ref/janji_hd.mp4')} startFrom={f(58.0)} endAt={f(69.8)} volume={(x) => interpolate(x, [0, 20, f(11.2) - 30, f(11.6)], [0, 1, 1, 0], cl)} />
      </Sequence>
      <Sequence from={0} durationInFrames={f(3.4)} layout="none">
        <Opening />
      </Sequence>
      {/* lip-lap lights above the band on Malam Raya */}
      {fr >= f(mr.at) && fr < f(REVEAL) && <LipLap at={f(mr.at) + 8} y={BY - 70} out={v(fr, f(mr.at + 4.4), f(mr.at + 5.0))} />}
      <Subtitle />
      {fr >= f(REVEAL) - 2 && fr < f(END) + 2 && <Reveal />}
      {fr >= f(END) && <EndCard />}
    </AbsoluteFill>
  );
};
