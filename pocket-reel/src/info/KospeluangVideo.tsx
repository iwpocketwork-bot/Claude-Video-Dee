import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_kospeluang.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const KOSPELUANG_TOTAL = fr(D.duration) + 50;

const INK = '#102a43';
const BLUE = '#2f6fed';
const ORANGE = '#ff8a00';
const RED = '#e03131';
const GREEN = '#2f9e44';
const GOLD = '#fcc419';

const Note: React.FC<{text: string; s?: number}> = ({text, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-120} y={-60} width={240} height={120} rx={20} fill="#69db7c" stroke="#2b8a3e" strokeWidth={7} />
    <circle r={34} fill="#d3f9d8" />
    <text y={52} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={0} fill="#fff" />
    <text y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill="#2b8a3e">{text}</text>
  </g>
);
const Pig: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={110} ry={85} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={7} />
    <rect x={-26} y={-96} width={52} height={12} rx={6} fill="#c92a2a" />
    <circle cx={-44} cy={-16} r={7} fill={INK} />
    <ellipse cx={100} cy={4} rx={26} ry={20} fill="#ff8787" stroke="#c92a2a" strokeWidth={6} />
    <rect x={-72} y={64} width={26} height={44} rx={10} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={6} />
    <rect x={44} y={64} width={26} height={44} rx={10} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={6} />
  </g>
);
const Burger: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-90 0 Q-90 -80 0 -80 Q90 -80 90 0Z" fill="#e8a24a" />
    <rect x={-96} y={4} width={192} height={22} rx={11} fill="#74b816" />
    <rect x={-90} y={26} width={180} height={28} rx={12} fill="#7a3b1b" />
    <path d="M-90 58 H90 Q90 96 0 96 Q-90 96 -90 58Z" fill="#e8a24a" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 6, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 960) scale(${s * 1.3})`}>
          <path d="M0 200 V20 M0 20 L-200 -140 M0 20 L200 -140" stroke="#a47148" strokeWidth={26} strokeLinecap="round" fill="none" />
          <g transform="translate(-200 -200)"><Burger s={0.9} /></g>
          <g transform="translate(200 -200)"><Pig s={0.6} /></g>
        </g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={BLUE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneChoose: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const lose = k(f, P(2), P(2) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ch" fill="#f1f6ff">
        <g transform={`translate(300 950) scale(${s * 1.5})`}><Burger /></g>
        <g transform={`translate(780 950) scale(${s * 1.1})`} opacity={1 - lose * 0.65}><Pig /></g>
        <g opacity={lose} transform="translate(780 950)">
          <line x1={-140} y1={-140} x2={140} y2={140} stroke={RED} strokeWidth={20} strokeLinecap="round" />
        </g>
        <path d="M300 780 L300 700" stroke={GREEN} strokeWidth={0} />
        <g transform="translate(300 740)" opacity={s}><path d="M0 40 V-30 M-30 0 L0 -34 L30 0" stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <Pill x={540} y={1195} w={640} text="Pilih satu, lepas satu" fill={BLUE} size={44} s={lose} />
      </Panel>
    </svg>
  );
};

const SceneExample: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(6), 8);
  const s = useSpr(P(3), 10, 140);
  const spend = k(f, P(4), P(4) + 24);
  const gone = k(f, P(5), P(5) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ex" fill="#fff">
        <g transform={`translate(540 840) scale(${s * 1.2})`}><Note text="RM50" /></g>
        <path d="M540 930 V1010" stroke={INK} strokeWidth={0} />
        <g transform={`translate(${540 - 260 * spend} ${1040 + 0 * spend})`} opacity={spend}>
          <Burger s={0.9} />
        </g>
        <g transform={`translate(${540 + 260 * spend} 1040)`} opacity={spend * (1 - gone * 0.7)}>
          <Pig s={0.7} />
          {gone > 0 && <line x1={-90} y1={-90} x2={90} y2={90} stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={gone} />}
        </g>
        <Pill x={540} y={1195} w={640} text="RM50 makan = RM50 tak simpan" fill={ORANGE} size={36} s={gone} />
      </Panel>
    </svg>
  );
};

const SceneReal: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(6) - 2, P(8), 8);
  const s = useSpr(P(6), 10, 140);
  const sac = k(f, P(7), P(7) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rl" fill="#fff8e6">
        <g transform={`translate(300 940) scale(${s * 1.3})`}>
          <rect x={-130} y={-80} width={260} height={160} rx={30} fill={GOLD} stroke="#f08c00" strokeWidth={8} />
          <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#b25e00">Harga</text>
        </g>
        <g transform="translate(540 940)"><text textAnchor="middle" y={26} fontFamily={font} fontWeight={900} fontSize={80} fill={INK}>+</text></g>
        <g transform={`translate(780 940) scale(${sac})`}>
          <rect x={-130} y={-80} width={260} height={160} rx={30} fill="#ffd8d8" stroke={RED} strokeWidth={8} />
          <text y={-4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={RED}>Apa yang</text>
          <text y={44} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={RED}>dikorbankan</text>
        </g>
        <Pill x={540} y={1195} w={620} text="Kos sebenar = harga + korbanan" fill={RED} size={36} s={sac} />
      </Panel>
    </svg>
  );
};

const SceneAsk: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const b = useSpr(P(10), 10, 160);
  const c = useSpr(P(12), 10, 160);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="as" fill="#fff">
        <g transform={`translate(540 1060) scale(${s * 1.3})`}><Face r={80} mood="ok" blink={f % 90 > 84} /></g>
        <g transform={`translate(540 740) scale(${b})`} opacity={b}>
          <rect x={-320} y={-110} width={640} height={220} rx={60} fill="#e7f0ff" stroke={BLUE} strokeWidth={8} />
          <text y={-14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>Kalau tak beli ini,</text>
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={BLUE} opacity={c}>aku boleh buat apa?</text>
        </g>
        <Sparkle x={850} y={1000} s={0.8 + Math.sin(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const KospeluangVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e3edff 0%,#eef4ff 55%,#fff3e0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_kospeluang.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'impact', 0.2], [P(3), 'pop'], [P(4), 'whoosh', 0.4], [P(5), 'pop'], [P(6), 'pop'], [P(7), 'impact', 0.2], [P(8), 'tick'], [P(10), 'pop'], [P(12), 'ding', 0.3]]} />
      <Tag label="EKONOMI MUDAH" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Apa itu kos peluang?', a: 0, b: P(1), size: 80, color: BLUE},
          {text: 'Pilih satu, lepas satu', a: P(1), b: P(3), size: 80, color: BLUE},
          {text: 'Contoh: RM50', a: P(3), b: P(6), size: 90, color: ORANGE},
          {text: 'Kos sebenar = korbanan', a: P(6), b: P(8), size: 76, color: RED},
          {text: 'Tanya sebelum beli', a: P(8), b: KOSPELUANG_TOTAL + 5, size: 82, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneChoose f={f} />
      <SceneExample f={f} />
      <SceneReal f={f} />
      <SceneAsk f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
