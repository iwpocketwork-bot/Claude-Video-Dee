import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_menguap.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const MENGUAP_TOTAL = fr(D.duration) + 50;

const INK = '#2b2350';
const PURPLE = '#7048e8';
const BLUE = '#3a9bf0';
const ORANGE = '#ff8a00';
const PINK = '#f06595';
const GREEN = '#37b24d';

const Yawner: React.FC<{open: number; s?: number; tone?: string}> = ({open, s = 1, tone = '#f2c09a'}) => (
  <g transform={`scale(${s})`}>
    <circle r={110} fill={tone} />
    <path d="M-62 -34 Q-44 -50 -26 -34" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M26 -34 Q44 -50 62 -34" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={44} rx={22 + 22 * open} ry={8 + 44 * open} fill="#7a2e2e" />
    <ellipse cx={-80} cy={10} rx={20} ry={12} fill="#ff6b8b" opacity={0.5} />
    <ellipse cx={80} cy={10} rx={20} ry={12} fill="#ff6b8b" opacity={0.5} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const open = Math.max(0, Math.sin(f / 14));
  const q = useSpr(P(0) + 8, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 900) scale(${s * 1.6})`}><Yawner open={open} s={1} /></g>
        <g transform={`translate(850 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={PURPLE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneUnsure: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(2), 8);
  const s = useSpr(P(1), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="us" fill="#f3f0ff">
        <g transform={`translate(540 960) scale(${s * 1.3})`}><Face r={110} mood="ok" /></g>
        {[[280, 700, 70], [800, 740, 90], [330, 1130, 60], [780, 1100, 76]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 10}) scale(${s})`}>
            <circle r={r} fill={PURPLE} opacity={0.85} />
            <text y={r * 0.38} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={r * 1.2} fill="#fff">?</text>
          </g>
        ))}
        <Pill x={540} y={1195} w={620} text="Sains belum pasti" fill={PURPLE} size={44} s={k(f, P(1) + 20, P(1) + 34)} />
      </Panel>
    </svg>
  );
};

const SceneBrain: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(2) - 2, P(3), 8);
  const s = useSpr(P(2), 10, 140);
  const cool = k(f, P(2) + 20, P(2) + 70);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="br" fill="#fff">
        <g transform={`translate(440 950) scale(${s * 2.6})`}>
          <path d="M-60 10 C-90 -30 -60 -70 -20 -60 C0 -90 50 -80 60 -40 C90 -30 90 20 60 30 C50 60 10 70 -10 50 C-30 70 -60 50 -60 10Z" fill={`rgb(255,${150 + 80 * cool},${160 + 80 * cool})`} stroke="#c2255c" strokeWidth={4} />
          <path d="M-10 -50 Q0 0 -10 50 M-40 -10 Q-20 0 -30 30 M30 -40 Q20 0 40 20" stroke="#c2255c" strokeWidth={3} fill="none" />
        </g>
        <g transform="translate(850 950)">
          <rect x={-24} y={-200} width={48} height={330} rx={24} fill="#f1f3f5" stroke={INK} strokeWidth={6} />
          <circle cy={150} r={46} fill={cool > 0.5 ? BLUE : '#e03131'} stroke={INK} strokeWidth={6} />
          <rect x={-12} y={140 - 330 * (0.9 - 0.6 * cool)} width={24} height={330 * (0.9 - 0.6 * cool) + 10} rx={12} fill={cool > 0.5 ? BLUE : '#e03131'} />
        </g>
        {cool > 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 90} 700 l0 -60 M${285 + i * 90} 670 l15 -30 l15 30`} stroke={BLUE} strokeWidth={9} fill="none" strokeLinecap="round" opacity={cool} />)}
        <Pill x={540} y={1195} w={560} text="Teori: sejukkan otak" fill={BLUE} size={44} s={k(f, P(2) + 10, P(2) + 24)} />
      </Panel>
    </svg>
  );
};

const SceneTired: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(4), 8);
  const s = useSpr(P(3), 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="td" fill="#e9ecff">
        <g transform={`translate(540 960) scale(${s * 1.4})`}>
          <circle r={110} fill="#f2c09a" />
          <path d="M-62 -26 Q-44 -14 -26 -26" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M26 -26 Q44 -14 62 -26" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M-30 50 Q0 62 30 50" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {['Z', 'Z', 'Z'].map((z, i) => (
          <text key={i} x={760 + i * 50} y={760 - i * 60 - ((f * 1.2 + i * 14) % 30)} fontFamily={font} fontWeight={900} fontSize={70 - i * 10} fill={PURPLE} opacity={s}>{z}</text>
        ))}
        <Pill x={540} y={1195} w={560} text="Penat atau bosan?" fill={ORANGE} size={44} s={k(f, P(3) + 12, P(3) + 26)} />
      </Panel>
    </svg>
  );
};

const SceneContagious: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(4) - 2, P(7), 8);
  const s = useSpr(P(4), 10, 140);
  const a1 = k(f, P(4) + 6, P(4) + 24) * (1 - k(f, P(6) - 4, P(6) + 6));
  const a2 = k(f, P(6), P(6) + 18);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ct" fill="#fff">
        <g transform={`translate(300 940) scale(${s * 1.2})`}><Yawner open={Math.max(a1, (f > P(5) && f < P(6) + 20) ? 0.9 : 0)} /></g>
        <g transform={`translate(790 940) scale(${s * 1.2})`}><Yawner open={a2 * (1 - k(f, P(7) - 8, P(7)))} tone="#e8b894" /></g>
        <path d="M430 800 Q540 740 650 800" stroke={PINK} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-f * 3} opacity={a2} />
        <Pill x={540} y={1195} w={620} text="Menguap itu berjangkit!" fill={PINK} size={44} s={k(f, P(4) + 8, P(4) + 22)} />
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(7);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const open = Math.max(0, Math.sin((f - P(8)) / 12)) * k(f, P(8), P(8) + 10);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff4e0">
        <g transform={`translate(540 920) scale(${s * 1.6})`}><Yawner open={open} /></g>
        <Sparkle x={250} y={650} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
        <Sparkle x={850} y={700} s={0.8 + Math.cos(f / 6) * 0.2} color={PURPLE} />
        <Pill x={540} y={1195} w={560} text="Jangan salahkan aku" fill={ORANGE} size={44} s={k(f, P(9), P(9) + 14)} />
      </Panel>
    </svg>
  );
};

export const MenguapVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#ece8ff 0%,#f6f0ff 55%,#ffeedd 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_menguap.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'pop'], [P(3), 'pop'], [P(4), 'impact', 0.2], [P(5), 'pop'], [P(6), 'pop'], [P(7), 'tick'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={PURPLE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa kita menguap?', a: 0, b: P(1), size: 80, color: PURPLE},
          {text: 'Sains belum pasti', a: P(1), b: P(2), size: 84, color: PURPLE},
          {text: 'Teori 1: sejukkan otak', a: P(2), b: P(3), size: 74, color: BLUE},
          {text: 'Teori 2: penat / bosan', a: P(3), b: P(4), size: 76, color: ORANGE},
          {text: 'Menguap berjangkit', a: P(4), b: P(7), size: 84, color: PINK},
          {text: 'Dah menguap?', a: P(7), b: MENGUAP_TOTAL + 5, size: 90, color: ORANGE},
        ]}
      />
      <SceneHook f={f} />
      <SceneUnsure f={f} />
      <SceneBrain f={f} />
      <SceneTired f={f} />
      <SceneContagious f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={PURPLE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
