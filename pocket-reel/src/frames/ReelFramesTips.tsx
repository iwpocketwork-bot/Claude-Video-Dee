import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/poppins/300-italic.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/jetbrains-mono/400.css';
import {SETS, Tip, TipsSet, Visual} from '../tips3d/data';

// Style 09 "Pocket Frames" (ref: motion-inspiration "Frames" reel): fast beats that flip between
// cream paper and glowing black, heavy tight headlines with one coloured key word, a curved grey ribbon
// running through the cream scenes, and every tip visual on a pinned card. Text only.
const C = {
  cream: '#f6f1e7',
  black: '#060606',
  ink: '#111214',
  lime: '#f7fd92',
  limeHot: '#e9f75a',
  orange: '#ff6b3d',
  ribbon: '#c4c0b6',
  font: "'Poppins', sans-serif",
};
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const io = Easing.bezier(0.65, 0, 0.35, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const k = (f: number, a: number, b: number, e = ease) => interpolate(f, [a, b], [0, 1], {...cl, easing: e});
const useSpr = (frame: number, damping = 12, stiffness = 180) => {
  const {fps} = useVideoConfig();
  return spring({frame, fps, config: {damping, stiffness}});
};
const s = (x: number) => Math.round(x * 30);

// beats: hook, 5 tips, pro tip, CTA
const HOOK = s(3.2);
const TIP = s(3.6);
const PRO = s(4.6);
const CTA = s(3.4);
const tipAt = (i: number) => HOOK + i * TIP;
const proAt = tipAt(5);
const ctaAt = proAt + PRO;
export const FRAMES_TOTAL = ctaAt + CTA;
// cream for even tips, black for odd ones (hook cream, pro black, CTA black)
const isDark = (i: number) => i % 2 === 1;

const Grain: React.FC<{dark?: boolean}> = ({dark}) => (
  <AbsoluteFill style={{opacity: dark ? 0.16 : 0.28, mixBlendMode: dark ? 'screen' : 'multiply', pointerEvents: 'none'}}>
    <svg width="100%" height="100%">
      <filter id={dark ? 'gd' : 'gl'}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix values={dark ? '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .3 0' : '0 0 0 0 .35  0 0 0 0 .32  0 0 0 0 .28  0 0 0 .45 0'} />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${dark ? 'gd' : 'gl'})`} />
    </svg>
  </AbsoluteFill>
);

/** scene background: cream paper with the grey ribbon, or black with a soft glow */
const Bg: React.FC<{dark: boolean; at: number; seed: number}> = ({dark, at, seed}) => {
  const f = useCurrentFrame();
  if (dark)
    return (
      <AbsoluteFill style={{background: C.black}}>
        <div style={{position: 'absolute', left: 540 - 520, top: 560, width: 1040, height: 1040, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,.16), transparent 62%)'}} />
        <Grain dark />
      </AbsoluteFill>
    );
  const d = k(f, at, at + 26, io);
  const paths = [
    'M-120 1500 C 200 1300, 300 900, 620 760 S 1100 420, 1240 120',
    'M1220 1700 C 900 1500, 820 1100, 560 940 S 80 560, -140 260',
    'M-140 700 C 260 760, 520 1200, 760 1400 S 1100 1800, 1240 2040',
  ];
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d={paths[seed % 3]} fill="none" stroke={C.ribbon} strokeWidth={96} strokeLinecap="round" strokeDasharray={2600} strokeDashoffset={2600 * (1 - d)} />
      </svg>
      <Grain />
    </AbsoluteFill>
  );
};

/** a scene that pops in (scale + blur) and pushes out into the next */
const Beat: React.FC<{from: number; len: number; children: React.ReactNode}> = ({from, len, children}) => {
  const f = useCurrentFrame();
  if (f < from || f >= from + len + 2) return null;
  const inn = k(f, from, from + 7);
  const out = k(f, from + len - 5, from + len + 2, io);
  return <AbsoluteFill style={{opacity: inn, transform: `scale(${1.06 - inn * 0.06 + out * 0.12})`, filter: `blur(${(1 - inn) * 10 + out * 14}px)`}}>{children}</AbsoluteFill>;
};

/** heavy headline, word by word; the key word takes the accent */
const Head: React.FC<{text: string; at: number; size: number; dark: boolean; accent: number[]; style?: React.CSSProperties; step?: number; align?: 'left' | 'center'}> = ({text, at, size, dark, accent, style, step = 3, align = 'center'}) => {
  const f = useCurrentFrame();
  const col = dark ? '#fff' : C.ink;
  const acc = dark ? C.lime : C.orange;
  return (
    <div style={{fontFamily: C.font, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.045, textAlign: align, color: col, ...style}}>
      {text.split(' ').map((w, i) => {
        const v = k(f, at + i * step, at + i * step + 7);
        const hot = accent.includes(i);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.2em', opacity: v, transform: `translateY(${(1 - v) * 30}px) scale(${hot ? 1 + (1 - k(f, at + i * step, at + i * step + 12, Easing.bezier(0.3, 1.6, 0.5, 1))) * 0.3 : 1})`, filter: `blur(${(1 - v) * 10}px)`, color: hot ? acc : col, textShadow: dark && hot ? `0 0 30px ${C.lime}88` : dark ? '0 0 24px rgba(255,255,255,.25)' : 'none'}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};
const Body: React.FC<{text: string; at: number; dark: boolean}> = ({text, at, dark}) => {
  const f = useCurrentFrame();
  return (
    <div style={{fontFamily: C.font, fontWeight: 500, fontSize: 40, lineHeight: 1.35, textAlign: 'center', color: dark ? 'rgba(255,255,255,.82)' : '#3a3a3e'}}>
      {text.split(' ').map((w, i) => {
        const v = k(f, at + i * 2, at + i * 2 + 6);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: v, transform: `translateY(${(1 - v) * 10}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ pinned card visuals
/** illustrated straight-down drone view (roofs, roads, trees, cars) with a drone HUD */
const ROOFS: [number, number, number, number, string][] = [
  [40, 40, 150, 110, '#b9573f'], [220, 30, 120, 130, '#8d8f96'], [40, 300, 130, 120, '#c9a27a'], [210, 310, 140, 110, '#b9573f'],
  [470, 40, 160, 120, '#6f7580'], [660, 50, 100, 110, '#c9a27a'], [470, 300, 120, 130, '#b9573f'], [620, 300, 140, 120, '#8d8f96'],
];
const TREES: [number, number, number][] = [[200, 200, 26], [380, 70, 30], [400, 420, 24], [610, 210, 28], [740, 420, 22], [90, 460, 20], [560, 470, 26]];
const DroneTopDown: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [at, at + TIP], [1.18, 1.0], cl);
  const hud = k(f, at + 14, at + 24);
  const car = interpolate(f, [at, at + TIP], [-60, 820], cl);
  return (
    <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#7d9b5a'}}>
      <svg viewBox="0 0 780 520" width="100%" height="100%" style={{transform: `scale(${z})`}} preserveAspectRatio="xMidYMid slice">
        <rect width={780} height={520} fill="#86a560" />
        {/* roads */}
        <rect x={0} y={230} width={780} height={56} fill="#55585e" />
        <rect x={400} y={0} width={56} height={520} fill="#55585e" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={20 + i * 100} y={256} width={50} height={4} fill="#e8e4d8" />)}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={426} y={10 + i * 110} width={4} height={50} fill="#e8e4d8" />)}
        {/* house roofs with ridge lines and shadows */}
        {ROOFS.map(([x, y, w, h, c], i) => (
          <g key={i}>
            <rect x={x + 8} y={y + 8} width={w} height={h} fill="rgba(0,0,0,.22)" />
            <rect x={x} y={y} width={w} height={h} fill={c} />
            <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="rgba(0,0,0,.25)" strokeWidth={3} />
          </g>
        ))}
        <rect x={300} y={130} width={70} height={46} rx={6} fill="#5fc7e0" stroke="#e9f1f3" strokeWidth={4} />
        {TREES.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x + 6} cy={y + 6} r={r} fill="rgba(0,0,0,.25)" />
            <circle cx={x} cy={y} r={r} fill="#3f6b33" />
            <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.45} fill="#5a8a45" />
          </g>
        ))}
        {/* moving cars */}
        <rect x={car} y={240} width={46} height={22} rx={5} fill="#f4f4f0" />
        <rect x={760 - car * 0.8} y={262} width={46} height={20} rx={5} fill="#d94f35" />
      </svg>
      {/* drone HUD */}
      <div style={{position: 'absolute', inset: 0, opacity: hud, fontFamily: "'JetBrains Mono', monospace", color: '#fff', fontSize: 22, textShadow: '0 1px 4px rgba(0,0,0,.6)'}}>
        {[[18, 18, 1, 1], [762, 18, -1, 1], [18, 502, 1, -1], [762, 502, -1, -1]].map(([x, y, sx, sy], i) => (
          <svg key={i} width={780} height={520} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${x} ${y + 40 * sy} L${x} ${y} L${x + 40 * sx} ${y}`} stroke="#fff" strokeWidth={4} fill="none" />
          </svg>
        ))}
        <div style={{position: 'absolute', left: 40, top: 36}}>● REC</div>
        <div style={{position: 'absolute', right: 40, top: 36}}>ALT 120m</div>
        <div style={{position: 'absolute', left: 40, bottom: 34}}>GIMBAL −90°</div>
        <div style={{position: 'absolute', left: '50%', top: '50%', width: 60, height: 60, marginLeft: -30, marginTop: -30, border: '3px solid rgba(255,255,255,.9)', borderRadius: 30}} />
      </div>
    </div>
  );
};

const Inner: React.FC<{v: Visual; at: number}> = ({v, at}) => {
  const f = useCurrentFrame();
  if (v.kind === 'photo') {
    const z = interpolate(f, [at, at + TIP], [1.1, 1], cl);
    return <Img src={staticFile(v.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />;
  }
  if (v.kind === 'drone') return <DroneTopDown at={at} />;
  if (v.kind === 'swatch') {
    const ws = v.widths ?? v.colors.map(() => 1);
    return (
      <div style={{display: 'flex', height: '100%'}}>
        {v.colors.map((c, i) => {
          const g = k(f, at + 16 + i * 4, at + 30 + i * 4);
          return (
            <div key={i} style={{flex: ws[i], position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${g * 100}%`, background: c}} />
              {v.widths && <div style={{position: 'absolute', left: 14, bottom: 14, fontFamily: C.font, fontWeight: 900, fontSize: 34, color: '#fff', opacity: k(f, at + 36, at + 44)}}>{v.widths[i]}%</div>}
            </div>
          );
        })}
      </div>
    );
  }
  if (v.kind === 'readable') {
    const a = k(f, at + 14, at + 24);
    const b = k(f, at + 30, at + 40);
    return (
      <div style={{display: 'flex', height: '100%'}}>
        <div style={{flex: 1, background: '#f8f1df', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: a}}>
          <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 46, color: C.ink}}>Teks Jelas</div>
          <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 44, color: '#1a9b4b'}}>✓</div>
        </div>
        <div style={{flex: 1, background: '#efefec', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: b}}>
          <div style={{fontFamily: C.font, fontWeight: 500, fontSize: 46, color: '#d6d6d0'}}>Teks Kabur</div>
          <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 44, color: C.orange}}>✗</div>
        </div>
      </div>
    );
  }
  const sp = k(f, at + 12, at + 24);
  const spacing = v.italic ? interpolate(f, [at + 26, at + 66], [-8, 22], cl) : -6;
  return (
    <div style={{height: '100%', background: '#faf7f0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
      <div style={{fontFamily: v.family, fontWeight: v.weight, fontStyle: v.italic ? 'italic' : 'normal', fontSize: 250 * (v.size ?? 1), lineHeight: 1, letterSpacing: spacing, color: C.ink, opacity: sp, transform: `scale(${0.85 + sp * 0.15})`}}>Aa</div>
      {v.size && <div style={{fontFamily: v.family, fontWeight: 400, fontSize: 64, color: '#666', opacity: k(f, at + 30, at + 40)}}>aa</div>}
    </div>
  );
};
const Pinned: React.FC<{v: Visual; at: number; dark: boolean; rot: number}> = ({v, at, dark, rot}) => {
  const f = useCurrentFrame();
  const drop = useSpr(f - at - 6, 13, 150);
  const pin = useSpr(f - at - 14, 9, 260);
  return (
    <div style={{position: 'absolute', left: 150, top: 900, width: 780, transform: `translateY(${(1 - drop) * -260}px) rotate(${rot * drop + (1 - drop) * 10}deg)`, opacity: Math.min(1, drop * 1.6)}}>
      <div style={{background: '#fff', padding: 18, paddingBottom: 26, boxShadow: dark ? '0 30px 80px rgba(255,255,255,.08), 0 30px 60px rgba(0,0,0,.6)' : '0 34px 60px rgba(40,30,10,.28)'}}>
        <div style={{height: 520, overflow: 'hidden', background: '#ddd'}}>
          <Inner v={v} at={at} />
        </div>
      </div>
      {/* push-pin */}
      <div style={{position: 'absolute', left: 390 - 26, top: -22, width: 52, height: 52, borderRadius: 26, background: `radial-gradient(circle at 35% 30%, #ffd2c2, ${C.orange} 55%, #b8401c)`, boxShadow: '0 10px 14px rgba(0,0,0,.35)', transform: `scale(${pin})`}} />
    </div>
  );
};

/** small brand strip (like the ref's tiny mark), persistent */
const Brand: React.FC<{dark: boolean; set: TipsSet}> = ({dark, set}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
    <Img src={staticFile(dark ? 'logo-white.png' : 'logo-dark.png')} style={{height: 34}} />
    <div style={{width: 2, height: 26, background: dark ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.3)'}} />
    <div style={{fontFamily: C.font, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: dark ? 'rgba(255,255,255,.75)' : '#55565c'}}>TIPS #{set.no}</div>
  </div>
);

const HookBeat: React.FC<{set: TipsSet}> = ({set}) => {
  const f = useCurrentFrame();
  const five = useSpr(f - 2, 10, 160);
  const words = set.title.join(' ').split(' ');
  const rest = words.slice(1).join(' ');
  return (
    <>
      <Bg dark={false} at={0} seed={0} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: C.font, fontWeight: 900, fontSize: 520, lineHeight: 1, color: C.orange, letterSpacing: -20, transform: `scale(${five}) rotate(${(1 - five) * -14}deg)`, textShadow: '0 30px 60px rgba(255,107,61,.25)'}}>{words[0]}</div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 980}}>
        <Head text={rest} at={14} size={rest.length > 26 ? 96 : 116} dark={false} accent={[rest.split(' ').length - 1]} />
        <div style={{textAlign: 'center', fontFamily: C.font, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: '#77777c', marginTop: 34, opacity: k(f, 40, 50)}}>{set.category.toUpperCase()}</div>
      </div>
    </>
  );
};
const TipBeat: React.FC<{tip: Tip; i: number}> = ({tip, i}) => {
  const f = useCurrentFrame();
  const at = tipAt(i);
  const dark = isDark(i);
  const badge = useSpr(f - at - 2, 11, 220);
  const words = tip.title.split(' ');
  return (
    <>
      <Bg dark={dark} at={at} seed={i + 1} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: 96, height: 96, borderRadius: 48, background: C.lime, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.font, fontWeight: 900, fontSize: 42, transform: `scale(${badge})`, boxShadow: dark ? `0 0 40px ${C.lime}66` : '0 10px 20px rgba(0,0,0,.12)'}}>{('0' + (i + 1)).slice(-2)}</div>
        <Head text={tip.title} at={at + 6} size={tip.title.length > 16 ? 92 : 112} dark={dark} accent={[words.length - 1]} style={{marginTop: 26}} />
        <div style={{marginTop: 22, maxWidth: 900}}>
          <Body text={tip.desc} at={at + 18} dark={dark} />
        </div>
      </div>
      <Pinned v={tip.visual} at={at} dark={dark} rot={i % 2 ? 3 : -3} />
    </>
  );
};
const ProBeat: React.FC<{set: TipsSet}> = ({set}) => {
  const f = useCurrentFrame();
  const a = proAt;
  const tag = useSpr(f - a - 2, 11, 200);
  const words = set.pro.split(' ');
  return (
    <>
      <Bg dark at={a} seed={0} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 64, color: C.ink, background: C.lime, padding: '6px 34px', borderRadius: 50, transform: `scale(${tag}) rotate(-3deg)`, boxShadow: `0 0 60px ${C.lime}55`}}>Pro tip</div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 720, textAlign: 'center', fontFamily: C.font, fontWeight: 800, fontSize: 66, lineHeight: 1.18, letterSpacing: -1.5, color: '#fff'}}>
        {words.map((w, i) => {
          const v = k(f, a + 14 + i * 3, a + 22 + i * 3);
          return (
            <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: v, filter: `blur(${(1 - v) * 8}px)`, textShadow: '0 0 26px rgba(255,255,255,.25)'}}>
              {w}
            </span>
          );
        })}
      </div>
    </>
  );
};
const CtaBeat: React.FC = () => {
  const f = useCurrentFrame();
  const a = ctaAt;
  const logo = useSpr(f - a - 40, 14, 140);
  const fade = k(f, FRAMES_TOTAL - 12, FRAMES_TOTAL - 1);
  const words = ['Follow', 'untuk', 'tips', 'lagi'];
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <Bg dark at={a} seed={0} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center', fontFamily: C.font, fontWeight: 700, fontSize: 44, color: '#fff'}}>
        {words.map((w, i) => {
          const v = k(f, a + 4 + i * 3, a + 12 + i * 3);
          return (
            <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: v, color: w === 'tips' ? C.lime : '#fff', textShadow: w === 'tips' ? `0 0 24px ${C.lime}aa` : 'none'}}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.85 + logo * 0.15})`}}>
        <Img src={staticFile('logo-white.png')} style={{width: 300}} />
      </div>
    </AbsoluteFill>
  );
};

type Cue = [number, string, number];
const cues = (): Cue[] => [
  [2, 'min_thump', 0.55],
  [14, 'min_swish', 0.35],
  ...[0, 1, 2, 3, 4].map((i) => [tipAt(i), isDark(i) ? 'min_whoosh' : 'min_swish', 0.4] as Cue),
  ...[0, 1, 2, 3, 4].map((i) => [tipAt(i) + 14, 'pop', 0.45] as Cue),
  [proAt, 'min_whoosh', 0.45],
  [proAt + 2, 'min_thump', 0.45],
  [ctaAt, 'min_whoosh', 0.4],
  [ctaAt + 40, 'min_chime', 0.45],
];

export const ReelFramesTips: React.FC<{setId: string}> = ({setId}) => {
  const set = SETS.find((x) => x.id === setId) ?? SETS[0];
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['italic 300 40px Poppins', '400 40px Poppins', '500 40px Poppins', '700 40px Poppins', '800 40px Poppins', '900 40px Poppins', '700 40px "Playfair Display"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  const f = useCurrentFrame();
  const dark = f >= proAt ? true : f >= HOOK ? isDark(Math.min(4, Math.floor((f - HOOK) / TIP))) : false;
  return (
    <AbsoluteFill style={{background: C.black}}>
      <Audio src={staticFile('music_infographics.mp3')} volume={(fr) => interpolate(fr, [0, 10, FRAMES_TOTAL - 25, FRAMES_TOTAL - 1], [0, 0.65, 0.65, 0], cl)} />
      {cues().map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Beat from={0} len={HOOK}>
        <HookBeat set={set} />
      </Beat>
      {set.tips.map((tip, i) => (
        <Beat key={i} from={tipAt(i)} len={TIP}>
          <TipBeat tip={tip} i={i} />
        </Beat>
      ))}
      <Beat from={proAt} len={PRO}>
        <ProBeat set={set} />
      </Beat>
      <Beat from={ctaAt} len={CTA}>
        <CtaBeat />
      </Beat>
      {f < ctaAt && <Brand dark={dark} set={set} />}
    </AbsoluteFill>
  );
};
