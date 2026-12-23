import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_bateri.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Sun, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const BATERI_TOTAL = fr(D.duration) + 50;

const INK = '#1b2a41';
const GREEN = '#37b24d';
const RED = '#e03131';
const ORANGE = '#ff8a00';
const BLUE = '#3a9bf0';

const Phone: React.FC<{level: number; hot?: number; s?: number}> = ({level, hot = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-120} y={-230} width={240} height={460} rx={44} fill={INK} />
    <rect x={-104} y={-212} width={208} height={424} rx={32} fill={hot > 0.5 ? '#ffe3e3' : '#e7f5ff'} />
    <rect x={-40} y={-222} width={80} height={14} rx={7} fill="#0b1523" />
    {/* battery */}
    <rect x={-70} y={-40} width={130} height={70} rx={14} fill="none" stroke={INK} strokeWidth={8} />
    <rect x={60} y={-20} width={12} height={30} rx={5} fill={INK} />
    <rect x={-62} y={-32} width={Math.max(6, 114 * level)} height={54} rx={8} fill={level < 0.3 || hot > 0.5 ? RED : GREEN} />
  </g>
);

const Thermo: React.FC<{v: number}> = ({v}) => (
  <g>
    <rect x={-24} y={-200} width={48} height={330} rx={24} fill="#f1f3f5" stroke={INK} strokeWidth={6} />
    <circle cy={150} r={46} fill={v > 0.5 ? RED : BLUE} stroke={INK} strokeWidth={6} />
    <rect x={-12} y={140 - 330 * v * 0.9} width={24} height={330 * v * 0.9 + 10} rx={12} fill={v > 0.5 ? RED : BLUE} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const drain = k(f, 20, 70);
  const q = useSpr(P(0) + 10, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 880)`}>
          <Phone level={1 - drain * 0.85} s={s * 1.4} />
        </g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={ORANGE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneHeat: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const heat = k(f, P(1) + 6, P(2) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ht" fill={`rgb(${255},${244 - 40 * heat},${230 - 70 * heat})`}>
        <g transform="translate(850 620)">
          <Sun f={f} r={46} />
        </g>
        <g transform="translate(400 920)">
          <Phone level={0.7} hot={heat} s={s * 1.3} />
        </g>
        <g transform="translate(790 1020) scale(1.1)">
          <Thermo v={heat} />
        </g>
        {heat > 0.3 && [0, 1, 2].map((i) => (
          <path key={i} d={`M${340 + i * 60} 640 q20 -30 0 -60 t0 -60`} stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" opacity={heat * 0.8} transform={`translate(0 ${-((f * 1.6 + i * 20) % 30)})`} />
        ))}
        <Pill x={540} y={1195} w={560} text="Litium ion tak suka panas" fill={RED} size={38} s={k(f, P(2), P(2) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneCar: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(5), 8);
  const s = useSpr(P(3), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="cr" fill="#fff6e0">
        <g transform="translate(860 620)">
          <Sun f={f} r={50} />
        </g>
        <g transform={`translate(520 1020) scale(${s})`}>
          <path d="M-330 80 V-20 Q-330 -60 -280 -70 L-170 -90 Q-120 -190 -40 -190 H100 Q180 -190 230 -90 L300 -70 Q340 -60 340 -20 V80Z" fill="#4dabf7" />
          <path d="M-130 -80 Q-90 -150 -40 -150 H0 V-80Z M30 -80 V-150 H90 Q140 -150 180 -80Z" fill="#e7f5ff" />
          <circle cx={-200} cy={90} r={62} fill={INK} />
          <circle cx={-200} cy={90} r={26} fill="#adb5bd" />
          <circle cx={210} cy={90} r={62} fill={INK} />
          <circle cx={210} cy={90} r={26} fill="#adb5bd" />
          <g transform="translate(-30 -30) scale(0.34)">
            <Phone level={0.5} hot={1} />
          </g>
        </g>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${340 + i * 110} 740 q20 -30 0 -60 t0 -60`} stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} transform={`translate(0 ${-((f * 1.4 + i * 20) % 30)})`} />
        ))}
        <Pill x={540} y={1195} w={620} text="Kereta panas = bahaya" fill={RED} size={42} s={k(f, P(4), P(4) + 14)} />
      </Panel>
    </svg>
  );
};

const ScenePillow: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(7), 8);
  const s = useSpr(P(5), 10, 140);
  const trap = k(f, P(6), P(6) + 30);
  const cross = k(f, P(5) + 14, P(5) + 26);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="pl" fill="#eef2ff">
        <g transform={`translate(540 1040) scale(${s})`}>
          <rect x={-300} y={-60} width={600} height={220} rx={90} fill="#d0bfff" stroke="#9775fa" strokeWidth={8} />
          <g transform="translate(-30 -80) rotate(-10)">
            <Phone level={0.4} hot={trap} s={0.6} />
          </g>
          <ellipse cx={-30} cy={-40} rx={100} ry={20} fill={RED} opacity={trap * 0.4} />
        </g>
        {trap > 0.1 && [0, 1, 2].map((i) => (
          <path key={i} d={`M${420 + i * 90} 860 q20 -30 0 -60 t0 -60`} stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" opacity={trap} transform={`translate(0 ${-((f * 1.4 + i * 20) % 30)})`} />
        ))}
        <g opacity={cross} transform="translate(540 940)">
          <circle r={260} fill="none" stroke={RED} strokeWidth={22} />
          <line x1={-184} y1={-184} x2={184} y2={184} stroke={RED} strokeWidth={22} strokeLinecap="round" />
        </g>
        <Pill x={540} y={1195} w={560} text="Haba terperangkap" fill={RED} size={42} s={trap} />
      </Panel>
    </svg>
  );
};

const SceneEmpty: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(7) - 2, P(8), 8);
  const s = useSpr(P(7), 10, 140);
  const drain = k(f, P(7) + 4, P(7) + 36);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="em" fill="#fff">
        <g transform="translate(540 880)">
          <Phone level={0.5 - drain * 0.48} s={s * 1.4} />
        </g>
        {drain > 0.7 && <Pill x={540} y={1195} w={500} text="Jangan 0% selalu" fill={ORANGE} size={44} s={k(f, P(7) + 26, P(7) + 38)} />}
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const charge = k(f, P(9), P(9) + 50);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#e6fcf5">
        <g transform="translate(540 860)">
          <Phone level={0.2 + charge * 0.8} s={s * 1.4} />
        </g>
        <g transform="translate(540 760)" opacity={s}>
          <path d="M16 -150 L-40 -20 H0 L-16 90 L50 -50 H8Z" fill="#ffd43b" stroke="#f08c00" strokeWidth={6} strokeLinejoin="round" transform="translate(220 -10) scale(1.1)" />
        </g>
        <Sparkle x={250} y={650} s={0.9 + Math.sin(f / 6) * 0.2} color={GREEN} />
        <Sparkle x={850} y={1100} s={0.8 + Math.cos(f / 6) * 0.2} color={ORANGE} />
        <Pill x={540} y={1195} w={460} text="Tahan lebih lama" fill={GREEN} size={44} s={charge} />
      </Panel>
    </svg>
  );
};

export const BateriVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e3f2ff 0%,#f4f9ff 55%,#fff0dc 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 223) % 1000) - 40, top: 420 + ((i * 347) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_bateri.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'impact', 0.25], [P(3), 'whoosh'], [P(4), 'pop'], [P(5), 'swipe', 0.3], [P(6), 'pop'], [P(7), 'tick'], [P(8), 'pop'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Bateri cepat rosak?', a: 0, b: P(1), size: 84, color: ORANGE},
          {text: 'Punca: haba', a: P(1), b: P(3), size: 90, color: RED},
          {text: 'Jangan tinggal dalam kereta', a: P(3), b: P(5), size: 62, color: RED},
          {text: 'Jangan cas bawah bantal', a: P(5), b: P(7), size: 70, color: RED},
          {text: 'Elak kosong 0%', a: P(7), b: P(8), size: 82, color: ORANGE},
          {text: 'Jaga bateri kau', a: P(8), b: BATERI_TOTAL + 5, size: 88, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneHeat f={f} />
      <SceneCar f={f} />
      <ScenePillow f={f} />
      <SceneEmpty f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
