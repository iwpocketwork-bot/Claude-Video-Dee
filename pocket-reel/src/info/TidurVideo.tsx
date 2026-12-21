import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_tidur.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const TIDUR_TOTAL = fr(D.duration) + 50;

const INK = '#17194a';
const WHITE = '#ffffff';
const YELLOW = '#ffd166';
const CYAN = '#4cc9f0';
const PINK = '#ff7096';
const LIME = '#b5e48c';
const PURPLE = '#9d8cff';

const Card: React.FC<{id: string; y?: number; h?: number; children: React.ReactNode}> = ({id, y = 470, h = 800, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={60} y={y} width={960} height={h} rx={60} />
    </clipPath>
    <rect x={60} y={y} width={960} height={h} rx={60} fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.18)" strokeWidth={3} />
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

const Moon: React.FC = () => (
  <g>
    <circle r={70} fill={YELLOW} />
    <circle cx={30} cy={-18} r={62} fill="#232b6b" />
  </g>
);

const Zzz: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const t = ((f * 0.8 + i * 30) % 90) / 90;
      return (
        <text key={i} x={x + i * 34 + t * 40} y={y - t * 120 - i * 20} fontFamily={font} fontWeight={900} fontSize={44 + i * 14} fill={WHITE} opacity={1 - t}>
          z
        </text>
      );
    })}
  </g>
);

// 1 hook
const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 2, 8);
  const s = useSpr(2, 12, 120);
  const clock = k(f, 6, P(1));
  const hours = Math.round(8 * clock);
  const gearsOn = k(f, P(1), P(1) + 16);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="hk">
        {Array.from({length: 22}).map((_, i) => (
          <circle key={i} cx={100 + ((i * 131) % 880)} cy={500 + ((i * 67) % 300)} r={3 + (i % 3)} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 14 + i))} />
        ))}
        <g transform="translate(830 620)">
          <Moon />
        </g>
        {/* bed */}
        <g transform={`translate(540 1050) scale(${s})`}>
          <rect x={-380} y={30} width={760} height={80} rx={26} fill="#5b4ccf" />
          <rect x={-380} y={110} width={40} height={90} fill="#3d2fa3" />
          <rect x={340} y={110} width={40} height={90} fill="#3d2fa3" />
          <rect x={-380} y={-50} width={110} height={90} rx={30} fill="#fff" />
          <circle cx={-250} cy={-12} r={60} fill="#f2c09a" />
          <path d="M-278 -14 q10 12 22 0 M-232 -14 q10 12 22 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M-250 18 q8 8 16 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-210 -50 Q-130 -10 380 -10 V70 H-190 Q-170 20 -210 -50 Z" fill="#7fb7ff" />
          <Zzz f={f} x={-140} y={-80} />
        </g>
        {/* clock */}
        <g transform="translate(220 640)">
          <circle r={96} fill="#fff" opacity={clock > 0 ? 1 : 0} />
          <circle r={96} fill="none" stroke={CYAN} strokeWidth={14} />
          <line x1={0} y1={0} x2={0} y2={-66} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${clock * 360 * 2})`} />
          <line x1={0} y1={0} x2={0} y2={-44} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${clock * 240})`} />
        </g>
        <text x={220} y={800} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill={WHITE}>
          {hours} jam
        </text>
        {/* gears = body working */}
        <g transform={`translate(780 1180) scale(${gearsOn})`} opacity={gearsOn}>
          {[[0, 0, 70, 1], [100, -70, 46, -1]].map(([x, y, r, d], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(d as number) * f * 3})`}>
              {Array.from({length: 8}).map((_, j) => (
                <rect key={j} x={-(r as number) * 0.18} y={-(r as number) * 1.25} width={(r as number) * 0.36} height={(r as number) * 0.5} rx={5} fill={PINK} transform={`rotate(${j * 45})`} />
              ))}
              <circle r={r as number} fill={PINK} />
              <circle r={(r as number) * 0.4} fill="#232b6b" />
            </g>
          ))}
        </g>
      </Card>
    </svg>
  );
};

// 2 brain
const SceneBrain: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(4) + 2, 8);
  const s = useSpr(P(2), 11, 140);
  const t = k(f, P(3), P(3) + 50);
  const files = [CYAN, LIME, YELLOW];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="br">
        <g transform={`translate(540 800) scale(${s * 1.05})`}>
          <path d="M-190 40 C-260 -40 -230 -170 -130 -190 C-100 -250 20 -260 60 -200 C150 -230 250 -160 220 -70 C280 -20 250 90 170 100 C150 170 40 190 0 140 C-60 190 -170 160 -190 40Z" fill={PINK} />
          <path d="M-100 -120 Q-40 -80 -80 -20 M20 -170 Q60 -100 10 -50 M110 -100 Q140 -40 90 10 M-40 60 Q20 20 80 70" stroke="#d9507a" strokeWidth={12} fill="none" strokeLinecap="round" />
          <circle r={250} fill="none" stroke={PURPLE} strokeWidth={8} strokeDasharray="12 18" opacity={0.6} transform={`rotate(${f})`} />
        </g>
        {/* memory dots flow into folders */}
        {files.map((c, i) => {
          const x = 250 + i * 290;
          const p = Math.max(0, Math.min(1, t * 1.6 - i * 0.2));
          return (
            <g key={i}>
              <rect x={x - 80} y={1090} width={160} height={110} rx={20} fill={c} opacity={0.95} />
              <rect x={x - 80} y={1070} width={70} height={36} rx={12} fill={c} />
              {[0, 1, 2].map((j) => {
                const q = Math.max(0, Math.min(1, p * 1.4 - j * 0.18));
                const sx = 540 + (j - 1) * 80;
                return <circle key={j} cx={sx + (x - sx) * q} cy={930 + (1140 - 930) * q} r={14} fill={c} opacity={q > 0 && q < 1 ? 1 : 0} />;
              })}
            </g>
          );
        })}
      </Card>
    </svg>
  );
};

// 3 heart
const SceneHeart: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(4) - 2, P(6) + 2, 8);
  const slow = k(f, P(4), P(5) + 20);
  const period = 20 + slow * 22; // frames per beat: slows down
  const beat = (f % period) / period;
  const pulse = 1 + 0.18 * Math.exp(-beat * 8) * Math.cos(beat * 6);
  const s = useSpr(P(4), 11, 140);
  // ECG
  const pts: string[] = [];
  for (let x = 0; x <= 840; x += 6) {
    const phase = ((x - f * 8 + 3000) % (period * 8)) / (period * 8);
    let y = 0;
    if (phase < 0.08) y = -Math.sin((phase / 0.08) * Math.PI) * 10;
    else if (phase < 0.14) y = 0;
    else if (phase < 0.17) y = ((phase - 0.14) / 0.03) * 20;
    else if (phase < 0.21) y = 20 - ((phase - 0.17) / 0.04) * 150;
    else if (phase < 0.25) y = -130 + ((phase - 0.21) / 0.04) * 150;
    else y = 0;
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="ht">
        <g transform={`translate(540 800) scale(${s * pulse * 1.6})`}>
          <path d="M0 80 C-120 0 -130 -90 -60 -100 C-20 -105 0 -80 0 -60 C0 -80 20 -105 60 -100 C130 -90 120 0 0 80Z" fill={PINK} />
        </g>
        <g transform="translate(120 1080)">
          <path d={pts.join(' ')} stroke={CYAN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x={540} y={1240} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={WHITE} opacity={slow}>
          Berdegup perlahan
        </text>
      </Card>
    </svg>
  );
};

// 4 cells repair
const SceneCells: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 2, P(8) + 2, 8);
  const heal = k(f, P(6), P(6) + 40);
  const hormone = k(f, P(7), P(7) + 30);
  const cells = [[300, 760], [540, 700], [780, 780], [400, 980], [680, 1000]];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="cl">
        {cells.map(([x, y], i) => {
          const w = Math.sin(f / 10 + i) * 6;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse rx={92 + w} ry={84 - w} fill={heal > 0.6 ? LIME : '#e8896b'} opacity={0.95} />
              <circle cx={10} cy={6} r={28} fill="rgba(0,0,0,.18)" />
              {heal < 1 && (
                <path d="M-60 -40 L-20 10 L-50 40" stroke="#4a2c2c" strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - heal} />
              )}
              {heal > 0.5 && (
                <g transform={`scale(${k(f, P(6) + 20 + i * 4, P(6) + 34 + i * 4)})`}>
                  <rect x={-14} y={-48} width={28} height={96} rx={8} fill="#fff" />
                  <rect x={-48} y={-14} width={96} height={28} rx={8} fill="#fff" />
                </g>
              )}
            </g>
          );
        })}
        {/* growth hormone sparkles */}
        {Array.from({length: 10}).map((_, i) => {
          const t = ((f * 1.2 + i * 14) % 130) / 130;
          return <circle key={i} cx={140 + i * 90} cy={1250 - t * 360} r={8 + (i % 3) * 3} fill={YELLOW} opacity={hormone * (1 - t)} />;
        })}
        <text x={540} y={1260} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={WHITE} opacity={hormone}>
          Hormon pertumbuhan dilepaskan
        </text>
      </Card>
    </svg>
  );
};

// 5 low battery
const SceneBattery: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(8) - 2, P(10), 8);
  const drain = k(f, P(8), P(9) + 20);
  const lvl = 1 - drain * 0.9;
  const col = lvl > 0.5 ? LIME : lvl > 0.25 ? YELLOW : '#ff4d5e';
  const s = useSpr(P(8), 11, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="bt">
        <g transform={`translate(540 860) scale(${s})`}>
          <rect x={-250} y={-150} width={470} height={300} rx={50} fill="none" stroke={WHITE} strokeWidth={16} />
          <rect x={230} y={-60} width={40} height={120} rx={14} fill={WHITE} />
          <rect x={-226} y={-126} width={Math.max(30, 422 * lvl)} height={252} rx={30} fill={col} />
          <g transform="translate(-10 0)">
            <circle cx={-60} cy={-20} r={14} fill={INK} opacity={0.9} />
            <circle cx={60} cy={-20} r={14} fill={INK} opacity={0.9} />
            <path d="M-50 50 Q0 20 50 50" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
          </g>
        </g>
        {[0, 1, 2].map((i) => (
          <text key={i} x={760 + i * 36} y={640 - ((f * 1.2 + i * 25) % 90)} fontFamily={font} fontWeight={900} fontSize={40 + i * 12} fill={WHITE} opacity={drain * 0.8}>
            z
          </text>
        ))}
        <text x={540} y={1160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill={col}>
          {lvl > 0.5 ? 'Tenaga penuh' : 'Lambat & mudah penat'}
        </text>
      </Card>
    </svg>
  );
};

// 6 phone off
const ScenePhone: React.FC<{f: number}> = ({f}) => {
  const a = P(10);
  const o = vis(f, a - 2, P(12), 8);
  const s = useSpr(a, 11, 140);
  const off = k(f, P(11) + 6, P(11) + 22);
  const press = k(f, P(11) + 4, P(11) + 12);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="ph">
        <g transform={`translate(540 860) scale(${s})`}>
          <rect x={-130} y={-260} width={260} height={520} rx={44} fill="#0e1033" stroke={WHITE} strokeWidth={10} />
          <rect x={-112} y={-240} width={224} height={480} rx={30} fill={off > 0.5 ? '#07081f' : '#3a86ff'} />
          {off < 0.5 && (
            <g opacity={1 - off}>
              {[[-60, -150], [20, -120], [-30, -50], [50, 20]].map(([x, y], i) => (
                <rect key={i} x={x - 30} y={y} width={90} height={44} rx={14} fill="rgba(255,255,255,.85)" />
              ))}
            </g>
          )}
          {off > 0.5 && (
            <g>
              <circle r={0} />
              <path d="M-60 -10 a60 60 0 1 0 60 -60" fill="none" />
            </g>
          )}
          <circle cx={150 + 0} cy={-120} r={0} />
          <rect x={128} y={-120} width={14} height={80} rx={7} fill={WHITE} transform={`translate(${-press * 8} 0)`} />
        </g>
        {/* power icon */}
        <g transform={`translate(540 860) scale(${off})`} opacity={off}>
          <path d="M-46 -34 a64 64 0 1 0 92 0" stroke={WHITE} strokeWidth={14} fill="none" strokeLinecap="round" />
          <line x1={0} y1={-84} x2={0} y2={-14} stroke={WHITE} strokeWidth={14} strokeLinecap="round" />
        </g>
        {/* moon */}
        <g transform="translate(830 610) scale(0.8)">
          <Moon />
        </g>
        <text x={540} y={1220} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill={YELLOW} opacity={off}>
          Matikan skrin awal
        </text>
      </Card>
    </svg>
  );
};

// 7 end: full battery + sunrise
const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(12);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const fill = k(f, a, P(13) + 20);
  const sun = k(f, P(13), P(13) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Card id="en">
        <rect x={60} y={470} width={960} height={800} fill={`rgba(255,160,60,${0.16 * sun})`} />
        <g transform={`translate(540 ${1200 - sun * 330})`} opacity={sun}>
          <circle r={110 + Math.sin(f / 8) * 6} fill="rgba(255,209,102,.35)" />
          <circle r={80} fill={YELLOW} />
        </g>
        <g transform={`translate(540 880) scale(${s})`}>
          <rect x={-250} y={-150} width={470} height={300} rx={50} fill="none" stroke={WHITE} strokeWidth={16} />
          <rect x={230} y={-60} width={40} height={120} rx={14} fill={WHITE} />
          <rect x={-226} y={-126} width={Math.max(30, 422 * fill)} height={252} rx={30} fill={LIME} />
          <polygon points="-10,-90 -60,10 -14,10 -30,90 50,-20 4,-20" fill={INK} opacity={fill} />
        </g>
        {[-1, 1].map((d) => (
          <path key={d} transform={`translate(${540 + d * 380} 640) scale(${0.8 + 0.2 * Math.sin(f / 6)})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill={WHITE} />
        ))}
      </Card>
    </svg>
  );
};

export const TidurVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#14183a 0%,#262c6e 60%,#3b3f8f 100%)', overflow: 'hidden'}}>
      {Array.from({length: 16}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 223) % 1060, top: 60 + ((i * 307) % 1800), width: 5 + (i % 3) * 3, height: 5 + (i % 3) * 3, borderRadius: '50%', background: '#fff', opacity: 0.15 + 0.35 * Math.abs(Math.sin(f / 20 + i))}} />
      ))}
      <Audio src={staticFile('vo/info_tidur.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(1), 'shimmer', 0.25], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'whoosh'], [P(5), 'tick'], [P(6), 'whoosh'], [P(7), 'shimmer', 0.25], [P(8), 'swipe', 0.3], [P(9), 'impact', 0.25], [P(10), 'whoosh'], [P(11), 'click'], [P(12), 'ding', 0.3], [P(13), 'pop']]} />
      <Tag label="KESIHATAN" color={PURPLE} ink="#fff" />
      <Title
        ink={WHITE}
        items={[
          {text: 'Kau tidur, badan kerja', a: 0, b: P(2), size: 74},
          {text: 'Otak susun ingatan', a: P(2), b: P(4), size: 78, color: PINK},
          {text: 'Jantung berehat', a: P(4), b: P(6), size: 82, color: CYAN},
          {text: 'Sel membaiki diri', a: P(6), b: P(8), size: 80, color: LIME},
          {text: 'Kurang tidur = penat', a: P(8), b: P(10), size: 78, color: YELLOW},
          {text: 'Matikan telefon awal', a: P(10), b: P(12), size: 76, color: CYAN},
          {text: 'Tidur cukup, bertenaga!', a: P(12), b: TIDUR_TOTAL + 5, size: 70, color: LIME},
        ]}
      />
      <SceneHook f={f} />
      <SceneBrain f={f} />
      <SceneHeart f={f} />
      <SceneCells f={f} />
      <SceneBattery f={f} />
      <ScenePhone f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent="#6b4de6" ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
