import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_makanan.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle, Face} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const MAKANAN_TOTAL = fr(D.duration) + 50;

const INK = '#3d2410';
const RED = '#e63946';
const BLUE = '#3a9bf0';
const ORANGE = '#ff8a00';
const GREEN = '#37b24d';

const Plate: React.FC<{f?: number; steam?: boolean}> = ({f = 0, steam}) => (
  <g>
    {steam &&
      [-50, 0, 50].map((x, i) => (
        <path key={i} d={`M${x} -60 q18 -34 0 -68 t0 -68`} stroke="rgba(120,120,120,.5)" strokeWidth={12} fill="none" strokeLinecap="round" transform={`translate(${Math.sin(f / 10 + i) * 8} ${-((f * 1.2 + i * 30) % 40)})`} />
      ))}
    <ellipse cy={40} rx={190} ry={54} fill="#fff" stroke="#e0d6c4" strokeWidth={8} />
    <ellipse cy={30} rx={120} ry={32} fill="#f2d49b" />
    <circle cx={-40} cy={10} r={26} fill="#e8590c" />
    <circle cx={30} cy={4} r={22} fill="#74b816" />
    <circle cx={74} cy={20} r={16} fill="#ffd43b" />
  </g>
);

const Bug: React.FC<{f: number; i?: number; s?: number; color?: string}> = ({f, i = 0, s = 1, color = '#c2255c'}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(f / 8 + i) * 10})`}>
    <ellipse rx={38} ry={22} fill={color} />
    {[-18, 0, 18].map((x) => (
      <line key={x} x1={x} y1={-22} x2={x + 6} y2={-34} stroke={color} strokeWidth={5} strokeLinecap="round" />
    ))}
    <circle cx={-12} cy={-4} r={6} fill="#fff" />
    <circle cx={12} cy={-4} r={6} fill="#fff" />
    <circle cx={-12} cy={-4} r={2.5} fill={INK} />
    <circle cx={12} cy={-4} r={2.5} fill={INK} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 18, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 1020) scale(${s * 1.5})`}>
          <Plate f={f} />
        </g>
        {[[330, 760], [760, 800], [470, 700], [650, 900]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + Math.sin(f / 9 + i) * 8})`} opacity={k(f, 14 + i * 6, 26 + i * 6)}>
            <Bug f={f} i={i} s={1.2} />
          </g>
        ))}
        <g transform={`translate(860 620) scale(${q})`} opacity={q}>
          <circle r={70} fill={ORANGE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneWarm: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(2), 8);
  const s = useSpr(P(1), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="wm" fill="#fff4e0">
        <circle cx={540} cy={900} r={330 + Math.sin(f / 8) * 14} fill="rgba(255,160,60,.22)" />
        <circle cx={540} cy={900} r={230 + Math.sin(f / 8) * 10} fill="rgba(255,160,60,.3)" />
        <g transform={`translate(540 900) scale(${s * 3})`}>
          <Bug f={f} />
        </g>
        <g transform="translate(540 900) scale(3)">
          <path d="M-14 -36 Q0 -48 14 -36" stroke="none" fill="none" />
        </g>
        <Pill x={540} y={1195} w={500} text="Suka suhu suam" fill={ORANGE} size={46} s={k(f, P(1) + 10, P(1) + 24)} />
      </Panel>
    </svg>
  );
};

const SceneZone: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(2) - 2, P(5), 8);
  const scale = useSpr(P(2), 11, 140);
  const grow = k(f, P(3), P(3) + 50);
  const stamp = useSpr(P(4), 9, 190);
  const n = Math.min(16, Math.max(1, Math.round(Math.pow(2, grow * 4))));
  const y0 = 1240;
  const h = 640;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="zn" fill="#fff">
        <g transform={`translate(0 ${(1 - scale) * 40})`} opacity={scale}>
          <rect x={200} y={y0 - h} width={120} height={h} rx={30} fill="#f1f3f5" />
          <rect x={200} y={y0 - 100} width={120} height={100} rx={30} fill={BLUE} />
          <rect x={200} y={y0 - h * 0.78} width={120} height={h * 0.78 - 100} fill={RED} />
          <rect x={200} y={y0 - h} width={120} height={h * 0.22} rx={30} fill={ORANGE} />
          <rect x={200} y={y0 - h * 0.22} width={120} height={20} fill={RED} />
          <text x={350} y={y0 - 40} fontFamily={font} fontWeight={900} fontSize={42} fill={BLUE}>
            Sejuk
          </text>
          <text x={350} y={y0 - h * 0.42} fontFamily={font} fontWeight={900} fontSize={44} fill={RED}>
            5 – 60 °C
          </text>
          <text x={350} y={y0 - h + 70} fontFamily={font} fontWeight={900} fontSize={42} fill={ORANGE}>
            Panas
          </text>
        </g>
        {/* bacteria multiplying */}
        {Array.from({length: n}).map((_, i) => (
          <g key={i} transform={`translate(${620 + (i % 4) * 90} ${760 + Math.floor(i / 4) * 90 + Math.sin(f / 8 + i) * 6})`}>
            <Bug f={f} i={i} s={0.8} />
          </g>
        ))}
        <g transform={`translate(690 1100) scale(${stamp}) rotate(-8)`} opacity={stamp}>
          <rect x={-230} y={-60} width={460} height={120} rx={26} fill="none" stroke={RED} strokeWidth={12} />
          <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill={RED}>
            ZON BAHAYA
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneClock: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(7), 8);
  const s = useSpr(P(5), 10, 140);
  const sweep = k(f, P(6), P(6) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ck" fill="#fff">
        <g transform={`translate(540 860) scale(${s})`}>
          <circle r={200} fill="#fff" stroke={INK} strokeWidth={16} />
          <path d={`M0 0 L0 -190 A190 190 0 ${sweep * 60 > 180 ? 1 : 0} 1 ${Math.sin(sweep * (Math.PI / 3)) * 190} ${-Math.cos(sweep * (Math.PI / 3)) * 190}Z`} fill={RED} opacity={0.35} />
          <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${sweep * 60})`} />
          <circle r={14} fill={INK} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={0} y1={-178} x2={0} y2={-160} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <g transform="translate(540 1220) scale(0.6)">
          <Plate f={f} />
        </g>
        <Pill x={540} y={1090} w={460} text="Lebih 2 jam" fill={RED} size={50} s={k(f, P(6), P(6) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneFridge: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(7) - 2, P(9), 8);
  const s = useSpr(P(7), 10, 140);
  const hot = useSpr(P(8), 10, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="fr" fill="#fff">
        <g transform={`translate(330 900) scale(${s})`}>
          <rect x={-130} y={-260} width={260} height={520} rx={36} fill="#dbe4ff" stroke="#748ffc" strokeWidth={10} />
          <line x1={-130} y1={-70} x2={130} y2={-70} stroke="#748ffc" strokeWidth={10} />
          <rect x={90} y={-190} width={14} height={70} rx={7} fill="#748ffc" />
          <rect x={90} y={-30} width={14} height={90} rx={7} fill="#748ffc" />
          {[[-30, -150], [40, -200], [-70, -190]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 4}) scale(0.5)`} d="M0 -30 L0 30 M-26 -15 L26 15 M-26 15 L26 -15" stroke={BLUE} strokeWidth={10} strokeLinecap="round" />
          ))}
          <g transform="translate(0 100) scale(0.5)">
            <Plate />
          </g>
        </g>
        <g transform={`translate(790 930) scale(${hot})`} opacity={hot}>
          <Plate f={f} steam />
          <g transform="translate(0 -230)">
            <Pill x={0} y={0} w={300} text="Panas" fill={ORANGE} size={40} />
          </g>
        </g>
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(9);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const v = useSpr(P(10), 9, 170);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff">
        <g transform={`translate(540 900) scale(${s * 1.3})`}>
          <ellipse rx={170} ry={190} fill="#ffb3c1" />
          <Face r={0} />
          <ellipse cx={-56} cy={-30} rx={14} ry={20} fill={INK} />
          <ellipse cx={56} cy={-30} rx={14} ry={20} fill={INK} />
          <path d="M-60 40 Q0 100 60 40" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
          <ellipse cx={-100} cy={30} rx={24} ry={14} fill="#ff6b8b" opacity={0.6} />
          <ellipse cx={100} cy={30} rx={24} ry={14} fill="#ff6b8b" opacity={0.6} />
        </g>
        <g transform={`translate(800 650) scale(${v})`} opacity={v}>
          <circle r={64} fill={GREEN} />
          <path d="M-26 4 L-8 24 L28 -18" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Sparkle x={250} y={650} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const MakananVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff0d9 0%,#ffe6c4 55%,#ffd9a0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 241) % 1000) - 40, top: 420 + ((i * 313) % 1000) + Math.sin(f / 30 + i) * 14, width: 90 + (i % 3) * 40, height: 90 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.35)'}} />
      ))}
      <Audio src={staticFile('vo/info_makanan.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'impact', 0.3], [P(5), 'whoosh'], [P(6), 'tick'], [P(7), 'swipe', 0.3], [P(8), 'shimmer', 0.25], [P(9), 'pop'], [P(10), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa makanan basi?', a: 0, b: P(1), size: 80, color: RED},
          {text: 'Kuman suka suam', a: P(1), b: P(2), size: 84, color: ORANGE},
          {text: 'Zon bahaya 5 – 60 °C', a: P(2), b: P(5), size: 70, color: RED},
          {text: 'Maksimum 2 jam di luar', a: P(5), b: P(7), size: 70, color: RED},
          {text: 'Peti sejuk & panaskan', a: P(7), b: P(9), size: 72, color: BLUE},
          {text: 'Elak sakit perut!', a: P(9), b: MAKANAN_TOTAL + 5, size: 86, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneWarm f={f} />
      <SceneZone f={f} />
      <SceneClock f={f} />
      <SceneFridge f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
