import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_laut.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Sun, Cloud, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const LAUT_TOTAL = fr(D.duration) + 50;

const INK = '#0b3558';
const BLUE = '#1c7ed6';
const TEAL = '#12b886';
const ORANGE = '#ff8a00';
const ROCK = '#868e96';

const Waves: React.FC<{f: number; y: number; h: number; color?: string}> = ({f, y, h, color = '#4dabf7'}) => (
  <g>
    <path d={`M0 ${y} ${Array.from({length: 9}).map((_, i) => `Q${60 + i * 120} ${y + Math.sin(f / 9 + i) * 18 - 14} ${120 + i * 120} ${y}`).join(' ')} V${y + h} H0Z`} fill={color} />
  </g>
);
const Rain: React.FC<{f: number; n?: number; x0?: number; w?: number; y0?: number; len?: number}> = ({f, n = 12, x0 = 140, w = 800, y0 = 640, len = 300}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const t = ((f * 0.03 + i * 0.131) % 1);
      const x = x0 + (w / n) * i;
      return <line key={i} x1={x} y1={y0 + t * len} x2={x - 8} y2={y0 + t * len + 30} stroke={BLUE} strokeWidth={8} strokeLinecap="round" opacity={0.85} />;
    })}
  </g>
);
const Salt: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-12} width={24} height={24} rx={4} fill="#fff" stroke="#adb5bd" strokeWidth={4} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 10, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#d0ebff">
        <g transform="translate(540 700) scale(1.2)"><Sun f={f} r={46} /></g>
        <g transform={`translate(0 ${(1 - s) * 60})`}>
          <Waves f={f} y={980} h={300} />
          <Waves f={f + 20} y={1060} h={220} color="#339af0" />
        </g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={TEAL} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneRock: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const ero = k(f, P(2), P(2) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rk" fill="#f1f3f5">
        <g transform="translate(540 600) scale(1.4)"><Cloud fill="#adb5bd" /></g>
        <Rain f={f} y0={680} len={300} />
        <g transform={`translate(540 1110) scale(${s})`}>
          <path d="M-330 160 L-230 -60 L-90 -150 L60 -80 L220 -140 L330 160Z" fill={ROCK} />
          <path d={`M-90 -150 L60 -80 L-20 ${-40 + ero * 30}Z`} fill="#6c757d" />
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={ero}><Salt x={380 + i * 70 + ero * 40} y={1130 + ((f * 2 + i * 17) % 50)} s={0.8} /></g>
        ))}
        <Pill x={540} y={1195} w={600} text="Hujan hakis batu" fill={ROCK} size={42} s={ero} />
      </Panel>
    </svg>
  );
};

const SceneRiver: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(4), 8);
  const s = useSpr(P(3), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rv" fill="#e7f5ff">
        <path d="M0 700 Q300 640 400 820 T700 1000 T1080 1060 V1270 H0Z" fill="#ffe8cc" opacity={s} />
        <path d="M100 760 Q300 720 420 880 T720 1040 T1080 1110" fill="none" stroke="#4dabf7" strokeWidth={70} strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((f * 0.012 + i * 0.17) % 1);
          const x = 100 + t * 980;
          const y = 760 + (t < 0.4 ? t * 300 : 120 + (t - 0.4) * 560) + Math.sin(i) * 10;
          return <Salt key={i} x={x} y={y} s={0.9} />;
        })}
        <Waves f={f} y={1120} h={150} />
        <Pill x={540} y={1195} w={640} text="Sungai bawa garam ke laut" fill={BLUE} size={40} s={s} />
      </Panel>
    </svg>
  );
};

const SceneEvap: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(4) - 2, P(6), 8);
  const s = useSpr(P(4), 10, 140);
  const ev = k(f, P(4), P(5) + 10);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ev" fill="#fff9db">
        <g transform="translate(840 640)"><Sun f={f} r={46} /></g>
        <g transform={`translate(540 1100) scale(${s})`}>
          <path d="M-280 -150 V120 Q-280 170 -230 170 H230 Q280 170 280 120 V-150" fill="none" stroke="#adb5bd" strokeWidth={14} strokeLinecap="round" />
          <rect x={-272} y={-60 + ev * 120} width={544} height={230 - ev * 120} rx={30} fill="#74c0fc" />
          {Array.from({length: 10}).map((_, i) => <Salt key={i} x={-220 + i * 48} y={140} s={0.5 + ev * 0.5} />)}
        </g>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${380 + i * 110} 900 q20 -30 0 -60 t0 -60`} stroke="#74c0fc" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 * (1 - ev * 0.3)} transform={`translate(0 ${-((f * 1.5 + i * 20) % 40)})`} />
        ))}
        <Pill x={540} y={1195} w={500} text="Air hilang, garam kekal" fill={ORANGE} size={40} s={k(f, P(5), P(5) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneYears: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(6) - 2, P(8), 8);
  const s = useSpr(P(6), 10, 140);
  const t = k(f, P(6), P(7) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="yr" fill="#fff">
        <g transform={`translate(540 860) scale(${s})`}>
          <rect x={-120} y={-260} width={240} height={520} rx={40} fill="#f1f3f5" stroke={INK} strokeWidth={10} />
          <rect x={-108} y={250 - 500 * (0.1 + 0.9 * t)} width={216} height={500 * (0.1 + 0.9 * t) - 12} rx={30} fill={`rgb(${77 - 40 * t},${171 - 80 * t},${247 - 60 * t})`} />
          {Array.from({length: 14}).map((_, i) => <circle key={i} cx={-80 + (i % 4) * 54} cy={230 - ((i * 37 + f * 0.5) % 480) * (0.3 + 0.7 * t)} r={7} fill="#fff" opacity={0.9 * t} />)}
        </g>
        <text x={540} y={1200} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill={INK} opacity={t}>Berjuta tahun...</text>
      </Panel>
    </svg>
  );
};

const SceneCompare: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const sea = k(f, a, a + 24);
  const riv = k(f, P(9), P(9) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="cp" fill="#fff">
        <g transform={`translate(0 ${(1 - s) * 40})`}>
          <text x={260} y={1130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={INK}>Sungai</text>
          <text x={760} y={1130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={INK}>Laut</text>
          <rect x={170} y={1060 - 18 * riv} width={180} height={18 * riv} rx={10} fill={TEAL} />
          <rect x={670} y={1060 - 520 * sea} width={180} height={520 * sea} rx={10} fill={BLUE} />
        </g>
        <Sparkle x={540} y={680} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
        <Pill x={260} y={900} w={300} text="Terlalu sikit" fill={TEAL} size={36} s={riv} />
      </Panel>
    </svg>
  );
};

export const LautVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#d7efff 0%,#eaf7ff 55%,#e3fff4 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_laut.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'bloop', 0.3], [P(2), 'pop'], [P(3), 'whoosh'], [P(4), 'pop'], [P(5), 'shimmer', 0.25], [P(6), 'tick'], [P(7), 'pop'], [P(8), 'whoosh'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa laut masin?', a: 0, b: P(1), size: 86, color: BLUE},
          {text: 'Hujan hakis batu', a: P(1), b: P(3), size: 84, color: ROCK},
          {text: 'Sungai bawa garam', a: P(3), b: P(4), size: 82, color: BLUE},
          {text: 'Air tersejat, garam tinggal', a: P(4), b: P(6), size: 66, color: ORANGE},
          {text: 'Berjuta tahun', a: P(6), b: P(8), size: 86, color: BLUE},
          {text: 'Sungai vs laut', a: P(8), b: LAUT_TOTAL + 5, size: 84, color: TEAL},
        ]}
      />
      <SceneHook f={f} />
      <SceneRock f={f} />
      <SceneRiver f={f} />
      <SceneEvap f={f} />
      <SceneYears f={f} />
      <SceneCompare f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
