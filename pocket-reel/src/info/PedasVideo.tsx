import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_pedas.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const PEDAS_TOTAL = fr(D.duration) + 50;

const INK = '#4a1414';
const RED = '#e63946';
const ORANGE = '#ff8a00';
const GREEN = '#3fa34d';
const BLUE = '#3a9bf0';

const Chili: React.FC = () => (
  <g>
    <path d="M-130 -60 C-40 -110 90 -60 150 60 C175 110 150 150 120 140 C60 120 20 40 -30 10 C-80 -10 -130 -20 -130 -60Z" fill="#e63946" />
    <path d="M-100 -60 C-40 -90 40 -70 90 -20" stroke="rgba(255,255,255,.45)" strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M-130 -60 C-150 -110 -110 -140 -70 -120 C-90 -100 -100 -80 -130 -60Z" fill="#2f9e44" />
    <rect x={-152} y={-150} width={22} height={50} rx={10} fill="#2f9e44" transform="rotate(-20 -140 -125)" />
  </g>
);

const Flame: React.FC<{f: number; x: number; y: number; s?: number; i?: number}> = ({f, x, y, s = 1, i = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(f / 4 + i) * 0.1)})`}>
    <path d="M0 -70 C30 -30 50 -10 50 20 C50 50 28 70 0 70 C-28 70 -50 50 -50 20 C-50 -4 -30 -20 -20 -40 C-10 -20 0 -40 0 -70Z" fill="#ff7b00" />
    <path d="M0 -20 C16 4 26 14 26 34 C26 50 14 60 0 60 C-14 60 -26 50 -26 34 C-26 14 -10 0 0 -20Z" fill="#ffd43b" />
  </g>
);

const Molecule: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = RED}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" />
    <line x1={26} y1={-15} x2={60} y2={-34} stroke={c} strokeWidth={8} strokeLinecap="round" />
    <circle cx={64} cy={-36} r={9} fill={c} />
  </g>
);

const Thermo: React.FC<{lvl: number}> = ({lvl}) => (
  <g>
    <rect x={-26} y={-190} width={52} height={330} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
    <circle cy={160} r={56} fill="#fff" stroke={INK} strokeWidth={8} />
    <circle cy={160} r={40} fill={lvl > 0.5 ? RED : BLUE} />
    <rect x={-12} y={140 - 300 * lvl} width={24} height={20 + 300 * lvl} rx={10} fill={lvl > 0.5 ? RED : BLUE} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 900) scale(${s * 1.7})`}>
          <Face r={110} mood="hot" />
          {[-60, 0, 60].map((x, i) => (
            <Flame key={i} f={f} x={x} y={150 + (i % 2) * 10} s={0.5} i={i} />
          ))}
        </g>
        <g transform={`translate(840 640) rotate(${Math.sin(f / 7) * 8}) scale(0.9)`}>
          <Chili />
        </g>
      </Panel>
    </svg>
  );
};

const ScenePain: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(1) - 2, P(3), 8);
  const names = ['Manis', 'Masin', 'Masam', 'Pahit'];
  const colors = ['#ff8fab', '#74c0fc', '#ffd43b', '#a9e34b'];
  const pedas = useSpr(P(1) + 24, 9, 160);
  const cross = k(f, P(2) - 8, P(2) + 4);
  const sakit = useSpr(P(2), 9, 170);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="pn" fill="#fff">
        {names.map((n, i) => {
          const s = k(f, P(1) + 4 + i * 5, P(1) + 16 + i * 5);
          return <Pill key={n} x={300 + (i % 2) * 480} y={640 + Math.floor(i / 2) * 150} w={380} text={n} fill={colors[i]} color={INK} size={46} s={s} />;
        })}
        <g transform={`translate(0 0)`}>
          <Pill x={540} y={1000} w={420} text="Pedas" fill={RED} size={52} s={pedas} />
          <g opacity={cross}>
            <line x1={330} y1={930} x2={750} y2={1070} stroke={INK} strokeWidth={22} strokeLinecap="round" />
          </g>
        </g>
        <g transform={`translate(540 1150) scale(${sakit})`} opacity={sakit}>
          <rect x={-300} y={-60} width={600} height={120} rx={60} fill={ORANGE} />
          <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill="#fff">
            SAKIT!
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneCapsaicin: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(3) - 2, P(4) + 4, 8);
  const s = useSpr(P(3), 10, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="cp" fill="#fff">
        <g transform={`translate(540 860) scale(${s * 1.8}) rotate(${Math.sin(f / 12) * 4})`}>
          <Chili />
        </g>
        {[[250, 620], [830, 640], [250, 1100], [840, 1080], [540, 540]].map(([x, y], i) => (
          <Molecule key={i} x={x} y={y + Math.sin(f / 10 + i) * 10} s={k(f, P(3) + 8 + i * 4, P(3) + 22 + i * 4)} />
        ))}
        <Pill x={540} y={1200} w={470} text="Kapsaisin" fill={RED} size={54} s={k(f, P(3) + 6, P(3) + 20)} />
      </Panel>
    </svg>
  );
};

const SceneBrain: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(4) - 2, P(6), 8);
  const s = useSpr(P(4), 10, 150);
  const lvl = k(f, P(5), P(5) + 40);
  const sig = (f * 0.03) % 1;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="br" fill="#fff">
        {/* tongue */}
        <g transform="translate(250 1080)">
          <path d="M-120 -40 Q0 -90 120 -40 Q130 90 0 130 Q-130 90 -120 -40Z" fill="#ff8fab" />
          <line x1={0} y1={-50} x2={0} y2={80} stroke="#e75480" strokeWidth={8} strokeLinecap="round" />
        </g>
        {/* brain */}
        <g transform={`translate(780 760) scale(${s})`}>
          <path d="M-150 30 C-210 -30 -190 -130 -110 -146 C-86 -196 14 -204 46 -156 C118 -178 198 -126 174 -54 C220 -16 198 70 134 78 C118 134 30 150 0 108 C-48 150 -134 126 -150 30Z" fill="#ff8fab" />
          <path d="M-70 -90 Q-30 -60 -60 -14 M20 -130 Q50 -80 10 -40 M90 -80 Q112 -30 72 6" stroke="#e75480" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {/* signal path */}
        <path d="M300 1040 Q500 900 700 820" stroke={ORANGE} strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" fill="none" />
        {[0, 1, 2].map((i) => {
          const t = (sig + i * 0.33) % 1;
          const x = 300 + t * 400;
          const y = 1040 - t * 220 - Math.sin(t * Math.PI) * 60;
          return <circle key={i} cx={x} cy={y} r={14} fill={ORANGE} />;
        })}
        <g transform="translate(780 1010)" opacity={k(f, P(4) + 10, P(4) + 22)}>
          <rect x={-170} y={-50} width={340} height={100} rx={50} fill={RED} />
          <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill="#fff">
            PANAS!
          </text>
        </g>
        <g transform="translate(250 790)" opacity={k(f, P(5), P(5) + 10)}>
          <Thermo lvl={lvl} />
        </g>
      </Panel>
    </svg>
  );
};

const SceneSweat: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 2, P(7), 8);
  const s = useSpr(P(6), 10, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sw" fill="#fff">
        <g transform={`translate(540 880) scale(${s * 1.7})`}>
          <Face r={110} mood="hot" />
          {[-1, 1].map((d) =>
            [0, 1].map((i) => {
              const t = ((f * 0.03 + i * 0.5 + (d > 0 ? 0.2 : 0)) % 1);
              return <path key={`${d}-${i}`} d="M0 -14 C8 -2 12 4 12 10 C12 18 6 22 0 22 C-6 22 -12 18 -12 10 C-12 4 -8 -2 0 -14Z" transform={`translate(${d * 56} ${-14 + t * 120})`} fill={BLUE} opacity={1 - t} />;
            }),
          )}
          {[-1, 1].map((d) => (
            <path key={`s${d}`} d="M0 -14 C8 -2 12 4 12 10 C12 18 6 22 0 22 C-6 22 -12 18 -12 10 C-12 4 -8 -2 0 -14Z" transform={`translate(${d * 96} ${-100 + ((f * 2) % 50)})`} fill="#a5d8ff" opacity={0.9} />
          ))}
        </g>
      </Panel>
    </svg>
  );
};

const Glass: React.FC<{c: string; fill: number; label: string}> = ({c, fill, label}) => (
  <g>
    <clipPath id={`g-${label}`}>
      <path d="M-100 -150 H100 L78 150 Q76 172 54 172 H-54 Q-76 172 -78 150Z" />
    </clipPath>
    <g clipPath={`url(#g-${label})`}>
      <rect x={-110} y={172 - 322 * fill} width={220} height={330} fill={c} />
    </g>
    <path d="M-100 -150 H100 L78 150 Q76 172 54 172 H-54 Q-76 172 -78 150Z" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  </g>
);

const SceneMilk: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(7) - 2, P(10), 8);
  const a = useSpr(P(7), 10, 150);
  const milk = useSpr(P(8), 9, 160);
  const water = useSpr(P(9), 9, 160);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ml" fill="#fff">
        <g transform={`translate(300 900) scale(${a})`}>
          <Glass c="#8ecbff" fill={0.8} label="w" />
        </g>
        <g transform={`translate(780 900) scale(${a})`}>
          <Glass c="#fffaf0" fill={0.8} label="m" />
        </g>
        <Pill x={300} y={1180} w={260} text="Air" fill={BLUE} size={44} s={a} />
        <Pill x={780} y={1180} w={260} text="Susu" fill="#adb5bd" size={44} s={a} />
        <g transform={`translate(780 640) scale(${milk})`} opacity={milk}>
          <circle r={64} fill={GREEN} />
          <path d="M-26 4 L-8 24 L28 -18" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform={`translate(300 640) scale(${water})`} opacity={water}>
          <circle r={64} fill={RED} />
          <path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        </g>
      </Panel>
    </svg>
  );
};

const SceneRelief: React.FC<{f: number}> = ({f}) => {
  const a = P(10);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const cap = k(f, a + 6, a + 50);
  const lvl = 1 - k(f, P(11), P(11) + 40) * 0.85;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rl" fill="#fff">
        <g transform={`translate(400 900) scale(${s * 1.2})`}>
          <Glass c="#fffaf0" fill={0.85} label="m2" />
          {[0, 1, 2, 3].map((i) => {
            const t = Math.min(1, Math.max(0, cap * 1.5 - i * 0.18));
            const sx = 380 - i * 40;
            const sy = -120 + i * 60;
            return t > 0 ? <Molecule key={i} x={sx + (-20 - sx) * t} y={sy + (10 + i * 20 - sy) * t} s={0.7} c={RED} /> : null;
          })}
        </g>
        <g transform="translate(830 800)">
          <Thermo lvl={lvl} />
        </g>
        <g transform={`translate(830 1120)`} opacity={k(f, P(11) + 20, P(11) + 36)}>
          <Pill x={0} y={20} w={260} text="Reda!" fill={GREEN} size={46} />
        </g>
        <Sparkle x={200} y={620} s={0.8 + Math.sin(f / 6) * 0.2} color={BLUE} />
      </Panel>
    </svg>
  );
};

export const PedasVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff0e6 0%,#ffe0cf 55%,#ffd0b5 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 241) % 1000) - 40, top: 420 + ((i * 313) % 1000) + Math.sin(f / 30 + i) * 14, width: 90 + (i % 3) * 40, height: 90 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.35)'}} />
      ))}
      <Audio src={staticFile('vo/info_pedas.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(1), 'swipe', 0.3], [P(2), 'impact', 0.3], [P(3), 'pop'], [P(4), 'whoosh'], [P(5), 'shimmer', 0.25], [P(6), 'bloop', 0.3], [P(7), 'whoosh'], [P(8), 'ding', 0.3], [P(9), 'impact', 0.25], [P(10), 'pop'], [P(11), 'ding', 0.3]]} />
      <Tag label="TAHUKAH KAU?" color={RED} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa cili pedas?', a: 0, b: P(1), size: 84, color: RED},
          {text: 'Pedas bukan rasa!', a: P(1), b: P(3), size: 80, color: ORANGE},
          {text: 'Kapsaisin dalam cili', a: P(3), b: P(4), size: 70, color: RED},
          {text: 'Otak kena tipu', a: P(4), b: P(6), size: 84, color: ORANGE},
          {text: 'Berpeluh & mata berair', a: P(6), b: P(7), size: 70, color: BLUE},
          {text: 'Susu, bukan air', a: P(7), b: P(10), size: 84, color: GREEN},
          {text: 'Pedas cepat reda', a: P(10), b: PEDAS_TOTAL + 5, size: 82, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <ScenePain f={f} />
      <SceneCapsaicin f={f} />
      <SceneBrain f={f} />
      <SceneSweat f={f} />
      <SceneMilk f={f} />
      <SceneRelief f={f} />
      <Caption phrases={D.phrases} accent={RED} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
