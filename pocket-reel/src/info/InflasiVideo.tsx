import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_inflasi.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const INFLASI_TOTAL = fr(D.duration) + 50;

const INK = '#1a2b3c';
const GREEN = '#2f9e44';
const RED = '#e03131';
const ORANGE = '#ff8a00';
const BLUE = '#3a7bd5';
const GOLD = '#fcc419';

const Coin: React.FC<{label?: string; s?: number; op?: number}> = ({label = 'RM1', s = 1, op = 1}) => (
  <g transform={`scale(${s})`} opacity={op}>
    <circle r={90} fill={GOLD} stroke="#f08c00" strokeWidth={10} />
    <circle r={68} fill="none" stroke="#f08c00" strokeWidth={5} strokeDasharray="10 8" />
    <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={58} fill="#b25e00">{label}</text>
  </g>
);

const Tagp: React.FC<{text: string; s?: number; fill?: string}> = ({text, s = 1, fill = RED}) => (
  <g transform={`scale(${s})`}>
    <path d="M-110 -50 H70 L120 0 L70 50 H-110 Q-130 50 -130 30 V-30 Q-130 -50 -110 -50Z" fill={fill} />
    <circle cx={90} cy={0} r={9} fill="#fff" />
    <text x={-10} y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill="#fff">{text}</text>
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const shrink = k(f, 30, 70);
  const q = useSpr(P(0) + 10, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 930) scale(${s * 1.8 - shrink * 0.5})`}><Coin /></g>
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={ORANGE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneDef: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const up = k(f, P(2), P(2) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="df" fill="#fff5f5">
        <g transform={`translate(300 ${1000 - up * 40}) scale(${s})`}><Tagp text="RM2" /></g>
        <g transform={`translate(780 ${1040 - up * 120}) scale(${s})`}><Tagp text={up > 0.5 ? 'RM3' : 'RM2'} /></g>
        <g transform={`translate(540 ${1120 - up * 200}) scale(${s * 1.2})`}><Tagp text={up > 0.5 ? 'RM8' : 'RM6'} /></g>
        <path d="M200 720 L880 720" stroke="none" />
        <g transform="translate(540 760)" opacity={up}>
          <path d="M0 60 V-60 M-40 -20 L0 -60 L40 -20" stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Pill x={540} y={1195} w={560} text="Harga naik = inflasi" fill={RED} size={44} s={k(f, P(2), P(2) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneExample: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(6), 8);
  const s = useSpr(P(3), 10, 140);
  const t = k(f, P(4), P(5) + 60);
  const price = Math.round(100 + 34 * t);
  const yrs = Math.round(10 * t);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ex" fill="#fff">
        <g transform={`translate(300 940) scale(${s * 1.4})`}><Tagp text="RM100" fill={BLUE} /></g>
        <g transform="translate(540 940)">
          <path d="M-40 0 H40 M20 -24 L44 0 L20 24" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={s} />
        </g>
        <g transform={`translate(790 ${940 - t * 20}) scale(${s * (1.4 + t * 0.35)})`}><Tagp text={`RM${price}`} fill={RED} /></g>
        <rect x={160} y={1100} width={760} height={26} rx={13} fill="#e9ecef" />
        <rect x={160} y={1100} width={760 * t} height={26} rx={13} fill={ORANGE} />
        <text x={540} y={1180} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={INK}>{`Tahun ke-${yrs} (3% setahun)`}</text>
        <text x={540} y={700} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={36} fill="#868e96">Contoh sahaja</text>
      </Panel>
    </svg>
  );
};

const SceneValue: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(6) - 2, P(8), 8);
  const s = useSpr(P(6), 10, 140);
  const shrink = k(f, P(7), P(7) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="vl" fill="#fff">
        <g transform={`translate(300 930) scale(${s * 1.4})`}><Coin label="RM100" s={1} /></g>
        <g transform="translate(540 930)"><text textAnchor="middle" y={20} fontFamily={font} fontWeight={900} fontSize={80} fill={INK}>=</text></g>
        {/* basket with items vanishing */}
        <g transform="translate(790 960)">
          <path d="M-120 -20 H120 L90 120 H-90Z" fill="#e8b378" stroke="#b9772d" strokeWidth={8} />
          <path d="M-90 -20 Q0 -140 90 -20" stroke="#b9772d" strokeWidth={10} fill="none" />
          {[[-50, -60], [10, -80], [60, -50]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={32 - shrink * 28 * (i === 2 ? 1 : i === 1 ? 0.6 : 0.2)} fill={['#e8590c', '#74b816', '#ffd43b'][i]} />
          ))}
        </g>
        <Pill x={540} y={1195} w={620} text="Nilai duit merosot" fill={RED} size={44} s={shrink} />
      </Panel>
    </svg>
  );
};

const SceneSleep: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const fade = k(f, P(9), P(9) + 80);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sl" fill="#eef3ff">
        <g transform={`translate(540 960) scale(${s * 1.7})`} opacity={1 - fade * 0.45}>
          <ellipse rx={130} ry={100} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={7} />
          <rect x={-28} y={-112} width={56} height={14} rx={7} fill="#c92a2a" />
          <circle cx={-50} cy={-20} r={5} fill={INK} />
          <path d="M-70 -20 Q-50 -10 -30 -20" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={130} cy={0} r={10} fill="#c92a2a" />
          <rect x={-90} y={80} width={30} height={50} rx={10} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={6} />
          <rect x={60} y={80} width={30} height={50} rx={10} fill="#ffa8a8" stroke="#c92a2a" strokeWidth={6} />
        </g>
        {['Z', 'Z', 'Z'].map((z, i) => (
          <text key={i} x={760 + i * 50} y={720 - i * 60 - ((f * 1.2 + i * 14) % 30)} fontFamily={font} fontWeight={900} fontSize={70 - i * 10} fill={BLUE} opacity={s}>{z}</text>
        ))}
        <Pill x={540} y={1195} w={640} text="Duit tidur = nilai hilang" fill={BLUE} size={42} s={k(f, P(9), P(9) + 14)} />
        <Sparkle x={250} y={680} s={0.8 + Math.sin(f / 6) * 0.2} color={GOLD} />
      </Panel>
    </svg>
  );
};

export const InflasiVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff1e0 0%,#ffeee4 55%,#ffe0e0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.45)'}} />
      ))}
      <Audio src={staticFile('vo/info_inflasi.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'tick'], [P(5), 'whoosh'], [P(6), 'pop'], [P(7), 'impact', 0.25], [P(8), 'pop'], [P(9), 'ding', 0.3]]} />
      <Tag label="EKONOMI MUDAH" color={ORANGE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa duit makin kurang?', a: 0, b: P(1), size: 72, color: ORANGE},
          {text: 'Inflasi = harga naik', a: P(1), b: P(3), size: 80, color: RED},
          {text: 'RM100 → RM134', a: P(3), b: P(6), size: 90, color: RED},
          {text: 'Nilai duit merosot', a: P(6), b: P(8), size: 82, color: RED},
          {text: 'Jangan biar duit tidur', a: P(8), b: INFLASI_TOTAL + 5, size: 78, color: BLUE},
        ]}
      />
      <SceneHook f={f} />
      <SceneDef f={f} />
      <SceneExample f={f} />
      <SceneValue f={f} />
      <SceneSleep f={f} />
      <Caption phrases={D.phrases} accent={ORANGE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
