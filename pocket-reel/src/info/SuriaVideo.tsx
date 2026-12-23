import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_suria.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Sun, Cloud, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const SURIA_TOTAL = fr(D.duration) + 50;

const INK = '#3a2210';
const ORANGE = '#ff8a00';
const PURPLE = '#7048e8';
const RED = '#e03131';
const BLUE = '#3a9bf0';
const GREEN = '#37b24d';

const UvRays: React.FC<{f: number; x1: number; y1: number; x2: number; y2: number; n?: number; op?: number}> = ({f, x1, y1, x2, y2, n = 4, op = 1}) => (
  <g opacity={op}>
    {Array.from({length: n}).map((_, i) => {
      const off = (i - (n - 1) / 2) * 60;
      return <path key={i} d={`M${x1 + off} ${y1} L${x2 + off * 0.8} ${y2}`} stroke={PURPLE} strokeWidth={12} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-f * 4} />;
    })}
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const burn = k(f, 30, 70);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#dbe4ee">
        <g transform="translate(540 620)">
          <circle r={150} fill="rgba(255,200,60,.55)" />
        </g>
        <g transform={`translate(540 680) scale(${s * 1.7})`}>
          <Cloud fill="#c9d3df" />
        </g>
        <g transform={`translate(540 1050) scale(${s})`}>
          <rect x={-120} y={-80} width={240} height={330} rx={110} fill={`rgb(${242 - 10 * burn},${192 - 90 * burn},${154 - 100 * burn})`} />
          <rect x={-90} y={230} width={180} height={140} fill="#f2c09a" opacity={0} />
        </g>
        {burn > 0.2 && (
          <g transform="translate(860 960)" opacity={burn}>
            <Pill x={0} y={0} w={300} text="Terbakar!" fill={RED} size={42} s={burn} />
          </g>
        )}
      </Panel>
    </svg>
  );
};

const SceneUv: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const a = k(f, P(1), P(1) + 14);
  const eye = k(f, P(1) + 12, P(1) + 24);
  const cloud = useSpr(P(2) - 4, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="uv" fill="#fff">
        <g transform="translate(540 590)">
          <Sun f={f} r={50} />
        </g>
        <UvRays f={f} x1={540} y1={700} x2={540} y2={1180} n={5} op={a * 0.95} />
        {/* eye crossed */}
        <g transform="translate(250 880)" opacity={eye}>
          <ellipse rx={80} ry={52} fill="#fff" stroke={INK} strokeWidth={10} />
          <circle r={26} fill={BLUE} />
          <line x1={-100} y1={-70} x2={100} y2={70} stroke={RED} strokeWidth={14} strokeLinecap="round" />
        </g>
        <Pill x={250} y={1040} w={360} text="Tak nampak" fill={PURPLE} size={36} s={eye} />
        <g transform={`translate(540 ${900 - (1 - cloud) * 80}) scale(${cloud * 1.1})`} opacity={cloud * 0.95}>
          <Cloud fill="#e9ecef" />
        </g>
        <g transform="translate(540 1230)" opacity={a}>
          <rect x={-200} y={-30} width={400} height={80} rx={40} fill="#f2c09a" />
        </g>
        <Pill x={830} y={760} w={260} text="UV" fill={PURPLE} size={46} s={a} />
      </Panel>
    </svg>
  );
};

const SceneSkin: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(5), 8);
  const hit = k(f, P(3), P(3) + 20);
  const dmg = k(f, P(3) + 14, P(3) + 40);
  const age = k(f, P(4), P(4) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sk" fill="#fff">
        {/* skin layers */}
        <rect x={120} y={900} width={840} height={120} rx={20} fill="#f6c9a8" />
        <rect x={120} y={1020} width={840} height={200} rx={20} fill="#e8a27c" />
        {Array.from({length: 7}).map((_, i) => (
          <g key={i}>
            <circle cx={190 + i * 115} cy={960} r={34} fill={dmg > 0.5 && i % 2 === 0 ? '#e03131' : '#ffd8b8'} stroke="#d9895a" strokeWidth={5} />
            {dmg > 0.5 && i % 2 === 0 && <path d={`M${170 + i * 115} 945 L${210 + i * 115} 975`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
          </g>
        ))}
        <UvRays f={f} x1={540} y1={560} x2={540} y2={900} n={6} op={hit} />
        <g transform="translate(260 660)">
          <g transform="scale(1.1)">
            <Face r={110} mood={age > 0.5 ? 'ok' : 'happy'} skin="#f2c09a" />
          </g>
          {age > 0 && (
            <g opacity={age} stroke="#c58a62" strokeWidth={6} strokeLinecap="round" fill="none">
              <path d="M-70 -70 Q-40 -80 -10 -70" />
              <path d="M10 -70 Q40 -80 70 -70" />
              <path d="M-50 -48 Q-30 -54 -10 -48" />
              <path d="M-60 40 Q-70 60 -64 76" />
              <path d="M60 40 Q70 60 64 76" />
            </g>
          )}
        </g>
        <Pill x={780} y={720} w={420} text={age > 0.3 ? 'Cepat tua' : 'Sel rosak'} fill={age > 0.3 ? ORANGE : RED} size={42} s={k(f, P(3) + 18, P(3) + 30)} />
      </Panel>
    </svg>
  );
};

const SceneScreen: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(8), 8);
  const s = useSpr(P(5), 10, 140);
  const shield = k(f, P(6), P(6) + 20);
  const lvl = k(f, P(7), P(7) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sc" fill="#fff">
        <g transform={`translate(320 960) scale(${s * 1.5})`}>
          <rect x={-70} y={-130} width={140} height={250} rx={34} fill="#ffd43b" />
          <rect x={-40} y={-170} width={80} height={50} rx={14} fill="#f08c00" />
          <rect x={-52} y={-60} width={104} height={120} rx={20} fill="#fff" />
          <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={lvl > 0.1 ? 54 : 40} fill={ORANGE}>
            {lvl > 0.1 ? '30+' : 'SPF'}
          </text>
        </g>
        {/* skin + shield */}
        <rect x={560} y={1180} width={400} height={80} rx={30} fill="#f2c09a" />
        <rect x={560} y={1150} width={400} height={30} rx={14} fill="rgba(255,255,255,.7)" opacity={shield} />
        <UvRays f={f} x1={760} y1={600} x2={760} y2={1130} n={3} op={0.9} />
        {shield > 0 &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M${700 + i * 60} 1130 L${640 + i * 40 - 60} ${1000 - shield * 60}`} stroke={PURPLE} strokeWidth={10} strokeLinecap="round" opacity={shield * 0.7} strokeDasharray="14 12" />
          ))}
        <g transform="translate(760 1050)" opacity={shield}>
          <path d="M0 -60 L55 -40 V8 Q55 48 0 70 Q-55 48 -55 8 V-40Z" fill={GREEN} stroke="#fff" strokeWidth={6} />
        </g>
      </Panel>
    </svg>
  );
};

const SceneClock: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(8) - 2, P(9), 8);
  const s = useSpr(P(8), 10, 140);
  const sweep = k(f, P(8) + 6, P(8) + 50);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ck" fill="#fff">
        <g transform={`translate(540 860) scale(${s})`}>
          <circle r={200} fill="#fff" stroke={INK} strokeWidth={16} />
          <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${sweep * 720})`} />
          <line x1={0} y1={0} x2={0} y2={-100} stroke={INK} strokeWidth={18} strokeLinecap="round" transform={`rotate(${sweep * 60})`} />
          <circle r={14} fill={INK} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={0} y1={-178} x2={0} y2={-160} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />
          ))}
          <path d="M-250 -60 A260 260 0 0 1 -150 -220" stroke={ORANGE} strokeWidth={16} fill="none" strokeLinecap="round" transform={`rotate(${f * 4})`} opacity={0.0} />
        </g>
        <g transform={`translate(540 860)`}>
          <circle r={250} fill="none" stroke={ORANGE} strokeWidth={14} strokeDasharray="30 22" strokeLinecap="round" transform={`rotate(${f * 2})`} opacity={s} />
        </g>
        <Pill x={540} y={1195} w={520} text="Sapu setiap 2 jam" fill={ORANGE} size={46} s={k(f, P(8) + 8, P(8) + 22)} />
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(9);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff4e0">
        <g transform="translate(540 860)">
          <circle r={260 + Math.sin(f / 8) * 12} fill="rgba(255,200,60,.3)" />
        </g>
        <g transform={`translate(540 860) scale(${s * 1.6})`}>
          <Face r={110} mood="happy" blink={f % 80 > 74} />
        </g>
        <Sparkle x={260} y={620} s={0.9 + Math.sin(f / 6) * 0.2} color={ORANGE} />
        <Sparkle x={860} y={680} s={0.9 + Math.cos(f / 6) * 0.2} color="#fcc419" />
        <Sparkle x={820} y={1150} s={0.7 + Math.sin(f / 5) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const SuriaVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e8f4ff 0%,#fff4d6 55%,#ffe3b0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.45)'}} />
      ))}
      <Audio src={staticFile('vo/info_suria.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'shimmer', 0.25], [P(2), 'whoosh'], [P(3), 'impact', 0.3], [P(4), 'pop'], [P(5), 'whoosh'], [P(6), 'pop'], [P(7), 'ding', 0.3], [P(8), 'tick'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Mendung pun terbakar?', a: 0, b: P(1), size: 70, color: RED},
          {text: 'UV tak nampak', a: P(1), b: P(3), size: 84, color: PURPLE},
          {text: 'UV rosakkan kulit', a: P(3), b: P(5), size: 78, color: RED},
          {text: 'Pakai pelindung matahari', a: P(5), b: P(8), size: 64, color: ORANGE},
          {text: 'Ulang tiap 2 jam', a: P(8), b: P(9), size: 78, color: ORANGE},
          {text: 'Kulit sihat!', a: P(9), b: SURIA_TOTAL + 5, size: 92, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneUv f={f} />
      <SceneSkin f={f} />
      <SceneScreen f={f} />
      <SceneClock f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
