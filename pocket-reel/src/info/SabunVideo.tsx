import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_sabun.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const SABUN_TOTAL = fr(D.duration) + 50;

const INK = '#0f3a5f';
const BLUE = '#2f9bf0';
const ORANGE = '#ff8a3d';
const GREEN = '#37b24d';
const PURPLE = '#7950f2';

const Germ: React.FC<{f: number; i?: number; s?: number}> = ({f, i = 0, s = 1}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(f / 9 + i) * 8})`}>
    {Array.from({length: 8}).map((_, j) => (
      <circle key={j} cx={Math.cos((j * Math.PI) / 4) * 46} cy={Math.sin((j * Math.PI) / 4) * 46} r={10} fill="#5c940d" />
    ))}
    <circle r={38} fill="#74b816" />
    <circle cx={-12} cy={-6} r={7} fill="#fff" />
    <circle cx={12} cy={-6} r={7} fill="#fff" />
    <circle cx={-12} cy={-6} r={3} fill={INK} />
    <circle cx={12} cy={-6} r={3} fill={INK} />
    <path d="M-12 14 Q0 24 12 14" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

const Soap: React.FC<{f?: number; s?: number; head?: string; tail?: string}> = ({f = 0, s = 1, head = BLUE, tail = ORANGE}) => (
  <g transform={`scale(${s})`}>
    <path d={`M0 22 q-14 26 0 52 t0 52 ${Math.sin(f / 6) * 0}`} stroke={tail} strokeWidth={14} fill="none" strokeLinecap="round" />
    <circle r={28} fill={head} />
    <circle cx={-8} cy={-8} r={7} fill="rgba(255,255,255,.55)" />
  </g>
);

const Virus: React.FC<{f: number; s?: number; ring?: number}> = ({f, s = 1, ring = 1}) => (
  <g transform={`scale(${s}) rotate(${f * 0.6})`}>
    {Array.from({length: 12}).map((_, j) => (
      <g key={j} transform={`rotate(${j * 30})`}>
        <rect x={-5} y={-96} width={10} height={30} rx={5} fill={PURPLE} />
        <circle cy={-100} r={11} fill={PURPLE} />
      </g>
    ))}
    <circle r={68} fill="#9775fa" />
    <circle r={84} fill="none" stroke="#ffd43b" strokeWidth={14} opacity={ring} strokeDasharray={`${ring * 520} 600`} />
    <circle r={28} fill="#7950f2" />
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 4, 8);
  const s = useSpr(2, 11, 130);
  const q = useSpr(P(0) + 20, 9, 190);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 960) scale(${s})`}>
          <rect x={-170} y={-40} width={340} height={260} rx={110} fill="#f2c09a" />
          {[-135, -68, 0, 68, 135].map((x, i) => (
            <rect key={i} x={x - 30} y={-200 + Math.abs(i - 2) * 38} width={60} height={200 - Math.abs(i - 2) * 22} rx={30} fill="#f2c09a" />
          ))}
          <rect x={-100} y={200} width={200} height={170} fill="#f2c09a" />
        </g>
        {[[-90, -40], [60, -120], [-30, 60], [100, 40], [-120, 130]].map(([x, y], i) => (
          <g key={i} transform={`translate(${540 + x} ${900 + y})`} opacity={k(f, 8 + i * 4, 18 + i * 4)}>
            <Germ f={f} i={i} s={0.8} />
          </g>
        ))}
        <g transform={`translate(880 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={BLUE} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">
            ?
          </text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneWater: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(2), 8);
  const s = useSpr(P(1), 10, 150);
  const cross = k(f, P(1) + 18, P(1) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="wt" fill="#fff">
        {/* oily dirt blob */}
        <g transform={`translate(540 1000) scale(${s})`}>
          <path d="M-150 20 Q-170 -80 -60 -100 Q40 -140 120 -70 Q190 0 120 80 Q40 140 -70 110 Q-140 100 -150 20Z" fill="#8a6a2f" />
          <g transform="translate(-30 -10)">
            <Germ f={f} s={0.9} />
          </g>
        </g>
        {/* water droplets bouncing off */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((f * 0.03 + i * 0.2) % 1);
          const x = 250 + i * 150;
          const y = 520 + t * 360;
          const bounce = t > 0.9 ? (t - 0.9) * 600 : 0;
          return <path key={i} d="M0 -26 C16 -4 26 8 26 18 C26 34 14 42 0 42 C-14 42 -26 34 -26 18 C-26 8 -16 -4 0 -26Z" transform={`translate(${x + (i % 2 ? bounce : -bounce)} ${y - bounce * 0.4})`} fill={BLUE} opacity={0.9} />;
        })}
        <g opacity={cross} transform="translate(540 1000)">
          <line x1={-130} y1={-130} x2={130} y2={130} stroke="#e03131" strokeWidth={0} />
        </g>
        <Pill x={540} y={1195} w={560} text="Air tak cukup" fill="#e03131" size={44} s={cross} />
      </Panel>
    </svg>
  );
};

const SceneMolecule: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(2) - 2, P(5), 8);
  const s = useSpr(P(2), 10, 140);
  const head = k(f, P(3), P(3) + 12);
  const tail = k(f, P(4), P(4) + 12);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ml" fill="#fff">
        <g transform={`translate(540 760) scale(${s * 3})`}>
          <Soap f={f} />
        </g>
        {/* head highlight */}
        <g opacity={head}>
          <circle cx={540} cy={760} r={110} fill="none" stroke={BLUE} strokeWidth={10} strokeDasharray="14 12" />
          <Pill x={760} y={640} w={380} text="Suka air" fill={BLUE} size={40} s={head} />
          {[0, 1, 2].map((i) => (
            <path key={i} d="M0 -20 C14 -4 20 6 20 14 C20 28 10 34 0 34 C-10 34 -20 28 -20 14 C-20 6 -14 -4 0 -20Z" transform={`translate(${900 + i * 20} ${720 + i * 30})`} fill={BLUE} opacity={0.7} />
          ))}
        </g>
        {/* tail highlight */}
        <g opacity={tail}>
          <Pill x={760} y={1060} w={430} text="Suka minyak" fill={ORANGE} size={40} s={tail} />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={860 + i * 60} cy={1180 + (i % 2) * 20} rx={26} ry={16} fill="#f59f00" opacity={0.8} />
          ))}
        </g>
      </Panel>
    </svg>
  );
};

const SceneAction: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(5) - 2, P(7), 8);
  const grab = k(f, P(5), P(5) + 24);
  const flush = k(f, P(6), P(6) + 30);
  const n = 10;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ac" fill="#fff">
        <g transform={`translate(${540 + flush * 700} ${920 - flush * 100})`}>
          <path d="M-130 20 Q-150 -70 -50 -90 Q40 -120 110 -60 Q170 0 110 70 Q40 120 -60 100 Q-120 90 -130 20Z" fill="#8a6a2f" />
          <g transform="translate(-20 -8)">
            <Germ f={f} s={0.8} />
          </g>
          {Array.from({length: n}).map((_, i) => {
            const a = (i / n) * Math.PI * 2;
            const r0 = 250 - 130 * grab;
            const x = Math.cos(a) * r0;
            const y = Math.sin(a) * r0 * 0.9;
            const deg = (a * 180) / Math.PI - 90;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${deg + 180})`}>
                <g transform="scale(0.8)">
                  <Soap />
                </g>
              </g>
            );
          })}
        </g>
        {/* water flow */}
        {flush > 0 &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M${100} ${760 + i * 130} C300 ${700 + i * 130} 500 ${820 + i * 130} 980 ${760 + i * 130}`} stroke={BLUE} strokeWidth={22} strokeLinecap="round" fill="none" strokeDasharray="40 30" strokeDashoffset={-f * 6} opacity={flush * 0.8} />
          ))}
        <Pill x={540} y={1195} w={620} text={flush > 0.3 ? 'Dibilas pergi' : 'Mencengkam kuman'} fill={flush > 0.3 ? BLUE : ORANGE} size={44} s={k(f, P(5) + 10, P(5) + 22)} />
      </Panel>
    </svg>
  );
};

const SceneVirus: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(7) - 2, P(8) + 6, 8);
  const s = useSpr(P(7), 10, 140);
  const pop = k(f, P(7) + 20, P(7) + 50);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="vr" fill="#fff">
        <g transform={`translate(540 880) scale(${s * 1.7})`} opacity={1 - pop * 0.7}>
          <Virus f={f} ring={1 - pop} />
        </g>
        {Array.from({length: 6}).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          const r0 = 330 - pop * 100;
          return (
            <g key={i} transform={`translate(${540 + Math.cos(a) * r0} ${880 + Math.sin(a) * r0}) rotate(${(a * 180) / Math.PI + 90})`} opacity={k(f, P(7) + 6, P(7) + 18)}>
              <g transform="scale(0.8)">
                <Soap />
              </g>
            </g>
          );
        })}
        {pop > 0.4 && Array.from({length: 8}).map((_, i) => <Sparkle key={i} x={540 + Math.cos(i) * 190 * pop} y={880 + Math.sin(i) * 190 * pop} s={0.4} color="#ffd43b" />)}
        <Pill x={540} y={1195} w={640} text="Lapisan virus pecah" fill={PURPLE} size={44} s={pop} />
      </Panel>
    </svg>
  );
};

const SceneTimer: React.FC<{f: number}> = ({f}) => {
  const a = P(8);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const t = k(f, P(9) + 4, P(9) + 4 + 20 * 30 * 0.12);
  const R = 200;
  const C = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="tm" fill="#fff">
        <g transform={`translate(540 860) scale(${s})`}>
          <circle r={R} fill="none" stroke="#e7f5ff" strokeWidth={36} />
          <circle r={R} fill="none" stroke={GREEN} strokeWidth={36} strokeLinecap="round" strokeDasharray={`${C * t} ${C}`} transform="rotate(-90)" />
          <text y={34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={140} fill={INK}>
            {Math.round(t * 20)}
          </text>
          <text y={100} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={44} fill="#6b7a99" letterSpacing={4}>
            SAAT
          </text>
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const tt = ((f * 0.03 + i * 0.17) % 1);
          return <circle key={i} cx={300 + i * 100 + Math.sin(f / 7 + i) * 14} cy={1200 - tt * 120} r={14 + (i % 3) * 6} fill="#a5d8ff" opacity={0.9 - tt * 0.8} />;
        })}
      </Panel>
    </svg>
  );
};

export const SabunVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#dff2ff 0%,#eef8ff 55%,#e3fff4 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_sabun.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'bloop', 0.3], [P(2), 'pop'], [P(3), 'pop'], [P(4), 'pop'], [P(5), 'swipe', 0.3], [P(6), 'whoosh'], [P(7), 'impact', 0.25], [P(8), 'tick'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa perlu sabun?', a: 0, b: P(2), size: 80},
          {text: 'Molekul sabun', a: P(2), b: P(5), size: 84, color: BLUE},
          {text: 'Cengkam, lalu bilas', a: P(5), b: P(7), size: 78, color: ORANGE},
          {text: 'Virus pun pecah', a: P(7), b: P(8) + 6, size: 80, color: PURPLE},
          {text: 'Gosok 20 saat', a: P(8), b: SABUN_TOTAL + 5, size: 88, color: GREEN},
        ]}
      />
      <SceneHook f={f} />
      <SceneWater f={f} />
      <SceneMolecule f={f} />
      <SceneAction f={f} />
      <SceneVirus f={f} />
      <SceneTimer f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
