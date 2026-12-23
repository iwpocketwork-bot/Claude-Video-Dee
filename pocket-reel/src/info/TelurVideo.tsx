import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_telur.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const TELUR_TOTAL = fr(D.duration) + 50;

const INK = '#2d2a1f';
const ORANGE = '#f08c00';
const RED = '#e03131';
const GREEN = '#2f9e44';
const BLUE = '#3a7bd5';

const Egg: React.FC<{broken?: boolean; c?: string}> = ({broken, c = '#fff3d6'}) => (
  <g>
    {broken ? (
      <g>
        <path d="M-26 8 Q-24 -30 0 -34 L-6 -8 L6 -20 L4 8 Q0 20 -12 20Z" fill={c} stroke="#e0b97a" strokeWidth={4} />
        <path d="M6 10 Q12 -20 28 -10 Q34 6 22 22 Q10 24 6 10Z" fill={c} stroke="#e0b97a" strokeWidth={4} />
        <ellipse cx={4} cy={26} rx={36} ry={12} fill="#ffd43b" opacity={0.9} />
      </g>
    ) : (
      <ellipse rx={28} ry={36} fill={c} stroke="#e0b97a" strokeWidth={4} />
    )}
  </g>
);
const Basket: React.FC<{eggs?: number; broken?: boolean; s?: number}> = ({eggs = 6, broken = false, s = 1}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: eggs}).map((_, i) => (
      <g key={i} transform={`translate(${-80 + (i % 3) * 80} ${-24 + Math.floor(i / 3) * -28})`}><Egg broken={broken} /></g>
    ))}
    <path d="M-130 -10 H130 L100 100 H-100Z" fill="#e8b378" stroke="#b9772d" strokeWidth={8} />
    <path d="M-100 -10 Q0 -170 100 -10" stroke="#b9772d" strokeWidth={10} fill="none" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 20, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 1020) scale(${s * 2})`}><Basket /></g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={ORANGE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneDrop: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const fall = k(f, P(1) + 20, P(1) + 40);
  const brk = k(f, P(2), P(2) + 6) > 0.5;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="dr" fill="#fff8e6">
        <g transform={`translate(540 ${760 + fall * 300}) rotate(${fall * 35}) scale(${s * 1.9})`}>
          <Basket broken={brk} />
        </g>
        <rect x={0} y={1180} width={1080} height={90} fill="#d9c8a0" />
        <Pill x={540} y={1195} w={500} text={brk ? 'Semua pecah!' : 'Bakul jatuh...'} fill={RED} size={46} s={k(f, P(1) + 10, P(1) + 24)} />
      </Panel>
    </svg>
  );
};

const SceneDiv: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(6), 8);
  const s = useSpr(P(3), 10, 140);
  const spread = k(f, P(5), P(5) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="dv" fill="#e7f5ff">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${540 + (i - 1) * 300 * spread} ${1000}) scale(${s * (0.9 + 0.5 * (1 - spread))})`}>
            <Basket eggs={Math.round(6 - 4 * spread)} s={1} />
            {i === 0 && spread < 0.1 ? null : null}
          </g>
        ))}
        <text x={540} y={720} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={80} fill={BLUE} opacity={s}>Diversifikasi</text>
        <Pill x={540} y={1195} w={620} text="Sebar ke beberapa tempat" fill={BLUE} size={42} s={spread} />
      </Panel>
    </svg>
  );
};

const SceneSafe: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(6) - 2, P(8), 8);
  const s = useSpr(P(6), 10, 140);
  const fall = k(f, P(6) + 6, P(6) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sf" fill="#ebfbee">
        <g transform={`translate(${250 + fall * 20} ${1040 + fall * 80}) rotate(${fall * 30}) scale(${s})`} opacity={1 - fall * 0.3}>
          <Basket eggs={3} broken={fall > 0.6} s={0.9} />
        </g>
        {[540, 830].map((x, i) => (
          <g key={i} transform={`translate(${x} 1040) scale(${s})`}><Basket eggs={3} s={0.9} /></g>
        ))}
        <g transform="translate(690 780)" opacity={k(f, P(7), P(7) + 14)}>
          <path d="M0 -70 L70 -45 V15 Q70 65 0 90 Q-70 65 -70 15 V-45Z" fill={GREEN} stroke="#fff" strokeWidth={6} />
          <path d="M-24 8 L-6 28 L28 -14" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Pill x={540} y={1195} w={660} text="Satu jatuh, yang lain stabil" fill={GREEN} size={40} s={k(f, P(7), P(7) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneNote: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const d = useSpr(P(10), 10, 160);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="nt" fill="#fff">
        <g transform={`translate(540 780) scale(${s})`}>
          <rect x={-300} y={-90} width={600} height={180} rx={44} fill="#fff3bf" stroke={ORANGE} strokeWidth={8} />
          <text y={-8} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={INK}>Tak jamin untung,</text>
          <text y={46} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={ORANGE}>kurangkan risiko</text>
        </g>
        <g transform={`translate(540 1040) scale(${d})`} opacity={d}>
          <rect x={-330} y={-80} width={660} height={160} rx={36} fill="#f1f3f5" stroke="#868e96" strokeWidth={6} />
          <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={40} fill="#495057">Maklumat umum,</text>
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={40} fill="#495057">bukan nasihat pelaburan</text>
        </g>
        <Sparkle x={250} y={650} s={0.8 + Math.sin(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const TelurVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff4dc 0%,#fff9ec 55%,#e6f7ff 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_telur.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'impact', 0.35], [P(3), 'pop'], [P(5), 'whoosh', 0.4], [P(6), 'pop'], [P(7), 'shimmer', 0.25], [P(8), 'tick'], [P(10), 'pop']]} />
      <Tag label="EKONOMI MUDAH" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Telur dalam satu bakul?', a: 0, b: P(1), size: 74, color: ORANGE},
          {text: 'Bakul jatuh, semua pecah', a: P(1), b: P(3), size: 70, color: RED},
          {text: 'Diversifikasi', a: P(3), b: P(6), size: 92, color: BLUE},
          {text: 'Kurangkan risiko', a: P(6), b: P(8), size: 86, color: GREEN},
          {text: 'Bukan nasihat pelaburan', a: P(8), b: TELUR_TOTAL + 5, size: 68, color: ORANGE},
        ]}
      />
      <SceneHook f={f} />
      <SceneDrop f={f} />
      <SceneDiv f={f} />
      <SceneSafe f={f} />
      <SceneNote f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
