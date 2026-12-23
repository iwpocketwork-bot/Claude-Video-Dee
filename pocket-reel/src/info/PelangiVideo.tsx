import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_pelangi.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Sun, Cloud, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const PELANGI_TOTAL = fr(D.duration) + 50;

const INK = '#1d2b53';
const BLUE = '#3a9bf0';
const ORANGE = '#ff8a00';
const PURPLE = '#7048e8';
const RED = '#e03131';
const GREEN = '#37b24d';
const BANDS = ['#e03131', '#ff922b', '#fcc419', '#51cf66', '#339af0', '#4c6ef5', '#9c36b5'];

const Drop: React.FC<{r?: number; op?: number}> = ({r = 1, op = 1}) => (
  <g transform={`scale(${r})`} opacity={op}>
    <path d="M0 -60 C34 -14 52 12 52 34 C52 62 28 80 0 80 C-28 80 -52 62 -52 34 C-52 12 -34 -14 0 -60Z" fill="#a5d8ff" stroke={BLUE} strokeWidth={5} />
    <ellipse cx={-16} cy={30} rx={10} ry={18} fill="rgba(255,255,255,.65)" />
  </g>
);

const Rainbow: React.FC<{cx: number; cy: number; r: number; w: number; grow: number}> = ({cx, cy, r, w, grow}) => (
  <g>
    {BANDS.map((c, i) => {
      const rr = r - i * w;
      const len = Math.PI * rr;
      return <path key={i} d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" stroke={c} strokeWidth={w + 1} strokeDasharray={`${len * grow} ${len + 10}`} />;
    })}
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 14, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#dbe9f6">
        <g transform={`translate(540 760) scale(${s * 1.5})`}>
          <Cloud fill="#b8c7d9" />
        </g>
        {Array.from({length: 14}).map((_, i) => {
          const t = ((f * 0.025 + i * 0.137) % 1);
          return <line key={i} x1={160 + i * 60} y1={820 + t * 380} x2={150 + i * 60} y2={850 + t * 380} stroke={BLUE} strokeWidth={8} strokeLinecap="round" opacity={0.8} />;
        })}
        <g transform={`translate(840 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={PURPLE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const ScenePrism: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(3), 8);
  const s = useSpr(P(1), 10, 140);
  const split = k(f, P(2), P(2) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="pr" fill="#1b2340">
        <g transform="translate(200 640)">
          <Sun f={f} r={46} />
        </g>
        <line x1={250} y1={700} x2={470} y2={900} stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={s} />
        <g transform="translate(540 900)">
          <path d="M-90 100 L0 -100 L90 100Z" fill="rgba(200,230,255,.35)" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
        </g>
        {BANDS.map((c, i) => (
          <line key={i} x1={600} y1={900} x2={600 + 380 * split} y2={850 + i * 26 + split * 20 + (i - 3) * 30 * split} stroke={c} strokeWidth={18} strokeLinecap="round" opacity={split} />
        ))}
        <Pill x={540} y={1195} w={620} text="Putih = campuran warna" fill={PURPLE} size={42} s={split} />
      </Panel>
    </svg>
  );
};

const SceneDrop: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(3) - 2, P(5), 8);
  const s = useSpr(P(3), 10, 140);
  const enter = k(f, P(3) + 8, P(3) + 24);
  const bend = k(f, P(4), P(4) + 24);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="dr" fill="#fff">
        <g transform={`translate(560 930) scale(${s * 3})`}>
          <Drop />
        </g>
        <line x1={100} y1={800} x2={420 * enter + 100 - (enter < 1 ? 0 : 0)} y2={800 + 130 * enter} stroke="#ffd43b" strokeWidth={22} strokeLinecap="round" />
        {BANDS.map((c, i) => (
          <line key={i} x1={600} y1={1010} x2={600 - 440 * bend} y2={1010 + 70 * bend + i * 22 * bend} stroke={c} strokeWidth={14} strokeLinecap="round" opacity={bend} />
        ))}
        <Pill x={540} y={1195} w={640} text="Dibengkok & dipecahkan" fill={BLUE} size={40} s={k(f, P(4), P(4) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneOrder: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(8), 8);
  const s = useSpr(P(5), 10, 140);
  const red = k(f, P(5), P(5) + 16);
  const vio = k(f, P(6), P(6) + 16);
  const arc = k(f, P(5), P(5) + 60);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="od" fill="#fff">
        <g transform={`translate(540 960) scale(${s})`}>
          <Rainbow cx={0} cy={140} r={420} w={44} grow={arc} />
        </g>
        <g opacity={red}>
          <Pill x={300} y={640} w={380} text="Merah: sedikit" fill={RED} size={38} s={red} />
        </g>
        <g opacity={vio}>
          <Pill x={780} y={640} w={380} text="Ungu: banyak" fill={PURPLE} size={38} s={vio} />
        </g>
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const arc = k(f, P(9) + 4, P(9) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#eaf4ff">
        <g transform="translate(160 640)">
          <Sun f={f} r={42} />
        </g>
        <g transform="translate(540 1120)">
          <Rainbow cx={0} cy={0} r={360} w={38} grow={arc} />
        </g>
        <g transform={`translate(300 1150) scale(${s * 0.9})`}>
          <Face r={64} mood="happy" />
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((f * 0.025 + i * 0.17) % 1);
          return <line key={i} x1={640 + i * 60} y1={760 + t * 330} x2={632 + i * 60} y2={788 + t * 330} stroke={BLUE} strokeWidth={8} strokeLinecap="round" opacity={0.8} />;
        })}
        <Pill x={300} y={1000} w={400} text="Matahari di belakang" fill={ORANGE} size={30} s={k(f, P(9) + 4, P(9) + 18)} />
        <Pill x={800} y={720} w={280} text="Hujan di depan" fill={BLUE} size={34} s={k(f, P(10), P(10) + 14)} />
        <Sparkle x={860} y={1000} s={0.8 + Math.sin(f / 6) * 0.2} color="#fcc419" />
      </Panel>
    </svg>
  );
};

export const PelangiVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e6f1ff 0%,#f3eaff 55%,#fff0e0 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_pelangi.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'shimmer', 0.3], [P(3), 'whoosh'], [P(4), 'pop'], [P(5), 'pop'], [P(6), 'pop'], [P(7), 'shimmer', 0.3], [P(8), 'tick'], [P(9), 'pop'], [P(10), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={PURPLE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa ada pelangi?', a: 0, b: P(1), size: 84, color: PURPLE},
          {text: 'Cahaya putih = banyak warna', a: P(1), b: P(3), size: 62, color: PURPLE},
          {text: 'Titisan hujan pecahkan cahaya', a: P(3), b: P(5), size: 60, color: BLUE},
          {text: 'Merah sedikit, ungu banyak', a: P(5), b: P(8), size: 64, color: RED},
          {text: 'Matahari di belakang kau', a: P(8), b: PELANGI_TOTAL + 5, size: 68, color: ORANGE},
        ]}
      />
      <SceneHook f={f} />
      <ScenePrism f={f} />
      <SceneDrop f={f} />
      <SceneOrder f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={PURPLE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
