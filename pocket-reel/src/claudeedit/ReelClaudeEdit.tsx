import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';

// Pocket Clean (Style 06c) tutorial: "Edit Video Guna Claude, Step by Step" — 9:16, 58 s, timed to the script.
// VO lines are placed at their script start times (VO prop); captions carry the message when no VO is present.
const C = {
  light: '#f4f4ef',
  dark: '#0d0e13',
  card: '#141519',
  card2: '#1d1f25',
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
const useSpr = (frame: number, damping = 15, stiffness = 140) => {
  const {fps} = useVideoConfig();
  return spring({frame, fps, config: {damping, stiffness}});
};
const s = (x: number) => Math.round(x * 30);

// scene starts (frames) straight from the script
const T = {hook: 0, s1: s(4), s2: s(8), s3: s(11), s4: s(16), s5: s(20), s6: s(28), s7: s(32), s8: s(37), s9: s(43), s10: s(47), cta: s(51), logo: s(56)};
export const CE_TOTAL = s(58);
const STEPS = [T.s1, T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.cta];
const TITLES = ['Buka Claude & log masuk', 'Tekan New Chat', 'Tekan + → pilih video', 'Upload logo / muzik', 'Taip arahan edit', 'Claude proses video', 'Preview hasil', 'Minta pembetulan', 'Download MP4', 'Post ke media sosial'];
const DARK = (i: number) => i % 2 === 1; // steps 2,4,6,8,10 dark

// card geometry (portrait)
const CX = 90;
const CY = 560;
const CW = 900;
const CH = 780;

/** official Claude mark (simple-icons, brand colour #D97757) shown before the word "Claude" */
const Mark: React.FC<{size?: string | number; style?: React.CSSProperties}> = ({size = '0.82em', style}) => (
  <Img src={staticFile('brand/claude.svg')} style={{height: size, width: size, verticalAlign: '-0.08em', marginRight: '0.18em', display: 'inline-block', ...style}} />
);
const withMark = (t: string): React.ReactNode => {
  const parts = t.split('Claude');
  if (parts.length === 1) return t;
  return parts.map((p, i) => (
    <React.Fragment key={i}>
      {i > 0 && (
        <span style={{whiteSpace: 'nowrap'}}>
          <Mark />
          Claude
        </span>
      )}
      {p}
    </React.Fragment>
  ));
};

const Show: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const f = useCurrentFrame();
  return f >= from && f < to ? <>{children}</> : null;
};
const Mono: React.FC<{children: React.ReactNode; style?: React.CSSProperties; dark?: boolean}> = ({children, style, dark}) => (
  <div style={{fontFamily: C.mono, fontSize: 21, letterSpacing: 2, textTransform: 'uppercase', color: dark ? 'rgba(255,255,255,.5)' : '#7b7b84', ...style}}>{children}</div>
);
const Bg: React.FC<{dark?: boolean}> = ({dark}) => {
  const f = useCurrentFrame();
  const d = Math.sin(f / 60) * 30;
  return dark ? (
    <AbsoluteFill style={{background: C.dark}}>
      <div style={{position: 'absolute', right: -280 + d, top: -200, width: 950, height: 950, borderRadius: '50%', background: 'rgba(247,253,146,.15)', filter: 'blur(170px)'}} />
      <div style={{position: 'absolute', left: -320, bottom: -260 - d, width: 850, height: 850, borderRadius: '50%', background: 'rgba(56,225,245,.09)', filter: 'blur(170px)'}} />
    </AbsoluteFill>
  ) : (
    <AbsoluteFill style={{background: C.light}}>
      <div style={{position: 'absolute', right: -260 + d, top: -220, width: 900, height: 900, borderRadius: '50%', background: 'rgba(247,253,146,.75)', filter: 'blur(150px)'}} />
      <div style={{position: 'absolute', left: -300, bottom: -300 - d, width: 800, height: 800, borderRadius: '50%', background: 'rgba(210,214,200,.6)', filter: 'blur(160px)'}} />
    </AbsoluteFill>
  );
};
const Wipe: React.FC<{start: number; children: React.ReactNode}> = ({start, children}) => {
  const f = useCurrentFrame();
  const r = k(f, start, start + 16, io) * 2300;
  return <AbsoluteFill style={{clipPath: `circle(${r}px at 540px 900px)`}}>{children}</AbsoluteFill>;
};
type Wd = [string, number, React.CSSProperties?];
const Words: React.FC<{w: Wd[]; size: number; color: string; weight?: number; out?: number; style?: React.CSSProperties}> = ({w, size, color, weight = 700, out = 0, style}) => {
  const f = useCurrentFrame();
  return (
    <div style={{fontFamily: C.font, fontWeight: weight, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.025, color, ...style}}>
      {w.map(([t, at, st], i) => {
        if (t === '\n') return <br key={i} />;
        const v = k(f, at, at + 10);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: v * (1 - out), filter: `blur(${(1 - v) * 12 + out * 12}px)`, transform: `translateY(${(1 - v) * 16}px)`, ...st}}>
            {withMark(t)}
          </span>
        );
      })}
    </div>
  );
};
const ws = (text: string, at: number, step = 4, st?: Record<number, React.CSSProperties>): Wd[] => text.split(' ').map((t, i) => (t === '|' ? ['\n', 0] : [t, at + i * step, st?.[i]]));
const chip: React.CSSProperties = {background: C.lime, color: C.ink, padding: '0 .14em', borderRadius: 10};

/** dark UI card with tilt + spring entrance (Pocket Clean) */
const Card: React.FC<{at: number; x: number; y: number; w: number; h: number; children: React.ReactNode; out?: number; tilt?: [number, number]; bg?: string}> = ({at, x, y, w, h, children, out = 0, tilt = [5, -4], bg = C.card}) => {
  const f = useCurrentFrame();
  const sp = useSpr(f - at, 15, 130);
  const fl = Math.sin((f - at) / 30) * 1.2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 1800, opacity: Math.min(1, sp * 1.4) * (1 - out)}}>
      <div
        style={{
          width: '100%',
          height: '100%',
          background: bg,
          borderRadius: 34,
          border: '1.5px solid rgba(255,255,255,.09)',
          boxShadow: '0 50px 90px rgba(10,12,20,.30), 0 8px 20px rgba(0,0,0,.15)',
          transform: `rotateX(${tilt[0] + fl + (1 - sp) * 25}deg) rotateY(${tilt[1] + (1 - sp) * -15}deg) scale(${0.84 + sp * 0.16}) translateY(${(1 - sp) * 80}px)`,
          filter: `blur(${(1 - sp) * 10 + out * 14}px)`,
          color: '#fff',
          fontFamily: C.font,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** tap ripple at (x, y) inside a card */
const Tap: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useCurrentFrame();
  if (f < at - 10 || f > at + 24) return null;
  const pre = k(f, at - 10, at);
  const r = k(f, at, at + 20);
  return (
    <>
      <div style={{position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: 'rgba(255,255,255,.85)', opacity: pre * (1 - r), transform: `scale(${1 - r * 0.3})`, boxShadow: '0 6px 18px rgba(0,0,0,.3)'}} />
      <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, border: `3px solid ${C.lime}`, opacity: (1 - r) * (f >= at ? 1 : 0), transform: `scale(${0.3 + r * 0.9})`}} />
    </>
  );
};

/** Claude-style app chrome inside a card */
const AppBar: React.FC<{title?: string}> = ({title = 'Claude'}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 32px', borderBottom: '1px solid rgba(255,255,255,.08)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      {title === 'Claude' ? <Mark size={30} style={{marginRight: 0}} /> : <div style={{width: 18, height: 18, borderRadius: 9, background: C.orange}} />}
      <span style={{fontWeight: 600, fontSize: 30}}>{title}</span>
    </div>
    <span style={{fontFamily: C.mono, fontSize: 20, color: C.grey}}>9:41</span>
  </div>
);
const Typed: React.FC<{text: string; a: number; b: number; caret?: boolean}> = ({text, a, b, caret = true}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [a, b], [0, text.length], cl));
  return (
    <>
      {text.slice(0, n)}
      {caret && f < b + 6 && <span style={{opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: C.lime}}>|</span>}
    </>
  );
};
const Bubble: React.FC<{at: number; me?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({at, me, children, style}) => {
  const f = useCurrentFrame();
  const sp = useSpr(f - at, 14, 170);
  return (
    <div style={{display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', opacity: Math.min(1, sp * 1.5), transform: `translateY(${(1 - sp) * 30}px) scale(${0.94 + sp * 0.06})`, transformOrigin: me ? '100% 100%' : '0 100%', ...style}}>
      <div style={{maxWidth: 700, background: me ? C.card2 : 'transparent', border: me ? '1px solid rgba(255,255,255,.1)' : 'none', borderRadius: 26, padding: me ? '20px 26px' : '6px 4px', fontSize: 30, lineHeight: 1.4}}>{children}</div>
    </div>
  );
};
const Check: React.FC<{at: number; children: React.ReactNode; size?: number}> = ({at, children, size = 30}) => {
  const f = useCurrentFrame();
  const v = k(f, at, at + 8);
  const sp = useSpr(f - at - 4, 10, 220);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: v, transform: `translateX(${(1 - v) * 24}px)`, fontSize: size, fontWeight: 500}}>
      <div style={{width: size * 1.3, height: size * 1.3, borderRadius: size, background: C.lime, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.8, fontWeight: 800, transform: `scale(${sp})`}}>✓</div>
      <span>{children}</span>
    </div>
  );
};
const Progress: React.FC<{a: number; b: number; w?: number; label?: string}> = ({a, b, w = 620, label}) => {
  const f = useCurrentFrame();
  const p = k(f, a, b, Easing.bezier(0.4, 0, 0.2, 1));
  return (
    <div>
      <div style={{width: w, height: 14, borderRadius: 7, background: 'rgba(255,255,255,.12)', overflow: 'hidden'}}>
        <div style={{width: `${p * 100}%`, height: '100%', background: C.lime, borderRadius: 7}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: C.mono, fontSize: 20, color: C.grey}}>
        <span>{label}</span>
        <span style={{color: p >= 1 ? C.lime : C.grey}}>{p >= 1 ? '✓ siap' : `${Math.round(p * 100)}%`}</span>
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ persistent step header
const StepHeader: React.FC = () => {
  const f = useCurrentFrame();
  const idx = STEPS.findIndex((st, i) => f >= st && f < (STEPS[i + 1] ?? Infinity));
  if (idx < 0 || idx > 9) return null;
  const dark = DARK(idx);
  const a = STEPS[idx];
  const done = (i: number) => (i < idx ? 1 : i === idx ? k(f, a + 4, a + 18) : 0);
  const vis = k(f, T.s1, T.s1 + 10) * (1 - k(f, T.cta - 4, T.cta + 8));
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 150, opacity: vis}}>
      <Mono dark={dark} style={{color: dark ? 'rgba(255,255,255,.6)' : '#6b6b74'}}>
        Step {('0' + (idx + 1)).slice(-2)} / 10 · edit video guna <Mark size={20} style={{marginLeft: 4, marginRight: 6, verticalAlign: '-3px'}} />claude
      </Mono>
      <div style={{display: 'flex', gap: 8, marginTop: 16}}>
        {new Array(10).fill(0).map((_, i) => (
          <div key={i} style={{flex: 1, height: 8, borderRadius: 4, background: dark ? 'rgba(255,255,255,.14)' : 'rgba(17,18,20,.12)', overflow: 'hidden'}}>
            <div style={{width: `${done(i) * 100}%`, height: '100%', background: dark ? C.lime : C.ink}} />
          </div>
        ))}
      </div>
    </div>
  );
};

/** number chip + step title */
const StepTitle: React.FC<{i: number; at: number; out: number}> = ({i, at, out}) => {
  const f = useCurrentFrame();
  const dark = DARK(i);
  const n = useSpr(f - at - 4, 12, 200);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 260, display: 'flex', alignItems: 'flex-start', gap: 26, opacity: 1 - out, filter: `blur(${out * 10}px)`}}>
      <div style={{flex: 'none', width: 120, height: 120, borderRadius: 30, background: C.lime, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.font, fontWeight: 800, fontSize: 66, transform: `scale(${n}) rotate(${(1 - n) * -20}deg)`}}>{i + 1}</div>
      <Words w={ws(TITLES[i], at + 8, 4)} size={64} color={dark ? '#fff' : C.ink} style={{paddingTop: 8}} />
    </div>
  );
};

/** a step scene: background, wipe, title, card */
const Step: React.FC<{i: number; children: (a: number) => React.ReactNode}> = ({i, children}) => {
  const f = useCurrentFrame();
  const a = STEPS[i];
  const out = k(f, STEPS[i + 1] - 4, STEPS[i + 1] + 8);
  return (
    <Wipe start={a}>
      <Bg dark={DARK(i)} />
      <StepTitle i={i} at={a} out={out} />
      <Card at={a + 10} x={CX} y={CY} w={CW} h={CH} out={out} bg={DARK(i) ? '#17181d' : C.card}>
        {children(a)}
      </Card>
    </Wipe>
  );
};

// ------------------------------------------------------------------ hook
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const out = k(f, T.s1 - 4, T.s1 + 8);
  const strike = k(f, 52, 62, io);
  const guna = useSpr(f - 72, 11, 200);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: 80, right: 80, top: 330, opacity: 1 - out, filter: `blur(${out * 10}px)`}}>
        <Words w={ws('Edit video', 4, 5)} size={116} color={C.ink} />
        <div style={{display: 'flex', alignItems: 'baseline', flexWrap: 'wrap'}}>
          <Words w={ws('tanpa', 14, 5)} size={116} color={C.ink} />
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Words w={[['software?', 20, {color: C.ink}]]} size={116} color={C.ink} />
            <div style={{position: 'absolute', left: -6, top: '50%', height: 12, width: `${strike * 104}%`, background: C.orange, borderRadius: 6, transform: 'rotate(-4deg)'}} />
          </span>
        </div>
      </div>
      {/* a busy "software" timeline that gets swept away */}
      <Card at={10} x={110} y={820} w={860} h={330} out={Math.max(out, k(f, 64, 76))} tilt={[8, 6]}>
        <div style={{padding: 26}}>
          <Mono dark style={{color: C.orange}}>software · 47 panel · susah</Mono>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} style={{display: 'flex', gap: 6, marginTop: 18}}>
              {new Array(9).fill(0).map((_, c) => (
                <div key={c} style={{height: 34, flex: 1 + ((r * 7 + c * 3) % 4), borderRadius: 6, background: ['#3a3c44', '#4a3a34', '#2f3a44', '#44403a'][(r + c) % 4]}} />
              ))}
            </div>
          ))}
        </div>
      </Card>
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center', opacity: Math.min(1, guna * 1.4) * (1 - out), transform: `scale(${0.6 + guna * 0.4})`}}>
        <div style={{background: C.ink, color: C.lime, fontFamily: C.font, fontWeight: 800, fontSize: 92, padding: '18px 56px', borderRadius: 60, boxShadow: '0 30px 60px rgba(0,0,0,.25)'}}>{withMark('Guna Claude!')}</div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ steps 1–10 (card contents)
const S1 = (a: number) => (
  <>
    <AppBar />
    <div style={{padding: '70px 70px 0', textAlign: 'center'}}>
      <div style={{fontSize: 62, fontWeight: 700, letterSpacing: -1}}>Selamat datang</div>
      <div style={{fontSize: 28, color: C.grey, marginTop: 8}}>Log masuk untuk teruskan</div>
      <div style={{marginTop: 56, textAlign: 'left', background: C.card2, borderRadius: 20, padding: '24px 28px', fontSize: 30, border: '1px solid rgba(255,255,255,.1)'}}>
        <Typed text="anda@email.com" a={a + 24} b={a + 62} />
      </div>
      <div style={{marginTop: 26, background: C.lime, color: C.ink, borderRadius: 20, padding: '24px 0', fontSize: 32, fontWeight: 700}}>Log masuk</div>
    </div>
    <Tap at={a + 80} x={450} y={530} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, display: 'flex', justifyContent: 'center'}}>
      <Check at={a + 92}>Dah masuk</Check>
    </div>
  </>
);
const S2 = (a: number) => {
  return (
    <>
      <AppBar />
      <div style={{display: 'flex', height: CH - 90}}>
        <div style={{width: 330, borderRight: '1px solid rgba(255,255,255,.08)', padding: 26}}>
          <div style={{background: C.lime, color: C.ink, borderRadius: 18, padding: '18px 20px', fontSize: 28, fontWeight: 700}}>+ New chat</div>
          {[0.8, 0.6, 0.9, 0.5, 0.7].map((w, i) => (
            <div key={i} style={{height: 18, width: `${w * 100}%`, borderRadius: 9, background: 'rgba(255,255,255,.1)', marginTop: 34}} />
          ))}
        </div>
        <NewChatPane a={a} />
      </div>
      <Tap at={a + 40} x={190} y={150} />
    </>
  );
};
const NewChatPane: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const v = k(f, a + 46, a + 58);
  return (
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 30, opacity: v, transform: `translateY(${(1 - v) * 20}px)`}}>
      <div style={{fontSize: 40, fontWeight: 600, textAlign: 'center', lineHeight: 1.25}}>Apa yang boleh saya bantu?</div>
      <div style={{marginTop: 30, width: '100%', height: 70, borderRadius: 20, background: C.card2, border: '1px solid rgba(255,255,255,.1)'}} />
    </div>
  );
};
const InputBar: React.FC<{children?: React.ReactNode; plusHi?: boolean; send?: boolean}> = ({children, plusHi, send}) => (
  <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', alignItems: 'center', gap: 16, background: C.card2, border: '1px solid rgba(255,255,255,.12)', borderRadius: 26, padding: '16px 18px'}}>
    <div style={{width: 58, height: 58, borderRadius: 29, background: plusHi ? C.lime : 'rgba(255,255,255,.1)', color: plusHi ? C.ink : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 500}}>+</div>
    <div style={{flex: 1, fontSize: 28, lineHeight: 1.35, color: '#fff', minHeight: 40}}>{children}</div>
    <div style={{width: 58, height: 58, borderRadius: 29, background: send ? C.lime : 'rgba(255,255,255,.1)', color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 800}}>↑</div>
  </div>
);
const S3 = (a: number) => <S3C a={a} />;
const S3C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const menu = k(f, a + 30, a + 40) * (1 - k(f, a + 60, a + 66));
  const file = useSpr(f - a - 64, 14, 160);
  return (
    <>
      <AppBar />
      <div style={{position: 'absolute', left: 40, bottom: 140, width: 440, background: C.card2, borderRadius: 22, border: '1px solid rgba(255,255,255,.12)', padding: 12, opacity: menu, transform: `translateY(${(1 - menu) * 20}px)`}}>
        {['📎  Muat naik fail', '🖼  Gambar', '📁  Dari Drive'].map((t, i) => (
          <div key={t} style={{padding: '16px 18px', fontSize: 28, borderRadius: 14, background: i === 0 && f > a + 48 ? 'rgba(247,253,146,.16)' : 'transparent', color: i === 0 && f > a + 48 ? C.lime : '#fff'}}>{t}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 140, opacity: Math.min(1, file * 1.4), transform: `translateY(${(1 - file) * 40}px)`}}>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', background: C.card2, borderRadius: 24, padding: 22, border: '1px solid rgba(255,255,255,.1)'}}>
          <div style={{position: 'relative'}}>
            <Img src={staticFile('claudeedit/raw.jpg')} style={{width: 120, height: 160, objectFit: 'cover', borderRadius: 14, display: 'block'}} />
            <div style={{position: 'absolute', left: 8, top: 8, fontFamily: C.mono, fontWeight: 700, fontSize: 16, background: C.orange, color: '#fff', borderRadius: 6, padding: '2px 8px'}}>RAW</div>
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 30, fontWeight: 600}}>rakaman_raw.mp4</div>
            <div style={{fontFamily: C.mono, fontSize: 20, color: C.grey, marginTop: 4}}>48 MB · 0:52</div>
            <div style={{marginTop: 18}}>
              <Progress a={a + 70} b={a + 132} w={520} label="muat naik" />
            </div>
          </div>
        </div>
      </div>
      <InputBar plusHi={f > a + 22 && f < a + 66} />
      <Tap at={a + 26} x={70} y={CH - 60} />
      <Tap at={a + 52} x={200} y={CH - 250} />
    </>
  );
};
const S4 = (a: number) => (
  <>
    <AppBar />
    <div style={{padding: '40px 40px 0', display: 'flex', flexDirection: 'column', gap: 26}}>
      <Mono dark>Lampiran</Mono>
      <Check at={a + 6}>rakaman_raw.mp4</Check>
      <Check at={a + 30}>logo.png</Check>
      <Check at={a + 54}>lagu.mp3</Check>
      <div style={{display: 'flex', gap: 18, marginTop: 20}}>
        <FileTile at={a + 30} kind="PNG" label="logo" />
        <FileTile at={a + 54} kind="MP3" label="lagu" />
      </div>
      <Mono dark style={{marginTop: 6, color: 'rgba(255,255,255,.4)'}}>(jika ada — tak wajib)</Mono>
    </div>
  </>
);
const FileTile: React.FC<{at: number; kind: string; label: string}> = ({at, kind, label}) => {
  const f = useCurrentFrame();
  const sp = useSpr(f - at, 12, 180);
  return (
    <div style={{width: 200, height: 170, borderRadius: 22, background: C.card2, border: '1px solid rgba(255,255,255,.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp})`, opacity: Math.min(1, sp * 1.4)}}>
      <div style={{fontFamily: C.mono, fontWeight: 700, fontSize: 30, color: C.lime}}>{kind}</div>
      <div style={{fontSize: 24, color: C.grey, marginTop: 6}}>{label}</div>
    </div>
  );
};
const PROMPT = 'Potong 3 saat awal, tambah sari kata, logo kanan atas, saiz 9:16.';
const S5 = (a: number) => <S5C a={a} />;
const S5C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const sent = f >= a + 150;
  return (
    <>
      <AppBar />
      <div style={{position: 'absolute', left: 30, right: 30, top: 130}}>
        {sent && (
          <Bubble at={a + 150} me>
            {PROMPT}
          </Bubble>
        )}
        <div style={{display: 'flex', gap: 12, marginTop: 28, opacity: k(f, a + 168, a + 180)}}>
          {['Apa nak potong', 'Apa nak tambah', 'Saiz'].map((t) => (
            <div key={t} style={{fontFamily: C.mono, fontSize: 19, color: C.lime, border: '1px solid rgba(247,253,146,.35)', borderRadius: 30, padding: '8px 16px'}}>{t}</div>
          ))}
        </div>
      </div>
      <InputBar send={f >= a + 140 && !sent}>{!sent && <Typed text={PROMPT} a={a + 20} b={a + 136} />}</InputBar>
      <Tap at={a + 146} x={CW - 70} y={CH - 64} />
    </>
  );
};
const S6 = (a: number) => (
  <>
    <AppBar />
    <div style={{padding: '30px 34px'}}>
      <Bubble at={a + 4} me style={{marginBottom: 24}}>
        <span style={{fontSize: 24, color: C.grey}}>{PROMPT}</span>
      </Bubble>
      <Bubble at={a + 14}>
        <span style={{color: C.lime, fontWeight: 600}}>Baik, saya edit sekarang…</span>
      </Bubble>
      <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 24}}>
        <Check at={a + 30}>Potong 3 saat awal</Check>
        <Check at={a + 50}>Sari kata</Check>
        <Check at={a + 70}>Logo kanan atas</Check>
        <Check at={a + 90}>Saiz 9:16</Check>
      </div>
      <div style={{marginTop: 34}}>
        <Progress a={a + 20} b={a + 108} w={820} label="render video" />
      </div>
    </div>
  </>
);
const S7 = (a: number) => <S7C a={a} />;
const S7C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const play = k(f, a + 20, a + 140, Easing.linear);
  return (
    <>
      <AppBar />
      <div style={{display: 'flex', gap: 34, padding: '40px 40px'}}>
        <div style={{width: 340, height: 600, borderRadius: 26, overflow: 'hidden', position: 'relative', background: '#000'}}>
          <Sequence from={a} layout="none">
            <OffthreadVideo src={staticFile('ref/clean01_hires.mp4')} startFrom={s(13.75)} playbackRate={0.85} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%'}} />
          </Sequence>
          <Img src={staticFile('logo-white.png')} style={{position: 'absolute', right: 14, top: 16, width: 92, opacity: k(f, a + 30, a + 40)}} />
          <div style={{position: 'absolute', left: 16, right: 16, bottom: 64, textAlign: 'center', fontSize: 24, fontWeight: 700, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.7)', opacity: k(f, a + 70, a + 78)}}>Mulakan record!</div>
          <div style={{position: 'absolute', left: 16, right: 16, bottom: 24, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.3)'}}>
            <div style={{width: `${play * 100}%`, height: '100%', borderRadius: 4, background: C.lime}} />
          </div>
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 30, paddingTop: 30}}>
          <Mono dark>Semak</Mono>
          <Check at={a + 40}>Potongan</Check>
          <Check at={a + 70}>Sari kata</Check>
          <Check at={a + 100}>Audio</Check>
        </div>
      </div>
    </>
  );
};
const FIX = 'Besarkan sari kata, perlahankan muzik.';
const S8 = (a: number) => <S8C a={a} />;
const S8C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const sent = f >= a + 84;
  const spin = (f - a) * 6;
  return (
    <>
      <AppBar />
      <div style={{position: 'absolute', left: 34, right: 34, top: 130}}>
        {sent && <Bubble at={a + 84} me>{FIX}</Bubble>}
        {f >= a + 104 && (
          <Bubble at={a + 104} style={{marginTop: 24}}>
            <span style={{color: C.lime, fontWeight: 600}}>Siap! Ini versi 2.</span>
          </Bubble>
        )}
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 30, opacity: k(f, a + 124, a + 136)}}>
          <div style={{width: 56, height: 56, borderRadius: 28, border: `3px solid ${C.lime}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.lime, fontSize: 32, transform: `rotate(${spin}deg)`}}>↻</div>
          <span style={{fontSize: 30, fontWeight: 600}}>Ulang sampai puas.</span>
        </div>
      </div>
      <InputBar send={f >= a + 76 && !sent}>{!sent && <Typed text={FIX} a={a + 14} b={a + 72} />}</InputBar>
      <Tap at={a + 80} x={CW - 70} y={CH - 64} />
    </>
  );
};
const S9 = (a: number) => <S9C a={a} />;
const S9C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AppBar />
      <div style={{padding: '60px 50px'}}>
        <div style={{display: 'flex', gap: 26, alignItems: 'center', background: C.card2, borderRadius: 26, padding: 26, border: '1px solid rgba(255,255,255,.1)'}}>
          <div style={{width: 110, height: 140, borderRadius: 16, background: C.lime, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: 28}}>MP4</div>
          <div>
            <div style={{fontSize: 32, fontWeight: 600}}>video_akhir_v2.mp4</div>
            <div style={{fontFamily: C.mono, fontSize: 20, color: C.grey, marginTop: 6}}>9:16 · 1080p · 32 MB</div>
          </div>
        </div>
        <div style={{marginTop: 50, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: f > a + 30 ? C.card2 : C.lime, color: f > a + 30 ? C.lime : C.ink, borderRadius: 22, padding: '22px 60px', fontSize: 34, fontWeight: 700, border: `2px solid ${C.lime}`}}>⬇ Download</div>
        </div>
        <div style={{marginTop: 50}}>
          <Progress a={a + 34} b={a + 96} w={800} label="muat turun" />
        </div>
      </div>
      <Tap at={a + 28} x={450} y={470} />
    </>
  );
};
const PLAT: [string, string][] = [['TikTok', '♪'], ['Reels', '▶'], ['Threads', '@']];
const S10 = (a: number) => <S10C a={a} />;
const S10C: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AppBar title="Kongsi" />
      <div style={{padding: '50px 44px', display: 'flex', flexDirection: 'column', gap: 28}}>
        {PLAT.map(([n, ic], i) => {
          const at = a + 14 + i * 22;
          const sp = useSpr(f - at, 13, 170);
          const posted = k(f, at + 16, at + 24);
          return (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 24, background: C.card2, borderRadius: 26, padding: '24px 28px', border: '1px solid rgba(255,255,255,.1)', opacity: Math.min(1, sp * 1.4), transform: `translateX(${(1 - sp) * 60}px)`}}>
              <div style={{width: 70, height: 70, borderRadius: 20, background: '#fff', color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 800}}>{ic}</div>
              <div style={{flex: 1, fontSize: 36, fontWeight: 600}}>{n}</div>
              <div style={{background: C.lime, color: C.ink, borderRadius: 30, padding: '10px 22px', fontSize: 24, fontWeight: 700, opacity: posted, transform: `scale(${0.7 + posted * 0.3})`}}>Posted ✓</div>
            </div>
          );
        })}
      </div>
    </>
  );
};
const CONTENT = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];

// ------------------------------------------------------------------ CTA + logo
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const pill = useSpr(f - T.cta - 40, 12, 170);
  const out = k(f, T.logo - 6, T.logo + 6);
  return (
    <Wipe start={T.cta}>
      <Bg dark />
      <div style={{position: 'absolute', left: 80, right: 80, top: 640, textAlign: 'center', opacity: 1 - out, filter: `blur(${out * 10}px)`}}>
        <Words w={ws('Senang, kan?', T.cta + 8, 5, {1: {color: C.lime}})} size={120} color="#fff" />
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 70, opacity: Math.min(1, pill * 1.4), transform: `scale(${0.6 + pill * 0.4})`}}>
          <div style={{background: C.lime, color: C.ink, fontFamily: C.font, fontWeight: 800, fontSize: 60, padding: '22px 54px', borderRadius: 60, boxShadow: `0 0 70px ${C.lime}55`}}>Follow untuk tips AI!</div>
        </div>
        <Mono dark style={{marginTop: 40, fontSize: 26, color: 'rgba(255,255,255,.7)', opacity: k(f, T.cta + 70, T.cta + 84)}}>@pocket_production</Mono>
      </div>
    </Wipe>
  );
};
const LogoEnd: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpr(f - T.logo - 2, 14, 140);
  const fade = k(f, CE_TOTAL - 14, CE_TOTAL - 1);
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <Bg dark />
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', opacity: sp, transform: `scale(${0.85 + sp * 0.15})`, filter: `blur(${(1 - sp) * 8}px)`}}>
        <Img src={staticFile('logo-white.png')} style={{width: 320}} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ captions (VO lines, script timing)
const CAPS: [number, number, string][] = [
  [0.2, 2.4, 'Nak edit video tanpa software yang susah?'],
  [2.4, 3.9, 'Guna Claude!'],
  [4.1, 7.8, 'Buka app Claude dan log masuk.'],
  [8.1, 10.8, 'Tekan New Chat.'],
  [11.1, 13.2, 'Tekan butang tambah, pilih video anda,'],
  [13.2, 15.8, 'tunggu sampai siap muat naik.'],
  [16.1, 19.8, 'Ada logo atau lagu? Muat naik sekali.'],
  [20.1, 23.0, 'Taip arahan dengan jelas:'],
  [23.0, 25.6, 'apa nak dipotong, apa nak ditambah,'],
  [25.6, 27.8, 'dan saiz video.'],
  [28.1, 31.8, 'Claude akan edit secara automatik.'],
  [32.1, 34.4, 'Tonton video yang Claude hantar.'],
  [34.4, 36.8, 'Semak potongan, sari kata dan audio.'],
  [37.1, 39.8, 'Tak puas hati? Beritahu saja.'],
  [39.8, 42.8, 'Ulang sampai anda puas.'],
  [43.1, 46.8, 'Siap? Muat turun video akhir.'],
  [47.1, 50.8, 'Terus post ke TikTok, Reels atau Threads.'],
];
const Capsule: React.FC = () => {
  const f = useCurrentFrame();
  const cur = CAPS.find(([a, b]) => f >= s(a) && f < s(b));
  if (!cur) return null;
  const a = s(cur[0]);
  const b = s(cur[1]);
  const v = k(f, a, a + 7) * (1 - k(f, b - 5, b));
  return (
    <div style={{position: 'absolute', top: 1430, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#fff', color: C.ink, fontFamily: C.font, fontWeight: 500, fontSize: 34, padding: '13px 32px', borderRadius: 40, boxShadow: '0 12px 30px rgba(0,0,0,.16)', opacity: v, transform: `translateY(${(1 - v) * 12}px) scale(${0.94 + v * 0.06})`, filter: `blur(${(1 - v) * 6}px)`, whiteSpace: 'nowrap'}}>{withMark(cur[2])}</div>
    </div>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [4, 'min_swish', 0.3],
  [52, 'min_swish', 0.35],
  [72, 'pop', 0.45],
  ...STEPS.map((st) => [st, 'min_whoosh', 0.35] as Cue),
  ...STEPS.slice(0, 10).map((st) => [st + 6, 'pop', 0.3] as Cue),
  [T.s1 + 80, 'click', 0.55],
  [T.s2 + 40, 'click', 0.55],
  [T.s3 + 26, 'click', 0.5],
  [T.s3 + 52, 'click', 0.5],
  [T.s3 + 132, 'min_tick', 0.4],
  [T.s4 + 30, 'pop', 0.35],
  [T.s4 + 54, 'pop', 0.35],
  ...new Array(14).fill(0).map((_, i) => [T.s5 + 20 + i * 8, 'min_tick', 0.15] as Cue),
  [T.s5 + 146, 'click', 0.55],
  ...[30, 50, 70, 90].map((d) => [T.s6 + d, 'tick', 0.3] as Cue),
  ...[40, 70, 100].map((d) => [T.s7 + d, 'tick', 0.3] as Cue),
  [T.s8 + 80, 'click', 0.55],
  [T.s8 + 104, 'pop', 0.35],
  [T.s9 + 28, 'click', 0.55],
  [T.s9 + 96, 'min_tick', 0.4],
  ...[0, 1, 2].map((i) => [T.s10 + 30 + i * 22, 'pop', 0.35] as Cue),
  [T.cta + 40, 'pop', 0.45],
  [T.logo, 'min_whoosh', 0.5],
  [T.logo + 8, 'min_chime', 0.55],
];

/** optional VO: one file per script line, placed at its script start (seconds) */
export type VoLine = [string, number];
export const ReelClaudeEdit: React.FC<{vo?: VoLine[]; musicVol?: number}> = ({vo = [], musicVol = 0.5}) => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['400 40px Poppins', '500 40px Poppins', '600 40px Poppins', '700 40px Poppins', '800 40px Poppins', '400 20px "JetBrains Mono"', '700 20px "JetBrains Mono"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  return (
    <AbsoluteFill style={{background: C.light}}>
      <Audio src={staticFile('music_subclair.mp3')} volume={(fr) => interpolate(fr, [0, 15, T.logo - 10, T.logo + 20, CE_TOTAL - 2], [0, musicVol, musicVol, musicVol * 0.6, 0], cl)} />
      {vo.map(([file, at], i) => (
        <Sequence key={`vo${i}`} from={s(at)} layout="none">
          <Audio src={staticFile(file)} />
        </Sequence>
      ))}
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Show from={0} to={T.s1 + 16}>
        <Hook />
      </Show>
      {CONTENT.map((fn, i) => (
        <Show key={i} from={STEPS[i]} to={STEPS[i + 1] + 16}>
          <Step i={i}>{fn}</Step>
        </Show>
      ))}
      <Show from={T.cta} to={T.logo + 8}>
        <Cta />
      </Show>
      <Show from={T.logo} to={CE_TOTAL}>
        <LogoEnd />
      </Show>
      <StepHeader />
      <Capsule />
    </AbsoluteFill>
  );
};
