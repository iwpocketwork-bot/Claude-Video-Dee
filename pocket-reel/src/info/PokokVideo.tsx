import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_pokok.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';
import {Panel, Sun, Face, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const POKOK_TOTAL = fr(D.duration) + 50;

const INK = '#1d3b24';
const GREEN = '#3fa34d';
const BLUE = '#3a9bf0';
const ORANGE = '#ff8a00';

const Tree: React.FC<{f: number; chef?: boolean; glow?: number}> = ({f, chef, glow = 0}) => {
  const sway = Math.sin(f / 18) * 3;
  return (
    <g transform={`rotate(${sway} 540 1000)`}>
      <rect x={505} y={760} width={70} height={250} rx={18} fill="#8a5a2b" />
      <circle cx={540} cy={650} r={170} fill="#43b05a" />
      <circle cx={420} cy={730} r={115} fill="#3fa34d" />
      <circle cx={660} cy={730} r={115} fill="#3fa34d" />
      <circle cx={540} cy={560} r={110} fill="#58c46d" />
      {glow > 0 && <circle cx={540} cy={650} r={190} fill={`rgba(255,235,120,${0.35 * glow})`} />}
      {[[480, 620], [600, 590], [540, 720], [430, 700], [660, 700]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={22} ry={12} fill="#2e8a43" transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
      {chef && (
        <g transform="translate(540 470)">
          <rect x={-70} y={-10} width={140} height={46} rx={10} fill="#fff" />
          <circle cx={-52} cy={-30} r={46} fill="#fff" />
          <circle cx={0} cy={-56} r={58} fill="#fff" />
          <circle cx={52} cy={-30} r={46} fill="#fff" />
        </g>
      )}
      <g transform="translate(540 700) scale(0.9)">
        <ellipse cx={-34} cy={-8} rx={11} ry={15} fill="#1d3b24" />
        <ellipse cx={34} cy={-8} rx={11} ry={15} fill="#1d3b24" />
        <path d="M-30 26 Q0 56 30 26" stroke="#1d3b24" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

const Bubble: React.FC<{x: number; y: number; text: string; color: string; s?: number}> = ({x, y, text, color, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 2)}>
    <circle r={52} fill="#fff" stroke={color} strokeWidth={8} />
    <text y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={text.length > 2 ? 34 : 42} fill={color}>
      {text}
    </text>
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 6, 8);
  const s = useSpr(2, 12, 120);
  const q = useSpr(P(1), 9, 180);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#d8f2ff">
        <rect x={60} y={1000} width={960} height={270} fill="#8a5a2b" />
        <rect x={60} y={1000} width={960} height={40} fill="#6fbf4a" />
        <g transform={`translate(0 ${(1 - s) * 80 + 110}) `}>
          <Tree f={f} chef />
        </g>
        <g transform={`translate(860 640) scale(${q})`} opacity={q}>
          <circle r={70} fill="#fff" />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={GREEN}>
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneTree: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(10) + 4, 10);
  const banner = useSpr(P(2), 10, 160);
  const sunIn = k(f, P(3) - 6, P(3) + 12);
  const water = k(f, P(4), P(4) + 14);
  const co2 = k(f, P(5), P(5) + 14);
  const merge = k(f, P(6), P(6) + 20);
  const sugar = useSpr(P(7), 9, 170);
  const o2 = k(f, P(9) - 6, P(9) + 12);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="tr" fill="#d8f2ff">
        <rect x={60} y={1000} width={960} height={270} fill="#8a5a2b" />
        <rect x={60} y={1000} width={960} height={40} fill="#6fbf4a" />
        {/* roots */}
        <g stroke="#6d4521" strokeWidth={14} strokeLinecap="round" fill="none" opacity={water > 0 ? 1 : 0.9}>
          <path d="M540 1010 Q500 1100 380 1190" />
          <path d="M540 1010 Q580 1110 700 1200" />
          <path d="M540 1010 Q540 1130 520 1250" />
        </g>
        <g transform="translate(180 640) scale(1)" opacity={sunIn}>
          <Sun f={f} r={56} />
        </g>
        <Tree f={f} glow={merge} />
        {/* sun beams */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${240} ${660 + i * 30} L${400 + i * 20} ${700 + i * 20}`} stroke="#ffc233" strokeWidth={14} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-f * 3} opacity={sunIn * (1 - merge * 0.4)} />
        ))}
        {/* water drops rising */}
        {water > 0 &&
          [0, 1, 2, 3].map((i) => {
            const t = ((f * 0.02 + i * 0.25) % 1);
            const x = i % 2 ? 700 - t * 160 : 380 + t * 160;
            const y = i % 2 ? 1200 - t * 200 : 1190 - t * 190;
            const y2 = t < 0.5 ? y : 1000 - (t - 0.5) * 2 * 240;
            const x2 = t < 0.5 ? x : 540;
            return <path key={i} d="M0 -22 C14 -4 22 6 22 14 C22 28 12 36 0 36 C-12 36 -22 28 -22 14 C-22 6 -14 -4 0 -22Z" transform={`translate(${x2} ${y2})`} fill={BLUE} opacity={water} />;
          })}
        {/* co2 floating in */}
        {co2 > 0 &&
          [0, 1, 2].map((i) => {
            const t = ((f * 0.015 + i * 0.33) % 1);
            return <Bubble key={i} x={900 - t * 280} y={640 + i * 70 + Math.sin(f / 10 + i) * 8} text="CO₂" color="#7a7f8c" s={co2 * (1 - t * 0.25)} />;
          })}
        {/* labels */}
        <g opacity={sunIn}>
          <Pill x={230} y={800} w={330} text="Cahaya" fill={ORANGE} size={34} s={k(f, P(3), P(3) + 10)} />
        </g>
        <Pill x={300} y={1230} w={250} text="Air" fill={BLUE} size={34} s={k(f, P(4), P(4) + 10)} />
        <Pill x={860} y={780} w={290} text="Karbon dioksida" fill="#6b7280" size={30} s={k(f, P(5), P(5) + 10)} />
        {/* sugar */}
        <g transform={`translate(540 650) scale(${sugar})`} opacity={sugar}>
          <rect x={-60} y={-60} width={120} height={120} rx={26} fill="#fff6c9" stroke="#ffc233" strokeWidth={8} />
          <text y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill="#d98a00">
            GULA
          </text>
        </g>
        <Pill x={540} y={540} w={560} text="FOTOSINTESIS" fill={GREEN} size={44} s={banner} />
        {/* oxygen out */}
        {o2 > 0 &&
          [0, 1, 2].map((i) => {
            const t = ((f * 0.014 + i * 0.33) % 1);
            return <Bubble key={i} x={700 + t * 220} y={560 + i * 90 - t * 80} text="O₂" color="#2f8ae0" s={o2 * (1 - t * 0.2)} />;
          })}
        {o2 > 0 && (
          <g transform="translate(910 1130) scale(0.9)" opacity={o2}>
            <Face r={70} mood="happy" blink={f % 80 > 74} />
            <rect x={-50} y={66} width={100} height={110} rx={30} fill="#ff9f43" />
          </g>
        )}
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(10);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#d8f2ff">
        <rect x={60} y={1000} width={960} height={270} fill="#8a5a2b" />
        <rect x={60} y={1000} width={960} height={40} fill="#6fbf4a" />
        <g transform={`translate(0 ${(1 - s) * 60 + 110})`}>
          <Tree f={f} chef />
        </g>
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((f * 0.012 + i * 0.2) % 1);
          return (
            <path key={i} transform={`translate(${300 + i * 120} ${620 - t * 300}) scale(${0.9 + i * 0.05})`} d="M0 20 C-34 -6 -34 -34 -14 -34 C-4 -34 0 -26 0 -20 C0 -26 4 -34 14 -34 C34 -34 34 -6 0 20Z" fill="#ff6b8b" opacity={1 - t} />
          );
        })}
        <Sparkle x={200} y={560} s={0.9 + Math.sin(f / 6) * 0.2} color="#fff" />
        <Sparkle x={880} y={600} s={0.9 + Math.cos(f / 6) * 0.2} color="#fff" />
      </Panel>
    </svg>
  );
};

export const PokokVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e6f9e0 0%,#f6fbe0 55%,#fff1c9 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.4)'}} />
      ))}
      <Audio src={staticFile('vo/info_pokok.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'impact', 0.3], [P(3), 'shimmer', 0.25], [P(4), 'bloop', 0.3], [P(5), 'pop'], [P(6), 'whoosh'], [P(7), 'ding', 0.3], [P(9), 'pop'], [P(10), 'ding', 0.3]]} />
      <Tag label="SAINS RINGKAS" color={GREEN} />
      <Title
        ink={INK}
        items={[
          {text: 'Pokok masak sendiri?', a: 0, b: P(2), size: 80},
          {text: 'Daun: cahaya matahari', a: P(2), b: P(4), size: 68, color: ORANGE},
          {text: 'Akar: air dari tanah', a: P(4), b: P(5), size: 68, color: BLUE},
          {text: 'Daun: karbon dioksida', a: P(5), b: P(6), size: 68, color: '#6b7280'},
          {text: 'Semua jadi gula!', a: P(6), b: P(8), size: 76, color: GREEN},
          {text: 'Bonus: oksigen untuk kita', a: P(8), b: P(10), size: 66, color: '#2f8ae0'},
          {text: 'Terima kasih, pokok!', a: P(10), b: POKOK_TOTAL + 5, size: 76, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneTree f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={GREEN} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
