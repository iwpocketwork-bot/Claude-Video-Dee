import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';

// Style 07 "Pocket Showcase": before → final output frame. A light page with a phone in the middle
// showing the motion-graphic "final output", a "BEFORE: cuma skrip" card on the left with a sketched arrow,
// and a fixed CTA at the bottom. Content: Kelas Video Guna AI (text only, no VO).
const C = {
  page: '#e7e7e3',
  screen: '#0d0e13',
  card: '#17181d',
  lime: '#f7fd92',
  orange: '#ff6b3d',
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

export const SHOWCASE_TOTAL = s(52.5);
// screen scenes (seconds)
const S = {mg: 0, tl: 3.0, code: 6.0, idea: 8.0, nocode: 13.0, prompt: 16.0, iter: 20.0, dir: 24.0, kelas: 27.0, feat: 33.0, tools: 39.0, q: 45.0, end: 48.0};
const ORDER = [S.mg, S.tl, S.code, S.idea, S.nocode, S.prompt, S.iter, S.dir, S.kelas, S.feat, S.tools, S.q, S.end, 52.5];

// phone geometry (page coordinates)
const PX = 250;
const PY = 120;
const PW = 680;
const PH = 1300;
const BZ = 12; // bezel
const SW = PW - BZ * 2; // 656
const SH = PH - BZ * 2; // 1276

const Mono: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: C.mono, fontSize: 20, letterSpacing: 2, textTransform: 'uppercase', color: C.grey, ...style}}>{children}</div>
);
const Mark: React.FC<{size?: number | string; style?: React.CSSProperties}> = ({size = '0.85em', style}) => (
  <Img src={staticFile('brand/claude.svg')} style={{height: size, width: size, display: 'inline-block', verticalAlign: '-0.1em', ...style}} />
);

/** a scene inside the phone screen: pops in, blurs out at the next scene */
const Scene: React.FC<{from: number; to: number; children: (a: number) => React.ReactNode}> = ({from, to, children}) => {
  const f = useCurrentFrame();
  const a = s(from);
  const b = s(to);
  if (f < a || f >= b + 4) return null;
  const inn = k(f, a, a + 8);
  const out = k(f, b - 4, b + 4);
  return <AbsoluteFill style={{opacity: inn * (1 - out), transform: `scale(${0.96 + inn * 0.04 + out * 0.05})`, filter: `blur(${(1 - inn) * 8 + out * 10}px)`}}>{children(a)}</AbsoluteFill>;
};
/** big condensed-feel headline built from Poppins 900 */
const Big: React.FC<{lines: (string | [string, 'lime' | 'chip'])[]; at: number; size: number; top: number; step?: number}> = ({lines, at, size, top, step = 5}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: C.font, fontWeight: 900, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.03, textTransform: 'uppercase', color: '#fff'}}>
      {lines.map((ln, i) => {
        const [t, m] = typeof ln === 'string' ? [ln, undefined] : ln;
        const sp = useSpr(f - at - i * step, 12, 190);
        return (
          <div key={i} style={{opacity: Math.min(1, sp * 1.5), transform: `translateY(${(1 - sp) * 40}px) scale(${0.9 + sp * 0.1})`}}>
            <span style={{color: m === 'lime' ? C.lime : m === 'chip' ? C.ink : '#fff', background: m === 'chip' ? C.lime : 'transparent', padding: m === 'chip' ? '0 .12em' : 0, borderRadius: 8, lineHeight: 1.05, display: 'inline-block'}}>{t}</span>
          </div>
        );
      })}
    </div>
  );
};
const Typed: React.FC<{text: string; a: number; b: number}> = ({text, a, b}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [a, b], [0, text.length], cl));
  return (
    <>
      {text.slice(0, n)}
      {f < b + 10 && <span style={{color: C.lime, opacity: Math.floor(f / 8) % 2 ? 1 : 0}}>|</span>}
    </>
  );
};

// ------------------------------------------------------------------ screen scenes
const SceneMG = (a: number) => <MG a={a} />;
const MG: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const ring = k(f, a + 2, a + 26, io);
  const play = useSpr(f - a - 20, 10, 220);
  return (
    <>
      <svg width={SW} height={SH} style={{position: 'absolute'}}>
        <circle cx={150} cy={330} r={70} fill="none" stroke={C.lime} strokeWidth={8} strokeDasharray={440} strokeDashoffset={440 * (1 - ring)} />
        <path d={`M60 ${430} L${60 + 540 * ring} ${400 - 60 * ring}`} stroke={C.lime} strokeWidth={6} strokeLinecap="round" />
      </svg>
      <Big lines={['Motion', ['Graphic', 'lime']]} at={a + 4} size={116} top={500} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 770, display: 'flex', justifyContent: 'center', transform: `scale(${play})`}}>
        <div style={{width: 110, height: 110, borderRadius: 26, border: `6px solid ${C.lime}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 0, height: 0, borderTop: '26px solid transparent', borderBottom: '26px solid transparent', borderLeft: `40px solid ${C.lime}`, marginLeft: 8}} />
        </div>
      </div>
    </>
  );
};
const SceneTL = (a: number) => <TL a={a} />;
const TL: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const play = k(f, a + 6, a + 60, Easing.linear);
  const x = k(f, a + 50, a + 62, io);
  return (
    <>
      <Mono style={{position: 'absolute', left: 50, top: 300}}>timeline · satu-satu</Mono>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} style={{position: 'absolute', left: 50, right: 50, top: 350 + r * 70, display: 'flex', gap: 8}}>
          {new Array(6).fill(0).map((_, c) => (
            <div key={c} style={{height: 46, flex: 1 + ((r * 5 + c * 3) % 3), borderRadius: 8, background: (r + c) % 3 === 0 ? 'rgba(247,253,146,.75)' : 'rgba(255,255,255,.16)', opacity: k(f, a + c * 2 + r * 2, a + c * 2 + r * 2 + 8)}} />
          ))}
        </div>
      ))}
      <div style={{position: 'absolute', left: 50 + play * (SW - 100), top: 330, width: 3, height: 320, background: '#fff'}} />
      <svg width={SW} height={SH} style={{position: 'absolute'}}>
        <path d={`M70 340 L${70 + (SW - 140) * x} ${340 + 300 * x}`} stroke={C.orange} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${SW - 70} 340 L${SW - 70 - (SW - 140) * x} ${340 + 300 * x}`} stroke={C.orange} strokeWidth={14} strokeLinecap="round" />
      </svg>
    </>
  );
};
const CODE_LINES = ['const title = scene.enter("left");', 'cards.map((c, i) => pop(c, i * 4));', 'theme.accent = "#f7fd92";'];
const SceneCode = (a: number) => (
  <>
    <Big lines={[['Code', 'chip']]} at={a + 2} size={150} top={330} />
    <div style={{position: 'absolute', left: 50, right: 50, top: 560, background: C.card, borderRadius: 22, padding: '24px 26px', border: '1px solid rgba(255,255,255,.1)', fontFamily: C.mono, fontSize: 22, lineHeight: 1.7, color: '#d9d9de'}}>
      {CODE_LINES.map((l, i) => (
        <div key={i}>
          <span style={{color: C.grey}}>{i + 1} </span>
          <Typed text={l} a={a + 8 + i * 12} b={a + 18 + i * 12} />
        </div>
      ))}
    </div>
  </>
);
const SceneIdea = (a: number) => <Idea a={a} />;
const Idea: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const draw = k(f, a + 4, a + 40, io);
  const plus = useSpr(f - a - 80, 11, 200);
  return (
    <>
      <Mono style={{position: 'absolute', left: 90, top: 300, color: C.lime}}>idea</Mono>
      <svg width={SW} height={SH} style={{position: 'absolute'}}>
        <rect x={90} y={340} width={476} height={300} rx={8} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray={1560} strokeDashoffset={1560 * (1 - draw)} />
        <rect x={130} y={380} width={220} height={26} rx={4} fill="none" stroke="#fff" strokeWidth={3} opacity={k(f, a + 30, a + 40)} />
        <rect x={130} y={440} width={140} height={120} rx={4} fill="none" stroke="#fff" strokeWidth={3} opacity={k(f, a + 36, a + 46)} />
        <circle cx={480} cy={560} r={34} fill="none" stroke={C.lime} strokeWidth={4} opacity={k(f, a + 42, a + 52)} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: Math.min(1, plus * 1.5), transform: `scale(${0.7 + plus * 0.3})`}}>
        <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 70, color: C.ink, background: C.lime, borderRadius: 14, padding: '2px 22px'}}>CODE</div>
        <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 60, color: '#fff'}}>+</div>
        <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 70, color: C.ink, background: C.lime, borderRadius: 14, padding: '2px 22px'}}>AI</div>
      </div>
    </>
  );
};
const SceneNoCode = (a: number) => <Big lines={[['Tak perlu', 'chip'], 'tulis code', 'sendiri']} at={a + 2} size={96} top={400} step={6} />;
const PROMPT = 'Tajuk masuk dari kiri, 3 kad keluar satu-satu, warna lime.';
const ScenePrompt = (a: number) => <Prompt a={a} />;
const Prompt: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  return (
  <>
    <div style={{position: 'absolute', left: 40, right: 40, top: 340, background: C.card, borderRadius: 24, padding: 28, border: '1px solid rgba(255,255,255,.1)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Mono>arahan anda</Mono>
        <div style={{fontFamily: C.font, fontWeight: 700, fontSize: 20, background: C.lime, color: C.ink, borderRadius: 20, padding: '4px 14px'}}>
          <Mark size={18} style={{marginRight: 6}} />AI
        </div>
      </div>
      <div style={{fontFamily: C.font, fontSize: 32, lineHeight: 1.45, color: '#fff', marginTop: 18, minHeight: 140}}>
        "<Typed text={PROMPT} a={a + 6} b={a + 80} />"
      </div>
    </div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 660, background: 'rgba(255,255,255,.06)', borderRadius: 24, padding: '20px 28px', border: '1px solid rgba(255,255,255,.08)', fontFamily: C.mono, fontSize: 20, lineHeight: 1.7, color: C.lime}}>
      {['// AI tulis code…', 'title.enter("left")', 'cards.stagger(3)'].map((l, i) => (
        <div key={i} style={{opacity: k(f, a + 86 + i * 6, a + 94 + i * 6)}}>{l}</div>
      ))}
    </div>
  </>
  );
};
const SceneIter = (a: number) => <Iter a={a} />;
const Iter: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const v = f < a + 40 ? 0 : f < a + 80 ? 1 : 2; // v1 row, v2 column, ✓
  const tabs = ['v1', 'v2', '✓ siap'];
  return (
    <>
      <div style={{position: 'absolute', left: 50, right: 50, top: 300, display: 'flex', gap: 10}}>
        {tabs.map((t, i) => (
          <div key={t} style={{fontFamily: C.font, fontWeight: 700, fontSize: 22, padding: '6px 18px', borderRadius: 20, background: i === v ? C.lime : 'rgba(255,255,255,.1)', color: i === v ? C.ink : '#fff'}}>{t}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 60, top: 380, fontFamily: C.font, fontWeight: 900, fontSize: 64, color: '#fff'}}>TAJUK</div>
      {[0, 1, 2].map((i) => {
        const row = {x: 60 + i * 186, y: 480, w: 166, h: 120};
        const col = {x: 60, y: 480 + i * 104, w: 536, h: 86};
        const t = k(f, a + 40, a + 52, io);
        const x = interpolate(t, [0, 1], [row.x, col.x]);
        const y = interpolate(t, [0, 1], [row.y, col.y]);
        const w = interpolate(t, [0, 1], [row.w, col.w]);
        const h = interpolate(t, [0, 1], [row.h, col.h]);
        const done = v === 2;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 12, background: done ? '#fff' : C.lime, opacity: k(f, a + 4 + i * 4, a + 12 + i * 4)}} />;
      })}
      <div style={{position: 'absolute', left: 40, top: 280, width: SW - 80, height: 600, borderRadius: 28, border: `3px solid ${C.lime}`, opacity: v === 2 ? k(f, a + 80, a + 90) : 0}} />
      <div style={{position: 'absolute', right: 60, top: 830, fontFamily: C.mono, fontSize: 20, color: C.lime, opacity: k(f, a + 20, a + 30)}}>{v === 0 ? '"besarkan tajuk"' : v === 1 ? '"susun menegak"' : '"ok, siap!"'}</div>
    </>
  );
};
const THUMBS = ['style06/t1.jpg', 'claudeedit/raw.jpg', 'style06/t2.jpg', 'style06/t3.jpg', 'style06/t4.jpg', ''];
const SceneDir = (a: number) => <Dir a={a} />;
const Dir: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const tag = useSpr(f - a - 10, 11, 200);
  const ai = useSpr(f - a - 44, 11, 200);
  return (
    <>
      <div style={{position: 'absolute', left: 30, right: 30, top: 230, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
        {THUMBS.map((t, i) =>
          t === '' ? (
            <div key="you" style={{height: 300, borderRadius: 14, background: C.card, border: `2px dashed ${C.lime}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.font, fontWeight: 700, fontSize: 24, color: C.lime, opacity: k(f, a + i * 3, a + i * 3 + 8)}}>▶ video anda</div>
          ) : (
          <Img key={t} src={staticFile(t)} style={{width: '100%', height: 300, objectFit: 'cover', borderRadius: 14, opacity: k(f, a + i * 3, a + i * 3 + 8), transform: `scale(${0.9 + k(f, a + i * 3, a + i * 3 + 8) * 0.1})`}} />
          ),
        )}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', transform: `scale(${tag}) rotate(-3deg)`}}>
        <div style={{fontFamily: C.font, fontWeight: 900, fontSize: 88, background: C.lime, color: C.ink, padding: '0 26px', borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,.5)'}}>DIRECTOR</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', opacity: Math.min(1, ai * 1.5), transform: `scale(${0.7 + ai * 0.3})`}}>
        <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 40, color: '#fff', background: C.card, borderRadius: 40, padding: '10px 28px', border: '1px solid rgba(255,255,255,.15)'}}>
          <Mark size={34} style={{marginRight: 10}} />AI buat kerja edit
        </div>
      </div>
    </>
  );
};
const SceneKelas = (a: number) => <Kelas a={a} />;
const Kelas: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 330, fontFamily: C.font, fontWeight: 700, fontSize: 56, color: C.lime, opacity: k(f, a + 2, a + 10)}}>Kelas</div>
      <Big lines={['Video', 'Guna']} at={a + 6} size={130} top={400} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: C.font, fontWeight: 900, fontSize: 170, lineHeight: 1, color: C.lime, opacity: k(f, a + 18, a + 26), transform: `scale(${0.85 + k(f, a + 18, a + 26) * 0.15})`}}>
        AI<span style={{opacity: Math.floor(f / 12) % 2 ? 1 : 0}}>_</span>
      </div>
      <Mono style={{position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', opacity: k(f, a + 40, a + 50)}}>by pocket production</Mono>
    </>
  );
};
const FEATS: [string, string][] = [
  ['▶', 'Tutorial step-by-step'],
  ['⌘', 'Prompt siap guna'],
  ['◧', 'Style Library · 6 style'],
  ['◎', 'Group support'],
];
const SceneFeat = (a: number) => <Feat a={a} />;
const Feat: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const at = [0, 1.5, 3.2, 4.6].map((x) => a + s(x));
  return (
    <>
      <Mono style={{position: 'absolute', left: 50, top: 270, color: C.lime}}>dalam kelas</Mono>
      {FEATS.map(([ic, t], i) => {
        const sp = useSpr(f - at[i], 13, 180);
        const cur = f >= at[i] && f < (at[i + 1] ?? a + s(6));
        return (
          <div key={t} style={{position: 'absolute', left: 40, right: 40, top: 320 + i * 140, height: 116, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', borderRadius: 24, background: cur ? C.lime : C.card, color: cur ? C.ink : '#fff', border: '1px solid rgba(255,255,255,.1)', opacity: Math.min(1, sp * 1.5), transform: `translateX(${(1 - sp) * 80}px)`}}>
            <div style={{width: 64, height: 64, borderRadius: 18, background: cur ? C.ink : 'rgba(255,255,255,.1)', color: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>{ic}</div>
            <div style={{fontFamily: C.font, fontWeight: 700, fontSize: 36}}>{t}</div>
          </div>
        );
      })}
    </>
  );
};
const SceneTools = (a: number) => <Tools a={a} />;
const Tools: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const own = useSpr(f - a - s(2.6), 12, 190);
  return (
    <>
      <Big lines={['Boleh guna']} at={a + 2} size={70} top={300} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 420, display: 'flex', gap: 22, alignItems: 'center'}}>
        {[0, 1].map((i) => {
          const sp = useSpr(f - a - 8 - i * 10, 13, 180);
          return (
            <div key={i} style={{flex: 1, height: 300, borderRadius: 26, background: C.card, border: `2px solid ${i === 0 ? C.lime : 'rgba(255,255,255,.15)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: Math.min(1, sp * 1.5), transform: `translateY(${(1 - sp) * 50}px)`}}>
              {i === 0 ? <Mark size={90} /> : <div style={{width: 90, height: 90, borderRadius: 45, border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.font, fontWeight: 800, fontSize: 30, color: '#fff'}}>GPT</div>}
              <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 40, color: '#fff'}}>{i === 0 ? 'Claude' : 'ChatGPT'}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 410 + 150 - 30, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: C.lime, color: C.ink, fontFamily: C.font, fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k(f, a + 24, a + 32)}}>ATAU</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', opacity: Math.min(1, own * 1.5), transform: `scale(${0.7 + own * 0.3})`}}>
        <div style={{fontFamily: C.font, fontWeight: 700, fontSize: 32, background: C.lime, color: C.ink, borderRadius: 30, padding: '10px 28px'}}>✓ Akaun anda sendiri</div>
      </div>
    </>
  );
};
const SceneQ = (a: number) => <Q a={a} />;
const Q: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const sp = useSpr(f - a - 2, 9, 200);
  const g = Math.sin(f * 1.7) * (1 - k(f, a + 30, a + 50)) * 6;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: C.font, fontWeight: 900, fontSize: 420, lineHeight: 1, color: C.lime, transform: `scale(${sp}) translateX(${g}px)`}}>?</div>
      <Big lines={[['Prosesnya?', 'lime']]} at={a + 14} size={88} top={760} />
    </>
  );
};
const SceneEnd = (a: number) => <End a={a} />;
const End: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const btn = useSpr(f - a - 24, 11, 190);
  const logo = useSpr(f - a - 56, 14, 140);
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: C.font, fontWeight: 700, fontSize: 52, color: C.lime, opacity: k(f, a + 2, a + 10)}}>Kelas</div>
      <Big lines={['Video', 'Guna', ['AI', 'lime']]} at={a + 4} size={124} top={370} step={4} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', transform: `scale(${btn})`}}>
        <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 38, background: C.lime, color: C.ink, borderRadius: 40, padding: '14px 36px', boxShadow: `0 0 50px ${C.lime}55`}}>Komen "POCKET" →</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', opacity: logo}}>
        <Img src={staticFile('logo-white.png')} style={{width: 220}} />
      </div>
    </>
  );
};
const SCENES = [SceneMG, SceneTL, SceneCode, SceneIdea, SceneNoCode, ScenePrompt, SceneIter, SceneDir, SceneKelas, SceneFeat, SceneTools, SceneQ, SceneEnd];

// ------------------------------------------------------------------ caption inside the phone (script lines)
const CAPS: [number, number, string][] = [
  [0.2, 1.4, 'Nak buat video'],
  [1.4, 2.9, 'motion graphic macam ni?'],
  [3.1, 4.5, 'Video ni tak diedit'],
  [4.5, 5.9, 'satu-satu dalam timeline.'],
  [6.1, 7.9, 'Kami bina guna code.'],
  [8.1, 9.8, 'Idea dalam kepala,'],
  [9.8, 11.4, 'terus jadi visual yang bergerak,'],
  [11.4, 12.9, 'dengan bantuan AI.'],
  [13.1, 15.8, 'Takyah tulis code sendiri.'],
  [16.1, 17.9, 'Cerita je apa yang anda nak,'],
  [17.9, 19.8, 'AI yang tulis code-nya.'],
  [20.1, 21.6, 'Lepas tu semak, minta ubah,'],
  [21.6, 23.8, 'betulkan sampai jadi.'],
  [24.1, 25.5, 'Anda jadi director.'],
  [25.5, 26.9, 'AI buat kerja edit.'],
  [27.1, 29.4, 'Dalam Kelas Video Guna AI,'],
  [29.4, 32.8, 'kami tunjuk cara sebenar Pocket buat video ni.'],
  [33.1, 34.6, 'Ada tutorial step-by-step,'],
  [34.6, 36.2, 'prompt siap guna,'],
  [36.2, 37.6, 'style yang dah di-lock,'],
  [37.6, 38.9, 'dan group support.'],
  [39.1, 41.5, 'Boleh guna Claude atau ChatGPT,'],
  [41.5, 44.8, 'dengan akaun anda sendiri.'],
  [45.1, 47.8, 'Nak tahu prosesnya?'],
  [48.0, 52.2, 'Komen "POCKET" kat bawah.'],
];
const HIGHLIGHT = ['motion', 'graphic', 'code.', 'AI.', 'AI', 'code-nya.', 'director.', 'edit.', 'jadi.', 'Claude', 'ChatGPT,', 'sendiri.', 'prosesnya?', '"POCKET"', 'support.'];
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const cur = CAPS.find(([a, b]) => f >= s(a) && f < s(b));
  if (!cur) return null;
  const a = s(cur[0]);
  const words = cur[2].split(' ');
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1060, textAlign: 'center', fontFamily: C.font, fontWeight: 800, fontSize: 40, lineHeight: 1.25, color: '#fff'}}>
      {words.map((w, i) => {
        const v = k(f, a + i * 2, a + i * 2 + 5);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: v, transform: `translateY(${(1 - v) * 12}px)`, color: HIGHLIGHT.includes(w) ? C.lime : '#fff'}}>
            {w === 'Claude' ? (
              <>
                <Mark size={34} style={{marginRight: 6}} />
                Claude
              </>
            ) : (
              w
            )}
          </span>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ page chrome
const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const inn = useSpr(f, 16, 120);
  return (
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 70, background: '#2a2b30', padding: BZ, boxSizing: 'border-box', boxShadow: '0 40px 80px rgba(20,20,20,.28), inset 0 0 0 2px rgba(255,255,255,.18)', transform: `translateY(${(1 - inn) * 60}px)`, opacity: Math.min(1, inn * 1.5)}}>
      <div style={{position: 'relative', width: SW, height: SH, borderRadius: 58, overflow: 'hidden', background: C.screen}}>
        <div style={{position: 'absolute', left: -160, top: -200, width: 700, height: 700, borderRadius: '50%', background: 'rgba(247,253,146,.10)', filter: 'blur(120px)'}} />
        <div style={{position: 'absolute', right: -200, bottom: -160, width: 600, height: 600, borderRadius: '50%', background: 'rgba(247,253,146,.06)', filter: 'blur(120px)'}} />
        {SCENES.map((fn, i) => (
          <Scene key={i} from={ORDER[i]} to={ORDER[i + 1]}>
            {fn}
          </Scene>
        ))}
        <Caption />
      </div>
    </div>
  );
};
const SCRIPT = ['Nak buat video motion…', 'Video ni tak diedit…', 'Kami bina guna code.', 'Idea dalam kepala…', 'Takyah tulis code…', 'Anda jadi director.', 'Kelas Video Guna AI…', 'Komen "POCKET"…'];
const Before: React.FC = () => {
  const f = useCurrentFrame();
  const inn = useSpr(f - 10, 14, 150);
  const line = Math.min(SCRIPT.length - 1, Math.floor((f / 30 / 52) * SCRIPT.length));
  const draw = k(f, 20, 44, io);
  return (
    <>
      <div style={{position: 'absolute', left: 18, top: 900, width: 214, opacity: Math.min(1, inn * 1.4), transform: `translateX(${(1 - inn) * -60}px) rotate(-3deg)`}}>
        <div style={{background: '#fff', borderRadius: 18, padding: '16px 16px 14px', boxShadow: '0 20px 40px rgba(0,0,0,.18)'}}>
          <div style={{fontFamily: C.mono, fontWeight: 700, fontSize: 18, color: C.ink, letterSpacing: 2}}>BEFORE</div>
          <div style={{fontFamily: C.font, fontWeight: 600, fontSize: 20, color: '#55565c', marginBottom: 10}}>cuma skrip</div>
          {SCRIPT.map((t, i) => (
            <div key={i} style={{fontFamily: C.mono, fontSize: 13, lineHeight: 1.6, color: i === line ? C.ink : '#a3a3a8', background: i === line ? C.lime : 'transparent', borderRadius: 4, padding: '0 4px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{t}</div>
          ))}
        </div>
      </div>
      {/* sketched arrow from the script card into the phone */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <path d="M120 880 C 110 780, 180 720, 262 742" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - draw)} />
        <path d="M240 724 L264 742 L238 760" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={k(f, 40, 46)} />
      </svg>
    </>
  );
};
const Page: React.FC = () => {
  const f = useCurrentFrame();
  const pill = useSpr(f - 16, 12, 170);
  const pulse = 1 + Math.sin(f / 9) * 0.02;
  return (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #f2f2ef 0%, ${C.page} 60%, #d8d8d3 100%)`}} />
      <Mono style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', color: C.ink, fontWeight: 700, fontSize: 22}}>// final output //</Mono>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: C.font, fontWeight: 600, fontSize: 44, color: C.ink, opacity: k(f, 10, 22)}}>Nak belajar buat video macam ni?</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', opacity: Math.min(1, pill * 1.4), transform: `scale(${(0.8 + pill * 0.2) * pulse})`}}>
        <div style={{fontFamily: C.font, fontWeight: 800, fontSize: 46, background: C.lime, color: C.ink, borderRadius: 50, padding: '16px 46px', border: `3px solid ${C.ink}`, boxShadow: '0 14px 30px rgba(0,0,0,.18)'}}>Komen "POCKET" di bawah ↓</div>
      </div>
    </>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  ...ORDER.slice(1, 13).map((x) => [s(x), 'min_swish', 0.3] as Cue),
  [20, 'pop', 0.35],
  [s(S.tl) + 52, 'min_thump', 0.4],
  ...new Array(9).fill(0).map((_, i) => [s(S.prompt) + 6 + i * 8, 'min_tick', 0.15] as Cue),
  [s(S.iter) + 40, 'click', 0.4],
  [s(S.iter) + 80, 'pop', 0.4],
  [s(S.dir) + 10, 'min_thump', 0.45],
  ...[0, 1.5, 3.2, 4.6].map((x) => [s(S.feat + x), 'pop', 0.3] as Cue),
  [s(S.q) + 2, 'min_thump', 0.5],
  [s(S.end) + 24, 'pop', 0.4],
  [s(S.end) + 56, 'min_chime', 0.45],
];

export const ReelShowcase: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['400 40px Poppins', '500 40px Poppins', '600 40px Poppins', '700 40px Poppins', '800 40px Poppins', '900 40px Poppins', '400 20px "JetBrains Mono"', '700 20px "JetBrains Mono"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  return (
    <AbsoluteFill>
      <Audio src={staticFile('music.mp3')} volume={(fr) => interpolate(fr, [0, 15, SHOWCASE_TOTAL - 30, SHOWCASE_TOTAL - 1], [0, 0.45, 0.45, 0], cl)} />
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Page />
      <Phone />
      <Before />
    </AbsoluteFill>
  );
};
