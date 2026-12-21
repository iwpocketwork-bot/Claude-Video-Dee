import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_sampah.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const SAMPAH_TOTAL = fr(D.duration) + 50;

const INK = '#17402b';
const GREEN = '#2f9e5b';
const ORANGE = '#f08c00';
const RED = '#e03131';
const BLUE = '#2f8ae0';

const Apple: React.FC = () => (
  <g>
    <path d="M-40 -30 Q-60 20 -30 60 Q0 80 30 60 Q60 20 40 -30 Q0 -10 -40 -30Z" fill="#ff6b6b" />
    <path d="M-26 -22 Q0 -4 26 -22 L18 10 Q0 24 -18 10Z" fill="#ffe3b3" />
    <path d="M-34 -22 Q0 -40 34 -22" fill="none" stroke="#e03131" strokeWidth={0} />
    <rect x={-4} y={-58} width={8} height={30} rx={4} fill="#6d4c41" />
    <ellipse cx={20} cy={-52} rx={20} ry={10} fill="#51cf66" transform="rotate(-20 20 -52)" />
  </g>
);

const Paper: React.FC = () => (
  <g>
    <path d="M-44 -60 H20 L48 -32 V60 H-44Z" fill="#fff" stroke="#adb5bd" strokeWidth={6} strokeLinejoin="round" />
    <path d="M20 -60 V-32 H48" fill="#e9ecef" stroke="#adb5bd" strokeWidth={6} strokeLinejoin="round" />
    {[-14, 8, 30].map((y) => (
      <line key={y} x1={-26} y1={y} x2={30} y2={y} stroke="#adb5bd" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

const Bottle: React.FC<{c?: string}> = ({c = '#74c0fc'}) => (
  <g>
    <rect x={-14} y={-76} width={28} height={22} rx={6} fill="#ff922b" />
    <path d="M-14 -54 H14 L14 -40 Q44 -22 44 10 V58 Q44 74 28 74 H-28 Q-44 74 -44 58 V10 Q-44 -22 -14 -40Z" fill={c} opacity={0.9} />
    <rect x={-44} y={4} width={88} height={34} fill="rgba(255,255,255,.55)" />
    <path d="M-28 -10 Q-34 20 -28 54" stroke="rgba(255,255,255,.7)" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

const Tote: React.FC = () => (
  <g>
    <path d="M-40 -30 Q-40 -90 0 -90 Q40 -90 40 -30" fill="none" stroke="#a47148" strokeWidth={12} />
    <rect x={-70} y={-34} width={140} height={120} rx={18} fill="#e8c999" />
    <path d="M0 40 C-20 10 10 -2 0 -10 C14 0 26 24 0 40Z" fill={GREEN} transform="translate(0 4) scale(1.2)" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(1), 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 960) scale(${s * 1.5})`}>
          <path d="M-100 -60 H100 L84 160 Q82 176 66 176 H-66 Q-82 176 -84 160Z" fill="#74b816" />
          <rect x={-116} y={-90} width={232} height={36} rx={16} fill="#5c940d" />
          <rect x={-24} y={-118} width={48} height={32} rx={12} fill="#5c940d" />
          {[-40, 0, 40].map((x) => (
            <line key={x} x1={x} y1={-30} x2={x * 0.85} y2={130} stroke="#a9e34b" strokeWidth={10} strokeLinecap="round" />
          ))}
          {/* recycle arrows */}
          <g transform="translate(0 50) scale(0.6)" opacity={0.9}>
            <path d="M-40 20 L0 -40 L40 20" fill="none" stroke="#fff" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </g>
        <g transform={`translate(760 640) scale(${q})`} opacity={q}>
          <circle r={80} fill={ORANGE} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill="#fff">
            ?
          </text>
        </g>
        <g transform="translate(300 700)" opacity={k(f, P(1), P(1) + 10)}>
          <g transform={`rotate(${Math.sin(f / 8) * 10})`}>
            <rect x={-40} y={-60} width={80} height={120} rx={14} fill="#fff" stroke={INK} strokeWidth={8} />
            <path d="M-30 -50 H30 L0 0 L30 50 H-30 L0 0Z" fill="#f4d58d" />
          </g>
        </g>
      </Panel>
    </svg>
  );
};

const SceneChart: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(6), 8);
  const rows = [
    {y: 640, t: P(2), icon: <Apple />, w: 190, c: GREEN, label: 'Beberapa minggu'},
    {y: 880, t: P(3), icon: <Paper />, w: 400, c: ORANGE, label: 'Beberapa bulan'},
    {y: 1120, t: P(5) - 20, icon: <Bottle />, w: 640, c: RED, label: 'Ratusan tahun'},
  ];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ch" fill="#fff">
        {rows.map((r, i) => {
          const a = k(f, r.t, r.t + 10);
          const w = r.w * k(f, r.t + 4, r.t + (i === 2 ? 50 : 26));
          return (
            <g key={i} opacity={a} transform={`translate(0 ${(1 - a) * 30})`}>
              <circle cx={170} cy={r.y} r={74} fill="#f1f3f5" />
              <g transform={`translate(170 ${r.y})`}>{r.icon}</g>
              <rect x={270} y={r.y - 44} width={w + 4} height={88} rx={44} fill={r.c} />
              {i === 2 && w > 600 && (
                <g transform={`translate(${270 + w - 40} ${r.y})`}>
                  <path d="M-12 -52 L12 -20 L-12 20 L12 52" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
              <text x={270} y={r.y + 82} fontFamily={font} fontWeight={900} fontSize={40} fill={r.c} opacity={w > r.w * 0.8 ? 1 : 0}>
                {r.label}
              </text>
            </g>
          );
        })}
      </Panel>
    </svg>
  );
};

const SceneReduce: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 2, P(7), 8);
  const s = useSpr(P(6), 10, 150);
  const x = k(f, P(6) + 10, P(6) + 22);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rd" fill="#fff">
        <g transform={`translate(540 880) scale(${s * 2.6})`}>
          <Bottle />
        </g>
        <g opacity={x}>
          <line x1={300} y1={600} x2={780} y2={1160} stroke={RED} strokeWidth={34} strokeLinecap="round" />
          <line x1={780} y1={600} x2={300} y2={1160} stroke={RED} strokeWidth={34} strokeLinecap="round" />
        </g>
      </Panel>
    </svg>
  );
};

const SceneBring: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(7) - 2, P(9), 8);
  const a = useSpr(P(7), 10, 150);
  const b = useSpr(P(8), 10, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="br" fill="#fff">
        <g transform={`translate(320 880) scale(${a * 2.6})`}>
          <Tote />
        </g>
        <g transform={`translate(780 880) scale(${b * 2.6})`}>
          <Bottle c="#63e6be" />
          <rect x={-14} y={-76} width={28} height={22} rx={6} fill={GREEN} />
        </g>
        {[a, b].map((v, i) => (
          <g key={i} transform={`translate(${i ? 780 : 320} 1180) scale(${v})`} opacity={v}>
            <circle r={44} fill={GREEN} />
            <path d="M-18 2 L-4 16 L20 -12" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </Panel>
    </svg>
  );
};

const SceneEarth: React.FC<{f: number}> = ({f}) => {
  const a = P(9);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const ripple = (f - P(10)) * 0.02;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ea" fill="#e7f5ff">
        <g transform={`translate(540 880) scale(${s})`}>
          {f >= P(10) &&
            [0, 1, 2].map((i) => {
              const t = (ripple + i * 0.33) % 1;
              return <circle key={i} r={210 + t * 220} fill="none" stroke={GREEN} strokeWidth={10} opacity={1 - t} />;
            })}
          <circle r={210} fill={BLUE} />
          <path d="M-120 -80 Q-70 -170 -10 -120 Q40 -80 0 -30 Q-60 10 -110 30 Q-170 10 -120 -80Z" fill="#69db7c" />
          <path d="M60 20 Q130 -20 160 50 Q165 120 100 140 Q50 110 60 20Z" fill="#69db7c" />
          <g transform="translate(0 -4) scale(0.8)">
            <path d="M0 80 C-120 0 -130 -90 -60 -100 C-20 -105 0 -80 0 -60 C0 -80 20 -105 60 -100 C130 -90 120 0 0 80Z" fill="#ff6b8b" />
          </g>
        </g>
        <Sparkle x={220} y={620} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
        <Sparkle x={860} y={1150} s={0.9 + Math.cos(f / 6) * 0.2} color={GREEN} />
      </Panel>
    </svg>
  );
};

export const SampahVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e9f7ec 0%,#f6f8e4 55%,#fff1c9 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.4)'}} />
      ))}
      <Audio src={staticFile('vo/info_sampah.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'pop'], [P(3), 'pop'], [P(4), 'impact', 0.25], [P(5), 'swipe', 0.3], [P(6), 'whoosh'], [P(7), 'pop'], [P(8), 'pop'], [P(9), 'ding', 0.3], [P(10), 'shimmer', 0.25]]} />
      <Tag label="TAHUKAH KAU?" color={GREEN} />
      <Title
        ink={INK}
        items={[
          {text: 'Sampah reput berapa lama?', a: 0, b: P(2), size: 64},
          {text: 'Masa untuk reput', a: P(2), b: P(6), size: 82, color: ORANGE},
          {text: 'Kurangkan plastik', a: P(6), b: P(7), size: 82, color: RED},
          {text: 'Bawa beg & botol sendiri', a: P(7), b: P(9), size: 66, color: GREEN},
          {text: 'Kecil, tapi besar kesannya', a: P(9), b: SAMPAH_TOTAL + 5, size: 66, color: BLUE},
        ]}
      />
      <SceneHook f={f} />
      <SceneChart f={f} />
      <SceneReduce f={f} />
      <SceneBring f={f} />
      <SceneEarth f={f} />
      <Caption phrases={D.phrases} accent={GREEN} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
