import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_kompaun.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const KOMPAUN_TOTAL = fr(D.duration) + 50;

const INK = '#12372a';
const GREEN = '#2f9e44';
const GOLD = '#fcc419';
const ORANGE = '#ff8a00';
const BLUE = '#3a7bd5';

const Coin: React.FC<{r?: number}> = ({r = 40}) => (
  <g>
    <circle r={r} fill={GOLD} stroke="#f08c00" strokeWidth={r / 9} />
    <text y={r * 0.3} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={r * 0.9} fill="#b25e00">$</text>
  </g>
);

const Sprout: React.FC<{g: number}> = ({g}) => (
  <g>
    <rect x={-6} y={-g * 150} width={12} height={g * 150} rx={6} fill="#5c940d" />
    <ellipse cx={-34 * g} cy={-g * 130} rx={40 * g} ry={22 * g} fill={GREEN} transform={`rotate(-25 ${-34 * g} ${-g * 130})`} />
    <ellipse cx={34 * g} cy={-g * 160} rx={44 * g} ry={24 * g} fill="#51cf66" transform={`rotate(25 ${34 * g} ${-g * 160})`} />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const g = k(f, 10, 80);
  const q = useSpr(P(0) + 12, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 1150) scale(${s * 1.8})`}>
          <ellipse rx={100} ry={26} fill="#a47148" />
          <Sprout g={0.3 + g * 0.7} />
        </g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={GREEN} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneSnow: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(4), 8);
  const s = useSpr(P(1), 10, 140);
  const prof = k(f, P(2), P(2) + 20);
  const prof2 = k(f, P(3), P(3) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sn" fill="#f4fce3">
        <g transform={`translate(300 960) scale(${s * 2})`}><Coin /></g>
        <g transform={`translate(560 880)`} opacity={prof}>
          <path d="M-60 0 H40 M20 -24 L44 0 L20 24" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(740 1010)" opacity={prof}>
          <g transform="scale(1.5)"><Coin /></g>
          <g transform="translate(110 -50) scale(0.8)"><Coin /></g>
          <text x={120} y={120} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={GREEN}>+ untung</text>
        </g>
        <g transform="translate(740 800)" opacity={prof2}>
          <g transform="scale(0.8)"><Coin /></g>
          <path d="M-30 80 Q0 120 40 80" stroke={ORANGE} strokeWidth={10} fill="none" strokeLinecap="round" />
          <text y={160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={ORANGE}>untung atas untung</text>
        </g>
        <Pill x={540} y={1195} w={620} text="Untung beranak untung" fill={GREEN} size={42} s={prof2} />
      </Panel>
    </svg>
  );
};

const SceneGrowth: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(4) - 2, P(7), 8);
  const s = useSpr(P(4), 10, 140);
  const t = k(f, P(5), P(5) + 110);
  const yrs = Math.round(30 * t);
  const val = Math.round(1000 * Math.pow(1.1, yrs));
  const bars = 15;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="gw" fill="#fff">
        <text x={540} y={640} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={34} fill="#868e96">Contoh: RM1,000 • 10% setahun</text>
        {Array.from({length: bars}).map((_, i) => {
          const y = (i + 1) * 2;
          const v = 1000 * Math.pow(1.1, y);
          const h = Math.min(1, v / 17500) * 380 * s;
          const show = k(f, P(5) + i * 6, P(5) + i * 6 + 14);
          return <rect key={i} x={140 + i * 52} y={1100 - h * show} width={38} height={h * show} rx={8} fill={i > 10 ? GREEN : '#8ce99a'} />;
        })}
        <text x={540} y={1150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={INK}>{`Tahun ke-${yrs}`}</text>
        <text x={540} y={780} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill={GREEN}>{`RM${val.toLocaleString('en-US')}`}</text>
        <Pill x={540} y={1195} w={560} text="Tanpa tambah satu sen" fill={ORANGE} size={36} s={k(f, P(6), P(6) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneTime: React.FC<{f: number}> = ({f}) => {
  const a = P(7);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const g = k(f, P(8), P(10) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="tm" fill="#ebfbee">
        <g transform={`translate(340 900) scale(${s})`}>
          <circle r={160} fill="#fff" stroke={INK} strokeWidth={14} />
          <line x1={0} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 4})`} />
          <line x1={0} y1={0} x2={0} y2={-80} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 0.33})`} />
          <circle r={12} fill={INK} />
        </g>
        <g transform={`translate(780 1130) scale(${s * 1.6})`}>
          <ellipse rx={90} ry={22} fill="#a47148" />
          <Sprout g={0.3 + g * 0.7} />
        </g>
        <Sparkle x={820} y={720} s={0.9 + Math.sin(f / 6) * 0.2} color={GOLD} />
        <Pill x={540} y={1195} w={560} text="Mula awal, walaupun sikit" fill={GREEN} size={40} s={k(f, P(9), P(9) + 14)} />
      </Panel>
    </svg>
  );
};

export const KompaunVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e9fbe4 0%,#f2fbe9 55%,#fff6d9 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_kompaun.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'pop'], [P(3), 'shimmer', 0.3], [P(4), 'whoosh'], [P(5), 'tick'], [P(6), 'impact', 0.25], [P(7), 'pop'], [P(9), 'ding', 0.3]]} />
      <Tag label="EKONOMI MUDAH" color={GREEN} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa mula awal?', a: 0, b: P(1), size: 86, color: GREEN},
          {text: 'Faedah kompaun', a: P(1), b: P(4), size: 88, color: GREEN},
          {text: 'RM1,000 jadi RM17k+', a: P(4), b: P(7), size: 80, color: ORANGE},
          {text: 'Masa kawan terbaik', a: P(7), b: KOMPAUN_TOTAL + 5, size: 82, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneSnow f={f} />
      <SceneGrowth f={f} />
      <SceneTime f={f} />
      <Caption phrases={D.phrases} accent={GREEN} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
