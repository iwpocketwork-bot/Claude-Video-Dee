import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_permintaan.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const PERMINTAAN_TOTAL = fr(D.duration) + 50;

const INK = '#2a1b4d';
const PURPLE = '#7048e8';
const RED = '#e03131';
const GREEN = '#2f9e44';
const ORANGE = '#ff8a00';
const BLUE = '#3a7bd5';

const Ticket: React.FC<{s?: number; fill?: string}> = ({s = 1, fill = PURPLE}) => (
  <g transform={`scale(${s})`}>
    <path d="M-110 -60 H110 V-20 A20 20 0 0 0 110 20 V60 H-110 V20 A20 20 0 0 0 -110 -20Z" fill={fill} />
    <line x1={50} y1={-52} x2={50} y2={52} stroke="#fff" strokeWidth={5} strokeDasharray="10 8" />
    <text x={-30} y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#fff">TIKET</text>
  </g>
);
const PriceTag: React.FC<{text: string; fill?: string}> = ({text, fill = RED}) => (
  <g>
    <rect x={-120} y={-44} width={240} height={88} rx={22} fill={fill} />
    <text y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#fff">{text}</text>
  </g>
);
const Arrow: React.FC<{up: boolean; color: string; s?: number}> = ({up, color, s = 1}) => (
  <g transform={`scale(${s}) ${up ? '' : 'scale(1 -1)'}`}>
    <path d="M0 60 V-60 M-44 -20 L0 -64 L44 -20" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Veg: React.FC<{c?: string}> = ({c = '#e8590c'}) => (
  <g>
    <path d="M0 -40 C30 -10 36 20 0 44 C-36 20 -30 -10 0 -40Z" fill={c} />
    <path d="M0 -40 L-10 -62 M0 -40 L12 -62" stroke="#5c940d" strokeWidth={8} strokeLinecap="round" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 12, 9, 200);
  const rise = k(f, 20, 80);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 900) scale(${s * 1.6}) rotate(-8)`}><Ticket /></g>
        <g transform={`translate(540 ${1130 - rise * 60}) scale(${1 + rise * 0.3})`}><PriceTag text={rise > 0.5 ? 'RM999' : 'RM99'} /></g>
        <g transform={`translate(860 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={PURPLE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneUp: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(5), 8);
  const s = useSpr(P(1), 10, 140);
  const crowd = k(f, P(2), P(2) + 20);
  const few = k(f, P(3), P(3) + 14);
  const up = k(f, P(4), P(4) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="up" fill="#f8f0ff">
        <g opacity={crowd}>
          {Array.from({length: 12}).map((_, i) => (
            <g key={i} transform={`translate(${190 + (i % 6) * 140} ${700 + Math.floor(i / 6) * 120}) scale(0.7)`}><Face r={60} mood="happy" blink={(f + i * 9) % 80 > 74} /></g>
          ))}
        </g>
        <g transform={`translate(540 ${930}) scale(${s})`} opacity={few}>
          {[0, 1].map((i) => <g key={i} transform={`translate(${(i - 0.5) * 240} 0)`}><Ticket s={0.7} /></g>)}
        </g>
        <g transform="translate(300 1060)" opacity={up}><PriceTag text="MAHAL" /></g>
        <g transform="translate(780 1050)" opacity={up}><Arrow up color={RED} s={1.1} /></g>
        <Pill x={540} y={1195} w={620} text="Ramai mahu, barang sikit" fill={RED} size={40} s={k(f, P(2) + 8, P(2) + 22)} />
      </Panel>
    </svg>
  );
};

const SceneDown: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(8), 8);
  const s = useSpr(P(5), 10, 140);
  const down = k(f, P(6), P(6) + 14);
  const veg = k(f, P(7), P(7) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="dn" fill="#ebfbee">
        {Array.from({length: 15}).map((_, i) => (
          <g key={i} transform={`translate(${200 + (i % 5) * 170} ${780 + Math.floor(i / 5) * 110}) scale(${s})`}><Veg c={['#e8590c', '#74b816', '#f08c00'][i % 3]} /></g>
        ))}
        <g transform="translate(540 1110) scale(0.7)"><Face r={60} mood="ok" /></g>
        <g transform="translate(300 640)" opacity={down}><PriceTag text="MURAH" fill={GREEN} /></g>
        <g transform="translate(780 650)" opacity={down}><Arrow up={false} color={GREEN} s={0.9} /></g>
        <Pill x={540} y={1195} w={640} text={veg > 0.4 ? 'Musim menuai: sayur murah' : 'Barang banyak, pembeli sikit'} fill={GREEN} size={38} s={k(f, P(5) + 8, P(5) + 22)} />
      </Panel>
    </svg>
  );
};

const SceneAsk: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const q1 = useSpr(P(11), 10, 160);
  const q2 = useSpr(P(12), 10, 160);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ak" fill="#fff">
        <g transform={`translate(540 760) scale(${s})`}>
          <rect x={-300} y={-70} width={600} height={140} rx={70} fill={PURPLE} />
          <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill="#fff">Harga berubah?</text>
        </g>
        <g transform={`translate(300 1010) scale(${q1})`} opacity={q1}>
          <rect x={-210} y={-90} width={420} height={180} rx={36} fill="#f3d9fa" stroke={PURPLE} strokeWidth={8} />
          <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>Ramai</text>
          <text y={46} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>yang mahu?</text>
        </g>
        <g transform={`translate(780 1010) scale(${q2})`} opacity={q2}>
          <rect x={-210} y={-90} width={420} height={180} rx={36} fill="#d0ebff" stroke={BLUE} strokeWidth={8} />
          <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>Barang</text>
          <text y={46} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>yang terhad?</text>
        </g>
        <Sparkle x={540} y={1160} s={0.8 + Math.sin(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const PermintaanVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#f1e8ff 0%,#f8f0ff 55%,#e6f7ff 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_permintaan.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'whoosh', 0.4], [P(3), 'pop'], [P(4), 'impact', 0.25], [P(5), 'pop'], [P(6), 'pop'], [P(7), 'shimmer', 0.25], [P(8), 'tick'], [P(11), 'pop'], [P(12), 'ding', 0.3]]} />
      <Tag label="EKONOMI MUDAH" color={PURPLE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa tiket mahal?', a: 0, b: P(1), size: 84, color: PURPLE},
          {text: 'Permintaan & penawaran', a: P(1), b: P(2), size: 70, color: PURPLE},
          {text: 'Ramai mahu → harga naik', a: P(2), b: P(5), size: 68, color: RED},
          {text: 'Barang banyak → harga turun', a: P(5), b: P(8), size: 62, color: GREEN},
          {text: 'Dua soalan penting', a: P(8), b: PERMINTAAN_TOTAL + 5, size: 82, color: ORANGE},
        ]}
      />
      <SceneHook f={f} />
      <SceneUp f={f} />
      <SceneDown f={f} />
      <SceneAsk f={f} />
      <Caption phrases={D.phrases} accent={PURPLE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
