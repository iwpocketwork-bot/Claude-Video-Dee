import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_dana.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr, money} from './kit';
import {Panel, Face, Pill} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const DANA_TOTAL = fr(D.duration) + 50;

const INK = '#0f2747';
const MINT = '#12b886';
const NAVY = '#2b4c7e';
const ORANGE = '#ff922b';
const RED = '#e63946';

const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 36}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#ffc83d" />
    <circle r={r * 0.72} fill="none" stroke="#e8a317" strokeWidth={5} />
    <text y={r * 0.3} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={r * 0.85} fill="#c98a0a">
      $
    </text>
  </g>
);

const Shield: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 -190 L170 -125 V20 Q170 150 0 215 Q-170 150 -170 20 V-125 Z" fill={MINT} stroke="#fff" strokeWidth={12} strokeLinejoin="round" />
    <path d="M0 -140 L120 -95 V15 Q120 105 0 155 Q-120 105 -120 15 V-95 Z" fill="rgba(255,255,255,.2)" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 2, 8);
  const s = useSpr(2, 11, 130);
  const x = k(f, 10, 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(380 900) scale(${s})`}>
          <Face r={110} mood="sad" blink={f % 90 > 84} />
          <rect x={-70} y={100} width={140} height={190} rx={40} fill={NAVY} />
        </g>
        <g transform={`translate(740 960) scale(${s})`}>
          <rect x={-120} y={-80} width={240} height={190} rx={22} fill="#8d6e63" />
          <rect x={-50} y={-110} width={100} height={40} rx={14} fill="none" stroke="#6d4c41" strokeWidth={14} />
          <rect x={-120} y={-10} width={240} height={14} fill="#6d4c41" />
          <g opacity={x}>
            <line x1={-150} y1={-120} x2={150} y2={140} stroke={RED} strokeWidth={22} strokeLinecap="round" />
            <line x1={150} y1={-120} x2={-150} y2={140} stroke={RED} strokeWidth={22} strokeLinecap="round" />
          </g>
        </g>
        {[0, 1, 2].map((i) => {
          const a = useSpr(P(1) + i * 4, 9, 200);
          return (
            <text key={i} x={300 + i * 200} y={700 - Math.sin(f / 6 + i) * 8} fontFamily={font} fontWeight={900} fontSize={120} fill={ORANGE} opacity={a} textAnchor="middle">
              ?
            </text>
          );
        })}
      </Panel>
    </svg>
  );
};

const SceneShield: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(3) + 6, 8);
  const s = useSpr(P(2), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sh" fill="#fff">
        <g transform={`translate(540 860) scale(${s})`}>
          <Shield />
          <Coin x={0} y={-10} r={70} />
        </g>
        <Pill x={540} y={1180} w={700} text="DANA KECEMASAN" fill={NAVY} size={48} s={k(f, P(2) + 8, P(2) + 20)} />
      </Panel>
    </svg>
  );
};

const SceneMonths: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(3) - 2, P(4) + 12, 8);
  const lbl = k(f, P(3) + 24, P(3) + 38);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="mo" fill="#fff">
        {Array.from({length: 6}).map((_, i) => {
          const s = k(f, P(3) + 4 + i * 6, P(3) + 18 + i * 6);
          const x = 120 + (i % 3) * 290;
          const y = 640 + Math.floor(i / 3) * 230;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={s}>
              <rect width={250} height={190} rx={32} fill={i < 3 ? MINT : '#9fe3cf'} />
              <rect width={250} height={52} rx={26} fill={i < 3 ? '#0c8f6a' : '#6cc9b0'} />
              <text x={125} y={142} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill="#fff">
                {i + 1}
              </text>
              <text x={125} y={38} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#fff" letterSpacing={3}>
                BULAN
              </text>
            </g>
          );
        })}
        <Pill x={540} y={1170} w={560} text="3 – 6 bulan" fill={ORANGE} size={52} s={lbl} />
      </Panel>
    </svg>
  );
};

const SceneExample: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(4), P(7), 8);
  const card = useSpr(P(5) - 6, 11, 150);
  const b3 = k(f, P(6), P(6) + 30);
  const b6 = k(f, P(6) + 20, P(6) + 54);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ex" fill="#fff">
        <g transform={`translate(540 640) scale(${card})`} opacity={card}>
          <rect x={-400} y={-80} width={800} height={160} rx={44} fill={NAVY} />
          <text x={-340} y={-8} fontFamily={font} fontWeight={800} fontSize={34} fill="#bcd0f0" letterSpacing={3}>
            BELANJA BULANAN
          </text>
          <text x={-340} y={50} fontFamily={font} fontWeight={900} fontSize={60} fill="#fff">
            {money(1500)}
          </text>
        </g>
        <g transform="translate(130 820)">
          <text y={40} fontFamily={font} fontWeight={900} fontSize={40} fill={INK} opacity={b3}>
            × 3 bulan
          </text>
          <rect x={0} y={64} width={780 * 0.5 * b3} height={90} rx={45} fill={MINT} />
          <text x={780 * 0.5 * b3 - 24} y={124} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={46} fill="#fff" opacity={b3 > 0.2 ? 1 : 0}>
            {money(4500 * b3)}
          </text>
        </g>
        <g transform="translate(130 1030)">
          <text y={40} fontFamily={font} fontWeight={900} fontSize={40} fill={INK} opacity={b6}>
            × 6 bulan
          </text>
          <rect x={0} y={64} width={780 * b6} height={90} rx={45} fill={ORANGE} />
          <text x={780 * b6 - 24} y={124} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={46} fill="#fff" opacity={b6 > 0.2 ? 1 : 0}>
            {money(9000 * b6)}
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneSmall: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(7) - 2, P(9), 8);
  const s = useSpr(P(7), 11, 150);
  const fill = k(f, P(7) + 6, P(8) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sm" fill="#fff">
        <g transform={`translate(540 950) scale(${s})`}>
          <clipPath id="jar">
            <rect x={-170} y={-220} width={340} height={440} rx={60} />
          </clipPath>
          <rect x={-170} y={-220} width={340} height={440} rx={60} fill="#e8f4ff" stroke={NAVY} strokeWidth={12} />
          <g clipPath="url(#jar)">
            <rect x={-170} y={220 - 440 * fill} width={340} height={440 * fill} fill="#ffe08a" />
            {Array.from({length: 8}).map((_, i) => (
              <Coin key={i} x={-110 + (i % 4) * 75} y={190 - Math.floor(i / 4) * 70} r={34} />
            ))}
          </g>
          <rect x={-190} y={-270} width={380} height={60} rx={26} fill={NAVY} />
        </g>
        {[0, 1, 2, 3].map((i) => {
          const t = ((f * 0.025 + i * 0.25) % 1);
          return <Coin key={i} x={540 + (i - 1.5) * 20} y={520 + t * 260} r={32} />;
        })}
        {[0, 1, 2].map((i) => (
          <Pill key={i} x={250 + i * 290} y={1230} w={230} text={['Jan', 'Feb', 'Mac'][i]} fill={i === 0 ? MINT : '#9fe3cf'} size={32} s={k(f, P(8) + i * 18, P(8) + 12 + i * 18)} />
        ))}
      </Panel>
    </svg>
  );
};

const SceneSeparate: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(9) - 2, P(11), 8);
  const a = useSpr(P(9), 11, 150);
  const b = useSpr(P(9) + 8, 11, 150);
  const lock = useSpr(P(10), 9, 190);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sp" fill="#fff">
        <g transform={`translate(310 860) scale(${a})`}>
          <rect x={-220} y={-170} width={440} height={340} rx={44} fill="#cbd5e1" />
          <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill={INK}>
            HARIAN
          </text>
          <text y={90} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={34} fill="#64748b">
            makan · bil
          </text>
        </g>
        <g transform={`translate(780 860) scale(${b})`}>
          <rect x={-220} y={-170} width={440} height={340} rx={44} fill={MINT} />
          <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill="#fff">
            KECEMASAN
          </text>
          <g transform={`translate(0 -90) scale(${lock})`}>
            <rect x={-34} y={-8} width={68} height={56} rx={12} fill="#fff" />
            <path d="M-20 -8 V-28 a20 20 0 0 1 40 0 V-8" stroke="#fff" strokeWidth={10} fill="none" />
            <circle cy={20} r={8} fill={MINT} />
          </g>
        </g>
        <path d="M530 1150 H550" stroke={INK} strokeWidth={0} />
        <text x={540} y={1160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={INK} opacity={lock}>
          Akaun berasingan
        </text>
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(11);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const um = useSpr(P(12), 10, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff">
        <g transform={`translate(330 900) scale(${s})`}>
          <rect x={-100} y={-90} width={200} height={230} rx={26} fill="#ffb4c1" />
          <path d="M-50 -90 V-130 a50 50 0 0 1 100 0 V-90" stroke="#ff7096" strokeWidth={16} fill="none" />
          <g opacity={k(f, a + 8, a + 20)}>
            <line x1={-150} y1={-160} x2={150} y2={170} stroke={RED} strokeWidth={22} strokeLinecap="round" />
            <line x1={150} y1={-160} x2={-150} y2={170} stroke={RED} strokeWidth={22} strokeLinecap="round" />
          </g>
        </g>
        <g transform={`translate(760 880) scale(${um})`}>
          <path d="M-200 -20 A200 200 0 0 1 200 -20 Z" fill={ORANGE} />
          <rect x={-8} y={-20} width={16} height={190} rx={8} fill={NAVY} />
          <path d="M0 170 q0 40 -40 40" stroke={NAVY} strokeWidth={16} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={-160 + i * 80} y1={-300 - ((f * 6 + i * 40) % 100)} x2={-170 + i * 80} y2={-270 - ((f * 6 + i * 40) % 100)} stroke="#6cb2ff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          ))}
        </g>
      </Panel>
    </svg>
  );
};

export const DanaVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e8f4ff 0%,#f4f1ff 55%,#fff1e0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 241) % 1000) - 40, top: 420 + ((i * 313) % 1000) + Math.sin(f / 30 + i) * 14, width: 90 + (i % 3) * 40, height: 90 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.45)'}} />
      ))}
      <Audio src={staticFile('vo/info_dana.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(1), 'impact', 0.25], [P(2), 'ding', 0.3], [P(3), 'pop'], [P(5), 'swipe', 0.3], [P(6), 'ding', 0.3], [P(7), 'pop'], [P(8), 'tick'], [P(9), 'swipe', 0.3], [P(10), 'click'], [P(11), 'whoosh'], [P(12), 'ding', 0.3]]} />
      <Tag label="DUIT & KEWANGAN" color={MINT} />
      <Title
        ink={INK}
        items={[
          {text: 'Hilang kerja, duit mana?', a: 0, b: P(2), size: 70},
          {text: 'Dana kecemasan', a: P(2), b: P(3), size: 84, color: MINT},
          {text: 'Simpan 3 – 6 bulan', a: P(3), b: P(4) + 10, size: 78, color: NAVY},
          {text: 'Contoh: belanja RM 1,500', a: P(4), b: P(7), size: 64, color: NAVY},
          {text: 'Mula dengan kecil', a: P(7), b: P(9), size: 80, color: ORANGE},
          {text: 'Letak akaun berasingan', a: P(9), b: P(11), size: 68, color: MINT},
          {text: 'Untuk hari tak dijangka', a: P(11), b: DANA_TOTAL + 5, size: 70, color: NAVY},
        ]}
      />
      <SceneHook f={f} />
      <SceneShield f={f} />
      <SceneMonths f={f} />
      <SceneExample f={f} />
      <SceneSmall f={f} />
      <SceneSeparate f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={MINT} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
