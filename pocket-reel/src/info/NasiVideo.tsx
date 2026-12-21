import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_nasi.json';
import {Caption, Sfx, Steps, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const NASI_TOTAL = fr(D.duration) + 50;

const INK = '#3a2a12';
const GREEN = '#43a047';
const GOLD = '#f5a800';
const BROWN = '#8d5a2b';
const TEAL = '#1f9d8b';

const Stage: React.FC<{y?: number; h?: number; fill?: string; id: string; children: React.ReactNode}> = ({y = 470, h = 800, fill = '#fff8e1', id, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={60} y={y} width={960} height={h} rx={60} />
    </clipPath>
    <rect x={60} y={y} width={960} height={h} rx={60} fill={fill} />
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

const Bowl: React.FC<{f?: number; steam?: boolean}> = ({f = 0, steam}) => (
  <g>
    {steam &&
      [-50, 0, 50].map((x, i) => (
        <path key={i} d={`M${x} -90 q20 -40 0 -80 t0 -80`} stroke="rgba(120,120,120,.5)" strokeWidth={12} fill="none" strokeLinecap="round" transform={`translate(${Math.sin(f / 10 + i) * 8} ${-((f * 1.2 + i * 30) % 40)})`} opacity={0.8} />
      ))}
    <path d="M-190 -60 Q0 -230 190 -60 Z" fill="#fff" stroke="#e8e0cc" strokeWidth={6} />
    {[[-70, -110], [-10, -150], [60, -120], [-120, -80], [110, -80], [20, -95]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={16} ry={9} fill="#fffdf5" stroke="#efe6cf" strokeWidth={3} transform={`rotate(${i * 30} ${x} ${y})`} />
    ))}
    <path d="M-210 -60 H210 Q200 100 0 110 Q-200 100 -210 -60 Z" fill="#e4572e" />
    <path d="M-210 -60 H210" stroke="#c9431f" strokeWidth={10} />
    <path d="M-150 -20 Q-140 50 -90 80" stroke="rgba(255,255,255,.4)" strokeWidth={12} strokeLinecap="round" fill="none" />
  </g>
);

const Farmer: React.FC<{f: number; plant?: boolean}> = ({f, plant}) => (
  <g transform={`rotate(${plant ? Math.sin(f / 6) * 4 : 0})`}>
    <polygon points="-90,-120 90,-120 0,-230" fill="#f5c04a" />
    <ellipse cx={0} cy={-120} rx={105} ry={16} fill="#e8a91d" />
    <circle cx={0} cy={-70} r={46} fill="#f2c09a" />
    <circle cx={-16} cy={-72} r={5} fill={INK} />
    <circle cx={16} cy={-72} r={5} fill={INK} />
    <path d="M-14 -54 Q0 -42 14 -54" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={-52} y={-26} width={104} height={150} rx={30} fill="#3f7f5b" />
    <rect x={-84} y={-10} width={36} height={90} rx={18} fill="#f2c09a" transform={`rotate(${plant ? 25 + Math.sin(f / 6) * 10 : 15} -66 -10)`} />
    <rect x={-30} y={110} width={26} height={70} rx={12} fill="#2e5d42" />
    <rect x={6} y={110} width={26} height={70} rx={12} fill="#2e5d42" />
  </g>
);

// scenes -------------------------------------------------
const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 2, 8);
  const s = useSpr(2, 10, 140);
  const dots = k(f, P(1), P(1) + 30);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 960) scale(${s * 1.2})`}>
        <Bowl f={f} steam />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = k(f, P(1) + i * 5, P(1) + i * 5 + 12);
        return <circle key={i} cx={180 + i * 180} cy={1230} r={16} fill={i === 4 ? GREEN : GOLD} opacity={a * dots} transform={`translate(0 ${Math.sin(f / 7 + i) * 6})`} />;
      })}
      <text x={540} y={1330} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={0} fill={INK} />
    </svg>
  );
};

const ScenePlant: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(4) + 2, 8);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Stage id="pl" fill="#d8f0ff">
        <rect x={60} y={900} width={960} height={400} fill="#9a6a3a" />
        <rect x={60} y={900} width={960} height={90} fill="#6fb6e8" />
        <ellipse cx={540} cy={1050} rx={520} ry={40} fill="rgba(255,255,255,.15)" />
        <g transform="translate(850 560)">
          <circle r={70} fill="#ffc233" />
        </g>
        {Array.from({length: 7}).map((_, i) => {
          const g = k(f, P(3) + 6 + i * 6, P(3) + 24 + i * 6);
          const x = 140 + i * 130;
          return (
            <g key={i} transform={`translate(${x} 940)`}>
              <path d={`M0 0 Q-8 ${-60 * g} -22 ${-90 * g}`} stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d={`M0 0 Q4 ${-70 * g} 20 ${-100 * g}`} stroke="#66bb6a" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        <g transform="translate(320 900) scale(1.5)">
          <Farmer f={f} plant />
        </g>
      </Stage>
    </svg>
  );
};

const SceneHarvest: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(4) - 2, P(7), 8);
  const grow = k(f, P(4), P(5));
  const yellow = k(f, P(5), P(5) + 22);
  const cut = k(f, P(6), P(6) + 24);
  const col = (a: number) => {
    const g = [67, 160, 71];
    const y = [245, 168, 0];
    return `rgb(${Math.round(g[0] + (y[0] - g[0]) * a)},${Math.round(g[1] + (y[1] - g[1]) * a)},${Math.round(g[2] + (y[2] - g[2]) * a)})`;
  };
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Stage id="hv" fill="#d8f0ff">
        <rect x={60} y={1000} width={960} height={300} fill="#9a6a3a" />
        <g transform="translate(850 560)">
          <circle r={70} fill="#ffc233" />
        </g>
        {Array.from({length: 7}).map((_, i) => {
          const x = 140 + i * 130;
          const h = (160 + 80 * grow) * (1 - cut * (i % 2 ? 0.85 : 0.85));
          const sway = Math.sin(f / 18 + i) * 12;
          return (
            <g key={i} transform={`translate(${x} 1020)`}>
              <path d={`M0 0 Q${sway} ${-h * 0.5} ${sway * 1.4} ${-h}`} stroke={col(yellow)} strokeWidth={12} fill="none" strokeLinecap="round" />
              {yellow > 0.2 &&
                [0, 1, 2, 3, 4].map((j) => (
                  <ellipse key={j} cx={sway * 1.4 + (j % 2 ? 14 : -14)} cy={-h + j * 22} rx={11} ry={20} fill={col(yellow)} transform={`rotate(${j % 2 ? 24 : -24} ${sway * 1.4} ${-h + j * 22})`} />
                ))}
            </g>
          );
        })}
        {/* sickle */}
        <g transform={`translate(${900 - cut * 780} ${820 + Math.sin(cut * 9) * 20}) rotate(${-20 + cut * 40})`} opacity={k(f, P(6), P(6) + 6)}>
          <path d="M0 0 Q-90 -10 -100 -90 Q-40 -50 20 -40 Z" fill="#c8ced6" stroke="#8a929c" strokeWidth={5} />
          <rect x={10} y={-48} width={90} height={20} rx={10} fill={BROWN} />
        </g>
      </Stage>
    </svg>
  );
};

const SceneMill: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(7) - 2, P(9), 8);
  const move = k(f, P(7), P(8) + 30);
  const rice = k(f, P(8), P(8) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Stage id="ml" fill="#e9eef5">
        <rect x={60} y={1120} width={960} height={150} fill="#c8d0dc" />
        {/* factory */}
        <rect x={250} y={680} width={580} height={440} rx={26} fill="#7b8fb2" />
        <rect x={290} y={560} width={70} height={130} fill="#6a7da0" />
        <rect x={400} y={600} width={70} height={90} fill="#6a7da0" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={325 + Math.sin(f / 10 + i) * 8} cy={520 - ((f * 1.5 + i * 40) % 120)} r={26 + i * 6} fill="rgba(255,255,255,.7)" />
        ))}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={300 + i * 170} y={760} width={110} height={110} rx={14} fill="#dfe8f7" />
        ))}
        <g transform={`translate(650 980)`}>
          <circle r={70} fill="#4b5f86" />
          {Array.from({length: 8}).map((_, i) => (
            <rect key={i} x={-9} y={-92} width={18} height={30} rx={4} fill="#4b5f86" transform={`rotate(${i * 45 + f * 3})`} />
          ))}
          <circle r={26} fill="#dfe8f7" />
        </g>
        {/* conveyor with grains → rice */}
        <rect x={60} y={1150} width={960} height={40} rx={20} fill="#555e70" />
        {Array.from({length: 6}).map((_, i) => {
          const x = ((i * 190 + move * 300 + f * 6) % 1040) + 40;
          const white = x > 560 ? rice : 0;
          return <ellipse key={i} cx={x} cy={1128} rx={26} ry={14} fill={white > 0.5 ? '#fffdf5' : '#d9a441'} stroke={white > 0.5 ? '#e5dcc5' : '#a8761c'} strokeWidth={4} />;
        })}
      </Stage>
    </svg>
  );
};

const Truck: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-160} y={-110} width={210} height={150} rx={18} fill="#4b8bf5" />
    <path d="M50 -70 H120 L170 -10 V40 H50 Z" fill="#3a74d8" />
    <rect x={78} y={-52} width={50} height={36} rx={6} fill="#cfe5ff" />
    {[-90, 100].map((x) => (
      <g key={x} transform={`translate(${x} 48)`}>
        <circle r={34} fill="#2b2f3a" />
        <circle r={14} fill="#cfd5df" transform={`rotate(${f * 12})`} />
      </g>
    ))}
    {[-130, -70, -10].map((x, i) => (
      <rect key={i} x={x} y={-150} width={50} height={46} rx={10} fill="#fff" stroke="#e1d6b8" strokeWidth={4} />
    ))}
  </g>
);

const SceneShop: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(9) - 2, P(11), 8);
  const bag = useSpr(P(9), 10, 150);
  const drive = k(f, P(10), P(10) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Stage id="sh" fill="#e8f5e9">
        <rect x={60} y={1140} width={960} height={130} fill="#8b93a1" />
        <rect x={60} y={1190} width={960} height={10} fill="#fff" opacity={0.6} />
        {/* shop */}
        <rect x={640} y={760} width={320} height={380} rx={20} fill="#fff" />
        <rect x={640} y={740} width={320} height={90} rx={12} fill="#e4572e" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={640 + i * 80} y={740} width={40} height={90} fill="#fff" opacity={0.85} />
        ))}
        <rect x={700} y={880} width={80} height={140} rx={10} fill="#a5d6a7" />
        <rect x={800} y={880} width={110} height={90} rx={10} fill="#cfe8ff" />
        <text x={800} y={810} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={0} fill="#fff" />
        {/* rice bag */}
        <g transform={`translate(260 ${760 + (1 - bag) * 60}) scale(${bag * 0.75})`} opacity={1 - drive * 0.0}>
          <rect x={-90} y={-130} width={180} height={230} rx={30} fill="#fff" stroke="#e1d6b8" strokeWidth={6} />
          <rect x={-90} y={-130} width={180} height={50} rx={25} fill="#e4572e" />
          <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={INK}>
            BERAS
          </text>
        </g>
        <g transform={`translate(${-260 + drive * 760} 1080)`}>
          <Truck f={f} />
        </g>
      </Stage>
    </svg>
  );
};

const SceneHome: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(11) - 2, P(13), 8);
  const s = useSpr(P(12), 11, 140);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Stage id="hm" fill="#fff0d6">
        <rect x={60} y={1120} width={960} height={150} fill="#9ccc65" />
        <polygon points="240,760 540,520 840,760" fill="#e4572e" />
        <rect x={300} y={760} width={480} height={360} rx={12} fill="#fff" />
        <rect x={480} y={900} width={120} height={220} rx={12} fill="#a1887f" />
        <rect x={340} y={820} width={110} height={110} rx={10} fill="#ffe082" />
        <rect x={640} y={820} width={110} height={110} rx={10} fill="#ffe082" />
        <g transform={`translate(540 1150) scale(${s * 0.6})`}>
          <Bowl f={f} steam />
        </g>
      </Stage>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(13);
  const o = k(f, a - 2, a + 10);
  const icons = ['sawah', 'tuai', 'kilang', 'kedai', 'rumah'];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform="translate(540 740)">
        <Bowl f={f} steam />
      </g>
      <g transform="translate(0 1080)">
        <path d="M140 0 H940" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeDasharray="4 22" />
        {icons.map((n, i) => {
          const s = useSpr(a + 4 + i * 4, 10, 160);
          const colors = [GREEN, GOLD, '#7b8fb2', '#e4572e', BROWN];
          return (
            <g key={n} transform={`translate(${140 + i * 200} 0) scale(${s})`}>
              <circle r={64} fill={colors[i]} />
              <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#fff">
                {i + 1}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const NasiVideo: React.FC = () => {
  const f = useCurrentFrame();
  const stepAt = [P(3), P(5), P(8), P(10), P(12)];
  const active = stepAt.reduce((acc, a, i) => (f >= a ? i : acc), -1);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff6dc 0%,#ffeab8 60%,#ffd98a 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 241) % 1000) - 40, top: 420 + ((i * 313) % 1000) + Math.sin(f / 30 + i) * 14, width: 90 + (i % 3) * 40, height: 90 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.3)'}} />
      ))}
      <Audio src={staticFile('vo/info_nasi.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx list={[[4, 'pop'], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'whoosh'], [P(5), 'shimmer', 0.25], [P(6), 'swipe', 0.3], [P(7), 'whoosh'], [P(8), 'bloop', 0.3], [P(9), 'pop'], [P(10), 'swipe', 0.3], [P(11), 'whoosh'], [P(12), 'ding', 0.3], [P(14), 'pop']]} />
      <Tag label="TAHUKAH KAU?" color={GREEN} />
      <Title
        ink={INK}
        items={[
          {text: 'Dari mana nasi kau?', a: 0, b: P(2), size: 80},
          {text: '1 · Tanam di sawah', a: P(2), b: P(4), size: 70, color: GREEN},
          {text: '2 · Padi masak, dituai', a: P(4), b: P(7), size: 70, color: '#d98a00'},
          {text: '3 · Dikisar di kilang', a: P(7), b: P(9), size: 70, color: '#5c73a0'},
          {text: '4 · Dihantar ke kedai', a: P(9), b: P(11), size: 70, color: '#e4572e'},
          {text: '5 · Dimasak di rumah', a: P(11), b: P(13), size: 70, color: BROWN},
          {text: 'Jangan bazir nasi!', a: P(13), b: NASI_TOTAL + 5, size: 88, color: INK},
        ]}
      />
      {f >= P(2) && f < P(13) && <Steps n={5} active={active} color={GREEN} at={stepAt} />}
      <SceneHook f={f} />
      <ScenePlant f={f} />
      <SceneHarvest f={f} />
      <SceneMill f={f} />
      <SceneShop f={f} />
      <SceneHome f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={GREEN} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
