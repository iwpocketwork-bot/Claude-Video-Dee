import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_langit.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const LANGIT_TOTAL = fr(D.duration) + 50;

const INK = '#10305a';
const BLUE = '#2f7df0';
const ORANGE = '#ff8a3d';
const RAINBOW = ['#ff4d6d', '#ff9f1c', '#ffd23f', '#52d681', '#3a86ff', '#8e5bd9'];

const Sun: React.FC<{f: number; r?: number; color?: string}> = ({f, r = 70, color = '#ffc233'}) => (
  <g>
    <circle r={r * 1.7 + Math.sin(f / 8) * 5} fill="rgba(255,194,51,.25)" />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-5} y={-r * 1.55} width={10} height={r * 0.45} rx={5} fill={color} transform={`rotate(${i * 30 + f * 1.2})`} />
    ))}
    <circle r={r} fill={color} />
  </g>
);

const Cloud: React.FC<{s?: number; fill?: string}> = ({s = 1, fill = '#fff'}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={20} rx={150} ry={46} fill={fill} />
    <circle cx={-60} cy={-6} r={56} fill={fill} />
    <circle cx={18} cy={-34} r={74} fill={fill} />
    <circle cx={88} cy={0} r={50} fill={fill} />
  </g>
);

// 1) hook
const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 4, 8);
  const s = useSpr(2, 12, 120);
  const q = useSpr(P(1), 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 880) scale(${s})`}>
        <clipPath id="hk">
          <rect x={-420} y={-380} width={840} height={760} rx={70} />
        </clipPath>
        <g clipPath="url(#hk)">
          <rect x={-420} y={-380} width={840} height={760} fill="#4aa3ff" />
          <rect x={-420} y={-380} width={840} height={400} fill="#2f7df0" opacity={0.5} />
          <g transform="translate(-250 -230)">
            <Sun f={f} r={60} />
          </g>
          <g transform={`translate(${120 + Math.sin(f / 40) * 20} -120)`}>
            <Cloud s={1.1} />
          </g>
          <g transform={`translate(${-180 - Math.sin(f / 50) * 20} 70)`}>
            <Cloud s={0.8} />
          </g>
          <path d="M-420 380 Q-200 190 0 280 T420 250 V380 Z" fill="#6ccf7a" />
        </g>
        <g transform={`translate(260 -150) scale(${q})`} opacity={q}>
          <circle r={90} fill="#fff" />
          <text y={48} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={140} fill={BLUE}>
            ?
          </text>
        </g>
      </g>
    </svg>
  );
};

// 2) prism
const ScenePrism: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) + 2, P(4), 8);
  const beam = k(f, P(2) + 4, P(2) + 22);
  const fan = k(f, P(3), P(3) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <rect x={60} y={560} width={960} height={620} rx={60} fill="#10305a" />
      <g transform="translate(0 870)">
        <g transform="translate(150 0)">
          <Sun f={f} r={46} />
        </g>
        <path d="M230 0 H470" stroke="#fff" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - beam} opacity={0.95} />
        <polygon points="470,-130 470,130 640,0" fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={6} strokeLinejoin="round" opacity={beam} transform="translate(-40 0) scale(1 1)" />
        {RAINBOW.map((c, i) => {
          const y = (i - 2.5) * 52 * fan;
          return <path key={i} d={`M580 0 L${930} ${y}`} stroke={c} strokeWidth={22} strokeLinecap="round" opacity={fan} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - fan} />;
        })}
      </g>
      <text x={540} y={1060} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={0} fill="#fff" />
    </svg>
  );
};

// 3) atmosphere scattering
const SceneAtmos: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(4) - 2, P(6) + 6, 8);
  const enter = k(f, P(4), P(4) + 18);
  const scat = k(f, P(5) - 4, P(5) + 20);
  const molecules = [
    [330, 760], [520, 840], [700, 780], [420, 960], [640, 1000], [800, 900], [260, 920], [880, 1040],
  ];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <clipPath id="at">
        <rect x={60} y={470} width={960} height={800} rx={60} />
      </clipPath>
      <g clipPath="url(#at)">
        <rect x={60} y={470} width={960} height={800} fill="#0b1a3a" />
        <rect x={60} y={700} width={960} height={570} fill="#2f6fd0" opacity={0.55} />
        <path d="M60 1190 Q540 1110 1020 1190 V1270 H60 Z" fill="#6ccf7a" />
        {Array.from({length: 14}).map((_, i) => (
          <circle key={i} cx={(i * 211) % 960 + 80} cy={500 + ((i * 97) % 180)} r={3 + (i % 3)} fill="#fff" opacity={0.7} />
        ))}
        <g transform="translate(150 560)">
          <Sun f={f} r={42} />
        </g>
        <path d="M200 600 L520 840" stroke="#fff" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - enter} />
        {molecules.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={14} fill="#cfe2ff" opacity={enter} />
        ))}
        {/* blue scatters in all directions */}
        {molecules.map(([x, y], i) =>
          Array.from({length: 4}).map((_, j) => {
            const a = ((i * 53 + j * 90 + 20) * Math.PI) / 180;
            const len = 90 * scat;
            return <line key={`${i}-${j}`} x1={x} y1={y} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke="#4aa3ff" strokeWidth={9} strokeLinecap="round" opacity={scat * (0.6 + 0.4 * Math.sin(f / 5 + i))} />;
          }),
        )}
        <path d="M520 840 L780 1160" stroke="#ffb3b3" strokeWidth={10} strokeLinecap="round" strokeDasharray="14 14" opacity={scat * 0.8} />
      </g>
      <g transform={`translate(540 1330)`} opacity={k(f, P(5), P(5) + 12)}>
        <rect x={-330} y={-50} width={660} height={100} rx={50} fill="#fff" />
        <circle cx={-260} cy={0} r={22} fill="#4aa3ff" />
        <text x={-215} y={16} fontFamily={font} fontWeight={900} fontSize={44} fill={INK}>
          Biru terpantul banyak
        </text>
      </g>
    </svg>
  );
};

// 4) waves
const SceneWaves: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 2, P(8) + 6, 8);
  const blue = k(f, P(6), P(6) + 14);
  const red = k(f, P(6) + 8, P(6) + 22);
  const spread = k(f, P(7), P(7) + 24);
  const wave = (amp: number, per: number, ph: number) => {
    let d = '';
    for (let x = 0; x <= 760; x += 6) d += `${x === 0 ? 'M' : 'L'}${x} ${Math.sin((x + ph) / per) * amp}`;
    return d;
  };
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform="translate(160 640)" opacity={blue}>
        <path d={wave(46, 16, -f * 6)} stroke="#2f7df0" strokeWidth={14} fill="none" strokeLinecap="round" />
        <text x={380} y={110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#2f7df0">
          Biru: gelombang pendek
        </text>
      </g>
      <g transform="translate(160 920)" opacity={red}>
        <path d={wave(46, 48, -f * 6)} stroke="#ff4d4d" strokeWidth={14} fill="none" strokeLinecap="round" />
        <text x={380} y={110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#ff4d4d">
          Merah: gelombang panjang
        </text>
      </g>
      {/* scatter sparkles */}
      {Array.from({length: 18}).map((_, i) => {
        const x = 120 + ((i * 173) % 840);
        const y = 1130 + ((i * 59) % 150);
        return <circle key={i} cx={x} cy={y} r={9 + (i % 3) * 3} fill="#4aa3ff" opacity={spread * (0.5 + 0.5 * Math.sin(f / 6 + i))} />;
      })}
      <text x={540} y={1110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={INK} opacity={spread}>
        Biru berselerak ke seluruh langit
      </text>
    </svg>
  );
};

// 5) blue sky result
const SceneResult: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = vis(f, a - 2, P(9) + 4, 8);
  const s = useSpr(a, 11, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 880) scale(${s})`}>
        <clipPath id="rs">
          <rect x={-420} y={-380} width={840} height={760} rx={70} />
        </clipPath>
        <g clipPath="url(#rs)">
          <rect x={-420} y={-380} width={840} height={760} fill="#3d95ff" />
          <g transform="translate(250 -240)">
            <Sun f={f} r={54} />
          </g>
          <g transform={`translate(${-120 + Math.sin(f / 40) * 20} -40)`}>
            <Cloud s={1.2} />
          </g>
          <path d="M-420 380 Q-200 190 0 280 T420 250 V380 Z" fill="#6ccf7a" />
        </g>
        <g transform="translate(0 -420)">
          <circle r={70} fill="#52d681" />
          <path d="M-30 2 L-8 26 L34 -22" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

// 6) sunset
const SceneSunset: React.FC<{f: number}> = ({f}) => {
  const a = P(9);
  const o = vis(f, a - 2, P(13) + 4, 10);
  const slide = k(f, a, a + 30);
  const arrow = k(f, P(10), P(10) + 24);
  const fade = k(f, P(11), P(11) + 20);
  const warm = k(f, P(12), P(12) + 20);
  const sunY = 300 - slide * 0 + slide * 200;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={warm > 0.5 ? '#6b4aa8' : '#3d95ff'} />
          <stop offset="0.55" stopColor={warm > 0.3 ? '#ff7a59' : '#7cc0ff'} />
          <stop offset="1" stopColor={warm > 0.3 ? '#ffb347' : '#cfe8ff'} />
        </linearGradient>
        <clipPath id="ss">
          <rect x={60} y={470} width={960} height={860} rx={60} />
        </clipPath>
      </defs>
      <g clipPath="url(#ss)">
        <rect x={60} y={470} width={960} height={860} fill="url(#sg)" />
        <g transform={`translate(780 ${600 + slide * 300})`}>
          <circle r={110} fill={warm > 0.3 ? '#ff5e3a' : '#ffc233'} />
        </g>
        {Array.from({length: 14}).map((_, i) => (
          <circle key={i} cx={100 + ((i * 163) % 860)} cy={520 + ((i * 71) % 420)} r={9} fill="#6fb6ff" opacity={(1 - fade) * 0.9} />
        ))}
        <path d="M60 1240 Q300 1160 540 1230 T1020 1210 V1330 H60 Z" fill="#2a2a4a" />
        {/* long path arrow */}
        <path d="M770 920 L170 1120" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeDasharray="30 22" pathLength={1} opacity={arrow} />
        <polygon points="150,1126 200,1086 210,1146" fill="#fff" opacity={arrow} />
      </g>
      <g transform="translate(390 560)" opacity={arrow}>
        <rect x={-290} y={-44} width={580} height={88} rx={44} fill="#fff" />
        <text y={15} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={INK}>
          {warm > 0.5 ? 'Tinggal oren & merah' : 'Jarak lebih jauh'}
        </text>
      </g>
    </svg>
  );
};

// 7) end
const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(13);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 860) scale(${s})`}>
        <clipPath id="en">
          <rect x={-420} y={-380} width={840} height={760} rx={70} />
        </clipPath>
        <g clipPath="url(#en)">
          <rect x={-420} y={-380} width={840} height={760} fill="#6b4aa8" />
          <rect x={-420} y={-60} width={840} height={440} fill="#ff7a59" opacity={0.9} />
          <rect x={-420} y={120} width={840} height={260} fill="#ffb347" opacity={0.9} />
          {Array.from({length: 18}).map((_, i) => (
            <circle key={i} cx={-380 + ((i * 97) % 760)} cy={-340 + ((i * 53) % 230)} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />
          ))}
          <circle cx={0} cy={110} r={120} fill="#ff5e3a" />
          <path d="M-420 380 Q-200 220 0 290 T420 260 V380 Z" fill="#2a2a4a" />
        </g>
        {[-1, 1].map((d) => (
          <path key={d} transform={`translate(${d * 330} -300) scale(${0.8 + 0.2 * Math.sin(f / 6)})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill="#fff" />
        ))}
      </g>
    </svg>
  );
};

export const LangitVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#cfe6ff 0%,#eaf4ff 55%,#fff1df 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.4)'}} />
      ))}
      <Audio src={staticFile('vo/info_langit.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[P(0), 'pop'], [P(1), 'pop'], [P(2), 'whoosh'], [P(3), 'shimmer', 0.25], [P(4), 'whoosh'], [P(5), 'pop'], [P(6), 'swipe', 0.3], [P(7), 'shimmer', 0.25], [P(8), 'ding', 0.3], [P(9), 'whoosh'], [P(10), 'swipe', 0.3], [P(12), 'pop'], [P(13), 'ding', 0.3]]} />
      <Tag label="SAINS RINGKAS" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa langit biru?', a: 0, b: P(2), size: 84},
          {text: 'Cahaya putih = banyak warna', a: P(2), b: P(4), size: 62, color: '#ff7a00'},
          {text: 'Biru terpantul paling banyak', a: P(4), b: P(6), size: 62, color: BLUE},
          {text: 'Gelombang biru pendek', a: P(6), b: P(8), size: 70, color: BLUE},
          {text: 'Itulah langit biru', a: P(8), b: P(9) + 6, size: 78, color: BLUE},
          {text: 'Kenapa senja oren?', a: P(9), b: P(13), size: 78, color: ORANGE},
          {text: 'Sains di atas kepala kita', a: P(13), b: LANGIT_TOTAL + 5, size: 70, color: '#6b4aa8'},
        ]}
      />
      <SceneHook f={f} />
      <ScenePrism f={f} />
      <SceneAtmos f={f} />
      <SceneWaves f={f} />
      <SceneResult f={f} />
      <SceneSunset f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
