import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_perut.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const PERUT_TOTAL = fr(D.duration) + 50;

const INK = '#4a2511';
const ORANGE = '#ff8a00';
const PINK = '#f06595';
const BLUE = '#3a9bf0';
const GREEN = '#37b24d';
const RED = '#e03131';

const Stomach: React.FC<{f: number; squeeze?: number; food?: number}> = ({f, squeeze = 0, food = 0}) => (
  <g transform={`scale(${1 - 0.06 * squeeze} ${1 + 0.06 * squeeze})`}>
    <path d="M-80 -150 C-20 -170 40 -150 60 -90 C120 -80 160 -20 150 60 C140 150 60 190 -20 170 C-100 150 -150 80 -130 0 C-120 -60 -100 -100 -80 -150Z" fill="#ffa8a8" stroke="#c92a2a" strokeWidth={7} />
    <path d="M-60 -150 V-200" stroke="#c92a2a" strokeWidth={26} strokeLinecap="round" />
    {food > 0 && <ellipse cx={20} cy={100} rx={80} ry={40 * food} fill="#ffd8a8" opacity={0.9} />}
    <circle cx={-20} cy={0} r={0} />
  </g>
);

const Gut: React.FC<{f: number}> = ({f}) => (
  <g>
    <path d="M-250 0 Q-250 -70 -170 -70 T-90 0 T-10 -70 T70 0 T150 -70 T230 0" stroke="#f08c9a" strokeWidth={46} fill="none" strokeLinecap="round" />
    <path d="M-250 0 Q-250 -70 -170 -70 T-90 0 T-10 -70 T70 0 T150 -70 T230 0" stroke="#ffc9d0" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="24 40" strokeDashoffset={-f * 4} />
  </g>
);

const Sound: React.FC<{f: number; x: number; y: number; amp: number}> = ({f, x, y, amp}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const t = ((f * 0.04 + i * 0.33) % 1);
      return <path key={i} d={`M${60 + t * 120} ${-40 - t * 40 * amp} q${30 * amp} ${40 + t * 40 * amp} 0 ${80 + t * 80 * amp}`} stroke={ORANGE} strokeWidth={14} fill="none" strokeLinecap="round" opacity={(1 - t) * Math.min(1, amp)} />;
    })}
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 12, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(440 900) scale(${s * 1.8})`}>
          <Stomach f={f} squeeze={Math.max(0, Math.sin(f / 7))} />
        </g>
        <Sound f={f} x={620} y={820} amp={1} />
        <g transform={`translate(860 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={ORANGE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneMuscle: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(2), 8);
  const s = useSpr(P(1), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="mu" fill="#fff0f3">
        <g transform={`translate(400 830) scale(${s * 1.3})`}><Stomach f={f} squeeze={Math.max(0, Math.sin(f / 8))} /></g>
        <g transform={`translate(540 1090) scale(${s})`}><Gut f={f} /></g>
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((f * 0.012 + i * 0.2) % 1);
          return <circle key={i} cx={290 + t * 520} cy={1090 - Math.abs(Math.sin(t * 9)) * 70} r={14 + (i % 2) * 6} fill="#a5d8ff" stroke={BLUE} strokeWidth={4} />;
        })}
        <Pill x={540} y={1195} w={660} text="Otot menolak udara & cecair" fill={PINK} size={38} s={k(f, P(1) + 20, P(1) + 34)} />
      </Panel>
    </svg>
  );
};

const SceneAlways: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(2) - 2, P(3), 8);
  const s = useSpr(P(2), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="al" fill="#fff">
        <g transform={`translate(540 880) scale(${s})`}>
          <circle r={200} fill="#fff" stroke={INK} strokeWidth={16} />
          <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 6})`} />
          <line x1={0} y1={0} x2={0} y2={-100} stroke={INK} strokeWidth={16} strokeLinecap="round" transform={`rotate(${f * 0.5})`} />
          <circle r={14} fill={INK} />
        </g>
        <Pill x={540} y={1195} w={560} text="Berlaku sepanjang masa" fill={BLUE} size={42} s={k(f, P(2) + 10, P(2) + 24)} />
      </Panel>
    </svg>
  );
};

const SceneEmpty: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(5), 8);
  const s = useSpr(P(3), 10, 140);
  const loud = k(f, P(4), P(4) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="em" fill="#fff">
        <g transform={`translate(400 920) scale(${s * 1.8})`}>
          <Stomach f={f} squeeze={Math.max(0, Math.sin(f / 5)) * (0.4 + 0.6 * loud)} />
        </g>
        <Sound f={f} x={620} y={820} amp={0.5 + loud * 1.5} />
        <Pill x={540} y={1195} w={520} text={loud > 0.4 ? 'Lebih kuat!' : 'Perut kosong'} fill={loud > 0.4 ? RED : ORANGE} size={44} s={k(f, P(3) + 6, P(3) + 20)} />
      </Panel>
    </svg>
  );
};

const SceneNoFood: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(6), 8);
  const s = useSpr(P(5), 10, 140);
  const cross = k(f, P(5) + 14, P(5) + 26);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="nf" fill="#fff">
        <g transform={`translate(400 920) scale(${s * 1.8})`}><Stomach f={f} squeeze={0.3} /></g>
        <g transform="translate(790 1000)" opacity={s}>
          <ellipse cy={40} rx={110} ry={30} fill="#fff" stroke="#e0d6c4" strokeWidth={8} />
          <circle cx={-30} cy={20} r={22} fill="#e8590c" />
          <circle cx={20} cy={12} r={18} fill="#74c0fc" opacity={0} />
          <circle cx={36} cy={20} r={16} fill="#74b816" />
        </g>
        <g opacity={cross} transform="translate(790 1000)">
          <circle r={140} fill="none" stroke={RED} strokeWidth={18} />
          <line x1={-100} y1={-100} x2={100} y2={100} stroke={RED} strokeWidth={18} strokeLinecap="round" />
        </g>
        <Pill x={540} y={1195} w={620} text="Tiada makanan, bunyi kuat" fill={ORANGE} size={40} s={cross} />
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(6);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff4e0">
        <g transform={`translate(540 920) scale(${s * 1.5})`}><Face r={110} mood="happy" blink={f % 80 > 74} /></g>
        <g transform="translate(540 1110) scale(0.5)"><Stomach f={f} squeeze={Math.max(0, Math.sin(f / 9))} /></g>
        <Sparkle x={250} y={650} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
        <Sparkle x={860} y={680} s={0.8 + Math.cos(f / 6) * 0.2} color={GREEN} />
        <Pill x={540} y={1195} w={560} text="Perut sedang bekerja" fill={GREEN} size={44} s={k(f, P(7), P(7) + 14)} />
      </Panel>
    </svg>
  );
};

export const PerutVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff0e0 0%,#ffe9d6 55%,#ffd9c0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.4)'}} />
      ))}
      <Audio src={staticFile('vo/info_perut.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'bloop', 0.3], [P(2), 'tick'], [P(3), 'pop'], [P(4), 'impact', 0.25], [P(5), 'pop'], [P(6), 'pop'], [P(7), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa perut berbunyi?', a: 0, b: P(1), size: 78, color: ORANGE},
          {text: 'Otot & usus bergerak', a: P(1), b: P(2), size: 80, color: PINK},
          {text: 'Sentiasa bergerak', a: P(2), b: P(3), size: 84, color: BLUE},
          {text: 'Perut kosong = kuat', a: P(3), b: P(6), size: 80, color: RED},
          {text: 'Tanda perut bekerja', a: P(6), b: PERUT_TOTAL + 5, size: 78, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneMuscle f={f} />
      <SceneAlways f={f} />
      <SceneEmpty f={f} />
      <SceneNoFood f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
