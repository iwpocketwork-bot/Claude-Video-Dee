import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_bersin.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const BERSIN_TOTAL = fr(D.duration) + 50;

const INK = '#1d3557';
const TEAL = '#12b886';
const BLUE = '#3a9bf0';
const RED = '#e03131';
const ORANGE = '#ff8a00';

const Droplets: React.FC<{f: number; t: number; reach: number; color?: string}> = ({f, t, reach, color = '#74c0fc'}) => (
  <g>
    {Array.from({length: 14}).map((_, i) => {
      const a = (-0.5 + (i / 13)) * 0.9;
      const d = ((t * 0.9 + (i % 5) * 0.08) % 1) * reach;
      const x = Math.cos(a) * d;
      const y = Math.sin(a) * d + (d * d) / (reach * 6);
      return <circle key={i} cx={x} cy={y} r={7 + (i % 3) * 3} fill={color} opacity={Math.max(0, 1 - d / reach) * 0.9} />;
    })}
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 8, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 900) scale(${s * 1.6})`}>
          <Face r={110} mood="happy" blink={f % 70 > 64} />
        </g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={TEAL} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneSneeze: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const dust = k(f, P(1) + 6, P(1) + 30);
  const blast = k(f, P(2), P(2) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sn" fill="#fff">
        <g transform={`translate(330 940) scale(${s * 1.4})`}>
          <Face r={110} mood="ok" />
          <ellipse cx={0} cy={44} rx={22} ry={blast > 0.3 ? 20 : 8} fill={INK} />
        </g>
        {/* dust & germs in nose */}
        {dust > 0 &&
          [0, 1, 2, 3].map((i) => (
            <circle key={i} cx={330 + (i - 1.5) * 16} cy={940 + 10 - blast * (i + 1) * 60} r={8} fill="#8a6a2f" opacity={dust * (1 - blast * 0.2)} />
          ))}
        {/* air gust */}
        <g transform="translate(420 970)">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${(i - 1) * 40} L${180 + blast * 260} ${(i - 1) * 70}`} stroke="#a5d8ff" strokeWidth={14} strokeLinecap="round" strokeDasharray="40 24" strokeDashoffset={-f * 8} opacity={blast} />
          ))}
        </g>
        <Pill x={540} y={1195} w={640} text={blast > 0.3 ? 'Udara laju keluar!' : 'Tolak habuk & kuman'} fill={blast > 0.3 ? BLUE : TEAL} size={42} s={k(f, P(1) + 20, P(1) + 34)} />
      </Panel>
    </svg>
  );
};

const SceneSpray: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(5), 8);
  const s = useSpr(P(3), 10, 140);
  const t = f * 0.012;
  const far = k(f, P(4), P(4) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sp" fill="#fff">
        <g transform={`translate(240 920) scale(${s * 1.1})`}>
          <Face r={110} mood="ok" />
        </g>
        <g transform="translate(330 960)">
          <Droplets f={f} t={t * 6} reach={500 + far * 160} />
        </g>
        {/* distance ruler */}
        <g opacity={far}>
          <line x1={340} y1={1180} x2={940} y2={1180} stroke={RED} strokeWidth={8} strokeLinecap="round" />
          <line x1={340} y1={1160} x2={340} y2={1200} stroke={RED} strokeWidth={8} strokeLinecap="round" />
          <line x1={940} y1={1160} x2={940} y2={1200} stroke={RED} strokeWidth={8} strokeLinecap="round" />
        </g>
        <Pill x={640} y={1195} w={440} text="Sampai jauh" fill={RED} size={42} s={far} />
        {/* other person */}
        <g transform="translate(880 920)" opacity={far}>
          <Face r={64} mood="sad" />
        </g>
      </Panel>
    </svg>
  );
};

const SceneCover: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(8), 8);
  const s = useSpr(P(5), 10, 140);
  const tissue = useSpr(P(6), 10, 160);
  const arm = useSpr(P(7), 10, 160);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="cv" fill="#fff">
        <g transform={`translate(540 880) scale(${s * 1.4})`}>
          <Face r={110} mood="ok" />
        </g>
        {/* tissue */}
        <g transform={`translate(${340 - (1 - tissue) * 200} 1000) rotate(-8)`} opacity={tissue}>
          <rect x={-90} y={-70} width={180} height={140} rx={24} fill="#fff" stroke="#adb5bd" strokeWidth={8} />
          <path d="M-60 -30 Q0 -10 60 -30 M-60 10 Q0 30 60 10" stroke="#ced4da" strokeWidth={6} fill="none" />
        </g>
        <Pill x={340} y={1195} w={300} text="Tisu" fill={TEAL} size={42} s={tissue} />
        {/* sleeve */}
        <g transform={`translate(${760 + (1 - arm) * 200} 980) rotate(-24)`} opacity={arm}>
          <rect x={-170} y={-60} width={340} height={120} rx={60} fill={BLUE} />
          <rect x={-170} y={-60} width={70} height={120} rx={30} fill="#1c7ed6" />
        </g>
        <Pill x={760} y={1195} w={340} text="Lengan baju" fill={BLUE} size={40} s={arm} />
      </Panel>
    </svg>
  );
};

const SceneWash: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = visIn(f, a - 2, P(10), 8);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="wh" fill="#e7f5ff">
        <g transform={`translate(540 880) scale(${s})`}>
          <path d="M-160 150 H160 V60 Q160 -40 80 -40 H-80 Q-160 -40 -160 60Z" fill="#fff" stroke={BLUE} strokeWidth={10} />
          <rect x={-20} y={-180} width={40} height={140} rx={16} fill={BLUE} />
          <rect x={-20} y={-180} width={150} height={36} rx={16} fill={BLUE} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={110} cy={-130 + ((f * 3 + i * 30) % 120)} r={10} fill="#74c0fc" opacity={0.8} />
          ))}
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={i} cx={260 + i * 90 + Math.sin(f / 7 + i) * 14} cy={1180 - ((f * 2 + i * 40) % 220)} r={14 + (i % 3) * 8} fill="#fff" stroke="#a5d8ff" strokeWidth={4} opacity={0.9} />
        ))}
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(10);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff">
        {[250, 540, 830].map((x, i) => (
          <g key={i} transform={`translate(${x} ${900 + (i === 1 ? -40 : 0)}) scale(${s * (i === 1 ? 1.1 : 0.85)})`}>
            <Face r={90} mood="happy" blink={f % 90 > 84} />
          </g>
        ))}
        <g transform={`translate(540 1180) scale(${s})`}>
          <path d="M0 -70 L70 -45 V15 Q70 65 0 90 Q-70 65 -70 15 V-45Z" fill={TEAL} stroke="#fff" strokeWidth={6} />
          <path d="M-24 8 L-6 28 L28 -14" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Sparkle x={250} y={650} s={0.9 + Math.sin(f / 6) * 0.2} color={TEAL} />
        <Sparkle x={850} y={660} s={0.8 + Math.cos(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const BersinVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#dcf7ee 0%,#eefcf6 55%,#e0f3ff 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_bersin.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'whoosh', 0.5], [P(3), 'swipe', 0.3], [P(4), 'pop'], [P(5), 'whoosh'], [P(6), 'pop'], [P(7), 'pop'], [P(8), 'bloop', 0.3], [P(10), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={TEAL} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa kita bersin?', a: 0, b: P(1), size: 82, color: TEAL},
          {text: 'Badan tolak kuman', a: P(1), b: P(3), size: 82, color: TEAL},
          {text: 'Titisan terbang jauh', a: P(3), b: P(5), size: 78, color: RED},
          {text: 'Tutup dengan tisu / lengan', a: P(5), b: P(8), size: 66, color: BLUE},
          {text: 'Lepas tu, basuh tangan', a: P(8), b: P(10), size: 70, color: BLUE},
          {text: 'Lindungi sekeliling', a: P(10), b: BERSIN_TOTAL + 5, size: 78, color: TEAL},
        ]}
      />
      <SceneHook f={f} />
      <SceneSneeze f={f} />
      <SceneSpray f={f} />
      <SceneCover f={f} />
      <SceneWash f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={TEAL} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
