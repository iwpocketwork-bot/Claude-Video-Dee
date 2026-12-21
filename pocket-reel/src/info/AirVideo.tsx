import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_air.json';
import {Caption, Sfx, Steps, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const AIR_TOTAL = fr(D.duration) + 50;

const INK = '#12315a';
const BLUE = '#2f8cf0';
const SUN = '#ffb703';

// ---------- small illustrations ----------
const Dino: React.FC<{f: number}> = ({f}) => (
  <g transform={`rotate(${Math.sin(f / 9) * 2})`}>
    <path d="M-110 10 Q-230 30 -270 -50 Q-190 -10 -100 -50 Z" fill="#6fbf73" />
    <rect x={-95} y={40} width={44} height={100} rx={20} fill="#5aa95f" />
    <rect x={45} y={40} width={44} height={100} rx={20} fill="#5aa95f" />
    <ellipse cx={0} cy={0} rx={150} ry={92} fill="#86d58a" />
    <path d="M90 -30 Q170 -110 150 -230" stroke="#86d58a" strokeWidth={62} strokeLinecap="round" fill="none" />
    <ellipse cx={176} cy={-255} rx={66} ry={46} fill="#86d58a" />
    <circle cx={196} cy={-268} r={10} fill={INK} />
    <circle cx={199} cy={-271} r={3.5} fill="#fff" />
    <path d="M180 -238 Q205 -222 232 -240" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={-40} cy={-30} r={16} fill="#6fbf73" />
    <circle cx={30} cy={20} r={12} fill="#6fbf73" />
    <circle cx={-80} cy={25} r={10} fill="#6fbf73" />
  </g>
);

const Glass: React.FC<{f: number; fill?: number}> = ({f, fill = 0.8}) => {
  const top = 170 - 300 * fill;
  const w = Math.sin(f / 7) * 8;
  return (
    <g>
      <clipPath id="gl">
        <path d="M-115 -170 L115 -170 L90 150 Q88 175 62 175 L-62 175 Q-88 175 -90 150 Z" />
      </clipPath>
      <g clipPath="url(#gl)">
        <rect x={-130} y={top} width={260} height={340} fill="#7cc4ff" />
        <path d={`M-130 ${top} Q-65 ${top - 16 + w} 0 ${top} T130 ${top} V${top + 30} H-130 Z`} fill="#a6d9ff" />
        {[0, 1, 2, 3].map((i) => {
          const y = 150 - ((f * 1.6 + i * 70) % 260);
          return <circle key={i} cx={-50 + i * 34} cy={y} r={7 + (i % 2) * 3} fill="rgba(255,255,255,.7)" />;
        })}
      </g>
      <path d="M-115 -170 L115 -170 L90 150 Q88 175 62 175 L-62 175 Q-88 175 -90 150 Z" fill="none" stroke="#fff" strokeWidth={10} strokeLinejoin="round" opacity={0.95} />
      <path d="M-90 -140 L-70 120" stroke="rgba(255,255,255,.8)" strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};

const Cloud: React.FC<{fill?: string; s?: number}> = ({fill = '#fff', s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={20} rx={170} ry={55} fill={fill} />
    <circle cx={-70} cy={-10} r={65} fill={fill} />
    <circle cx={20} cy={-40} r={85} fill={fill} />
    <circle cx={100} cy={0} r={58} fill={fill} />
  </g>
);

const Drop: React.FC<{s?: number; f?: number; face?: boolean}> = ({s = 1, f = 0, face = true}) => {
  const blink = f % 90 > 84 ? 0.1 : 1;
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 -190 C70 -90 135 -30 135 50 C135 135 75 190 0 190 C-75 190 -135 135 -135 50 C-135 -30 -70 -90 0 -190 Z" fill="#4aa8ff" />
      <path d="M-70 40 Q-70 110 -20 140" stroke="rgba(255,255,255,.7)" strokeWidth={16} fill="none" strokeLinecap="round" />
      {face && (
        <>
          <ellipse cx={-38} cy={40} rx={13} ry={18 * blink} fill={INK} />
          <ellipse cx={38} cy={40} rx={13} ry={18 * blink} fill={INK} />
          <path d="M-26 82 Q0 112 26 82" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
          <ellipse cx={-70} cy={78} rx={16} ry={10} fill="#ff9db0" opacity={0.7} />
          <ellipse cx={70} cy={78} rx={16} ry={10} fill="#ff9db0" opacity={0.7} />
        </>
      )}
    </g>
  );
};

// ---------- scenes ----------
const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(3) - 2, 8);
  const dino = useSpr(P(1));
  const stamp = useSpr(P(2), 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(380 930) scale(${0.6 + 0.4 * k(f, 0, 18)})`} opacity={k(f, 0, 12)}>
        <Glass f={f} />
      </g>
      <g transform={`translate(${790 + (1 - dino) * 500} 960) scale(0.9)`} opacity={Math.min(1, dino * 2)}>
        <Dino f={f} />
      </g>
      <g transform={`translate(540 560) rotate(${-8 + (1 - stamp) * 25}) scale(${stamp})`} opacity={Math.min(1, stamp * 2)}>
        <rect x={-190} y={-62} width={380} height={124} rx={26} fill="#ff4d6d" />
        <text x={0} y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff" letterSpacing={2}>
          BETUL!
        </text>
      </g>
      {[0, 1, 2].map((i) => {
        const a = k(f, P(1) + 6 + i * 4, P(1) + 20 + i * 4);
        return (
          <text key={i} x={560 + i * 90} y={640 - Math.sin(f / 6 + i) * 8} fontFamily={font} fontWeight={900} fontSize={70} fill={BLUE} opacity={a * (1 - k(f, P(2), P(2) + 6))}>
            ?
          </text>
        );
      })}
    </svg>
  );
};

const SceneEarth: React.FC<{f: number}> = ({f}) => {
  const a = P(3);
  const o = vis(f, a - 2, P(5) + 6, 10);
  const s = k(f, a, a + 20);
  const rot = f * 1.4;
  const arc = (r: number, off: number) => {
    const p = (ang: number) => [Math.cos(((ang + rot + off) * Math.PI) / 180) * r, Math.sin(((ang + rot + off) * Math.PI) / 180) * r];
    const [x1, y1] = p(0);
    const [x2, y2] = p(150);
    return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  const head = (r: number, off: number) => {
    const ang = ((150 + rot + off) * Math.PI) / 180;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r;
    return `translate(${x} ${y}) rotate(${150 + rot + off + 90})`;
  };
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 880) scale(${0.5 + 0.5 * s})`}>
        <circle r={260} fill="#2f8cf0" />
        <path d="M-150 -90 Q-90 -190 -20 -140 Q40 -100 0 -40 Q-60 0 -120 30 Q-190 10 -150 -90 Z" fill="#6fcf7b" />
        <path d="M70 20 Q150 -30 190 50 Q200 140 130 170 Q60 130 70 20 Z" fill="#6fcf7b" />
        <path d="M-90 130 Q-40 110 0 150 Q-30 200 -90 190 Z" fill="#6fcf7b" />
        <circle r={260} fill="url(#shade)" />
        <defs>
          <radialGradient id="shade" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="rgba(255,255,255,.28)" />
            <stop offset="1" stopColor="rgba(10,40,100,.35)" />
          </radialGradient>
        </defs>
        {[0, 180].map((off) => (
          <g key={off}>
            <path d={arc(335, off)} stroke={SUN} strokeWidth={22} fill="none" strokeLinecap="round" />
            <g transform={head(335, off)}>
              <path d="M-26 14 L0 -30 L26 14 Z" fill={SUN} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
};

const SceneCycle: React.FC<{f: number}> = ({f}) => {
  const a = P(5);
  const o = vis(f, a - 2, P(16) + 4, 12);
  const sun = k(f, P(6) - 6, P(6) + 10);
  const vap = k(f, P(7), P(7) + 12);
  const cloudIn = k(f, P(9), P(9) + 16);
  const heavy = k(f, P(10), P(10) + 14);
  const rain = f >= P(11) && f < P(13) + 10 ? 1 : 0;
  const river = k(f, P(12), P(13) + 20);
  const loop = k(f, P(14), P(14) + 18);
  const wave = (y: number, amp: number, ph: number) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= 1080; x += 40) d += ` L${x} ${y + Math.sin((x + f * 4 + ph) / 60) * amp}`;
    return d + ' V1400 H0 Z';
  };
  const label = (n: string, text: string, x: number, y: number, at: number, color: string) => {
    const s = k(f, at, at + 12);
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s}>
        <rect x={-110} y={-34} width={220} height={68} rx={34} fill="#fff" stroke={color} strokeWidth={6} />
        <circle cx={-74} cy={0} r={24} fill={color} />
        <text x={-74} y={11} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={32} fill="#fff">
          {n}
        </text>
        <text x={20} y={11} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={34} fill={INK}>
          {text}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      {/* sun */}
      <g transform={`translate(180 560) scale(${sun})`}>
        <circle r={110 + Math.sin(f / 8) * 6} fill="rgba(255,183,3,.25)" />
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={-6} y={-112} width={12} height={34} rx={6} fill={SUN} transform={`rotate(${i * 30 + f * 1.2})`} />
        ))}
        <circle r={68} fill={SUN} />
      </g>
      {/* mountain + land */}
      <polygon points="520,1180 800,760 1080,1180" fill="#9db7a1" />
      <polygon points="800,760 740,850 790,830 820,870 860,835" fill="#fff" />
      <rect x={520} y={1180} width={560} height={80} fill="#8fb394" />
      {/* river */}
      <path d="M810 880 C790 960 880 1040 800 1120 S700 1190 650 1260" stroke="#5bb6ff" strokeWidth={26} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - river} />
      {/* sea */}
      <path d={wave(1180, 10, 0)} fill="#6fb8ff" />
      <path d={wave(1230, 12, 120)} fill="#3d9bf0" />
      <rect x={0} y={1290} width={1080} height={120} fill="#2f86d6" />
      {/* vapour */}
      {[170, 280, 390].map((x, i) => (
        <path
          key={i}
          d={`M${x} 1150 q30 -50 0 -100 t0 -100 t0 -100 t0 -100`}
          stroke="rgba(255,255,255,.95)"
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
          strokeDasharray="30 28"
          strokeDashoffset={-f * 3 - i * 20}
          opacity={vap * (f < P(9) + 20 ? 1 : 0.35)}
          transform={`translate(${Math.sin(f / 14 + i) * 8} 0)`}
        />
      ))}
      {/* cloud */}
      <g transform={`translate(560 600) scale(${cloudIn})`} opacity={cloudIn}>
        <Cloud fill={heavy > 0.5 ? '#a9b8cf' : '#fff'} s={1 + heavy * 0.2} />
      </g>
      {/* rain */}
      {rain > 0 &&
        Array.from({length: 14}).map((_, i) => {
          const y = 700 + ((f * 9 + i * 53) % 440);
          const x = 500 + i * 26 + ((i * 37) % 20);
          return <rect key={i} x={x} y={y} width={7} height={34} rx={3.5} fill="#2f8cf0" transform={`rotate(12 ${x} ${y})`} opacity={0.9} />;
        })}
      {/* cycle ring */}
      <path
        d="M300 1090 C230 860 380 720 560 700 C760 690 900 800 850 930 C800 1060 520 1150 300 1090 Z"
        fill="none"
        stroke={SUN}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray="26 22"
        strokeDashoffset={-f * 3}
        opacity={loop * 0.95}
      />
      {label('1', 'Wap', 250, 980, P(7), '#ff8a00')}
      {label('2', 'Awan', 560, 440, P(9), '#6b7fd7')}
      {label('3', 'Hujan', 860, 700, P(11), BLUE)}
      {label('4', 'Sungai', 880, 1060, P(12), '#12a594')}
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(16);
  const o = k(f, a - 4, a + 10);
  const s = useSpr(a, 9, 140);
  const t2 = useSpr(P(18) + 2, 14, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 ${860 + Math.sin(f / 12) * 10}) scale(${s * 1.1}) rotate(${Math.sin(f / 16) * 4})`}>
        <Drop f={f} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = ((f - a) * 0.6 + i * 40) % 200;
        return <circle key={i} cx={240 + i * 150} cy={1230 - p} r={6 + (i % 3) * 3} fill="rgba(255,255,255,.8)" opacity={1 - p / 200} />;
      })}
      <g opacity={t2} transform={`translate(0 ${(1 - t2) * 40})`}>
        <rect x={110} y={1100} width={860} height={130} rx={65} fill={INK} />
        <text x={540} y={1186} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#fff">
          Jimat air, jimat bumi
        </text>
      </g>
    </svg>
  );
};

export const AirVideo: React.FC = () => {
  const f = useCurrentFrame();
  const bg = interpolate(f, [0, AIR_TOTAL], [0, 1]);
  const stepAt = [P(7), P(9), P(11), P(12)];
  const active = stepAt.reduce((acc, a, i) => (f >= a ? i : acc), -1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #d7ecff 0%, #fff4df ${60 + bg * 10}%, #ffe9cf 100%)`, overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 197) % 1000) - 40, top: 420 + ((i * 331) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.35)'}} />
      ))}
      <Audio src={staticFile('vo/info_air.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[P(1), 'pop'], [P(2), 'impact', 0.3], [P(3), 'whoosh'], [P(5), 'whoosh'], [P(7), 'shimmer', 0.25], [P(9), 'pop'], [P(11), 'bloop', 0.3], [P(12), 'swipe', 0.25], [P(14), 'ding', 0.3], [P(16), 'pop'], [P(18), 'ding', 0.3]]} />
      <Tag label="SAINS RINGKAS" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Air kau minum\nair dinosaur?', a: 0, b: P(3) - 2, size: 88},
          {text: 'Air tak\npernah hilang', a: P(3), b: P(5), size: 96},
          {text: 'Matahari panaskan laut', a: P(5), b: P(8) + 10, size: 70},
          {text: 'Wap naik jadi awan', a: P(8) + 10, b: P(10) + 10, size: 76, color: '#6b7fd7'},
          {text: 'Awan jatuh jadi hujan', a: P(10) + 10, b: P(12), size: 72, color: BLUE},
          {text: 'Hujan → sungai → laut', a: P(12), b: P(14), size: 70, color: '#12a594'},
          {text: 'Berulang berjuta tahun', a: P(14), b: P(16), size: 70, color: '#ff8a00'},
          {text: 'Jangan\nbazir air!', a: P(16), b: AIR_TOTAL + 5, size: 110},
        ]}
      />
      {f >= P(5) && f < P(16) && <Steps n={4} active={active} color={BLUE} at={stepAt} />}
      <SceneHook f={f} />
      <SceneEarth f={f} />
      <SceneCycle f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
