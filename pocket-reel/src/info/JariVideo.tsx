import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_jari.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, visIn, font, useSpr} from './kit';
import {Panel, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const JARI_TOTAL = fr(D.duration) + 50;

const INK = '#12355b';
const BLUE = '#2f9bf0';
const TEAL = '#12b886';
const RED = '#e03131';
const ORANGE = '#ff8a00';
const SKIN = '#f2c09a';

const Finger: React.FC<{wrinkle: number; w?: number; h?: number}> = ({wrinkle, w = 130, h = 420}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill={SKIN} />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M${-w / 2 + 12} ${-h + 80 + i * 40} q${w / 4} ${-14} ${w / 2 - 12} 0 t${w / 2 - 12} 0`} stroke="#c58a62" strokeWidth={7} fill="none" strokeLinecap="round" opacity={wrinkle} />
    ))}
    <ellipse cx={0} cy={-h + 64} rx={w / 3} ry={26} fill="#fff" opacity={0.35} />
  </g>
);

const Water: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={0} y={1010} width={1080} height={260} fill="#a5d8ff" opacity={0.7} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={100 + i * 120} cy={1070 + ((f * 1.5 + i * 25) % 160)} r={10 + (i % 3) * 5} fill="#fff" opacity={0.5} />)}
  </g>
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, 0, P(1) + 2, 8);
  const s = useSpr(2, 11, 130);
  const w = k(f, 20, 80);
  const q = useSpr(P(0) + 12, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="#fff">
        <g transform={`translate(540 ${1010 + (1 - s) * 80})`}><Finger wrinkle={w} /></g>
        <Water f={f} />
        <g transform={`translate(850 640) scale(${q})`} opacity={q}>
          <circle r={70} fill={TEAL} />
          <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff">?</text>
        </g>
      </Panel>
    </svg>
  );
};

const SceneOld: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(1) - 2, P(2), 8);
  const s = useSpr(P(1), 10, 140);
  const swell = Math.sin(f / 10) * 0.04;
  const cross = k(f, P(1) + 40, P(1) + 56);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ol" fill="#fff">
        <g transform={`translate(540 1100) scale(${(1 + swell) * s} ${1})`}><Finger wrinkle={0} w={150} /></g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${300 + i * 150} ${780 + ((f * 2 + i * 20) % 60)} c14 -20 22 -8 22 6 c0 12 -10 18 -22 18 c-12 0 -22 -6 -22 -18 c0 -14 8 -26 22 -6Z`} fill="#74c0fc" />)}
        <g opacity={cross} transform="translate(540 940)">
          <line x1={-220} y1={-220} x2={220} y2={220} stroke={RED} strokeWidth={22} strokeLinecap="round" />
          <line x1={220} y1={-220} x2={-220} y2={220} stroke={RED} strokeWidth={22} strokeLinecap="round" />
        </g>
        <Pill x={540} y={1195} w={620} text="Bukan kulit kembang" fill={RED} size={44} s={k(f, P(1) + 10, P(1) + 24)} />
      </Panel>
    </svg>
  );
};

const SceneNerve: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(2) - 2, P(4), 8);
  const s = useSpr(P(2), 10, 140);
  const sig = k(f, P(3), P(3) + 20);
  const shrink = k(f, P(3) + 14, P(3) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="nv" fill="#fff">
        <g transform={`translate(540 1130) scale(${s * 1.1})`}><Finger wrinkle={0} /></g>
        <path d="M200 700 Q330 760 400 900 T540 1000" stroke="#ffd43b" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={200 + 340 * sig} cy={700 + 300 * sig} r={20} fill={ORANGE} opacity={sig} />
        <path d="M540 740 V1090" stroke="#e03131" strokeWidth={34 - 22 * shrink} strokeLinecap="round" opacity={0.85} />
        <Pill x={300} y={640} w={240} text="Saraf" fill={ORANGE} size={40} s={s} />
        <Pill x={780} y={820} w={380} text="Saluran darah mengecut" fill={RED} size={30} s={shrink} />
      </Panel>
    </svg>
  );
};

const SceneWrinkle: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(4) - 2, P(6), 8);
  const s = useSpr(P(4), 10, 140);
  const w = k(f, P(4) + 6, P(5) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="wr" fill="#fff">
        <g transform={`translate(540 1130) scale(${s * 1.1})`}><Finger wrinkle={w} w={130 - 14 * w} /></g>
        <Pill x={540} y={1195} w={500} text="Kulit tertarik, berkedut" fill={BLUE} size={40} s={k(f, P(5), P(5) + 14)} />
      </Panel>
    </svg>
  );
};

const SceneGrip: React.FC<{f: number}> = ({f}) => {
  const o = visIn(f, P(6) - 2, P(7), 8);
  const s = useSpr(P(6), 10, 140);
  const hold = k(f, P(6) + 20, P(6) + 40);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="gr" fill="#e7f5ff">
        <g transform={`translate(540 ${900 + (1 - hold) * -60})`}>
          <circle r={110} fill="#4dabf7" />
          <circle cx={-34} cy={-34} r={26} fill="#fff" opacity={0.6} />
        </g>
        <g transform={`translate(380 1160) rotate(-12) scale(${s})`}><Finger wrinkle={1} w={110} h={260} /></g>
        <g transform={`translate(700 1160) rotate(12) scale(${s})`}><Finger wrinkle={1} w={110} h={260} /></g>
        <Pill x={540} y={1195} w={620} text="Cengkaman lebih kuat" fill={TEAL} size={42} s={hold} />
      </Panel>
    </svg>
  );
};

const SceneEnd: React.FC<{f: number}> = ({f}) => {
  const a = P(7);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const dmg = k(f, P(8), P(8) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="en" fill="#fff">
        <g transform={`translate(540 1130) scale(${s * 1.1})`}><Finger wrinkle={0} /></g>
        <path d="M200 700 Q330 760 400 900 T540 1000" stroke="#ced4da" strokeWidth={14} fill="none" strokeLinecap="round" />
        <g opacity={dmg} transform="translate(400 880)">
          <line x1={-40} y1={-40} x2={40} y2={40} stroke={RED} strokeWidth={18} strokeLinecap="round" />
          <line x1={40} y1={-40} x2={-40} y2={40} stroke={RED} strokeWidth={18} strokeLinecap="round" />
        </g>
        <Pill x={540} y={1195} w={600} text="Saraf rosak = tak berkedut" fill={RED} size={40} s={k(f, P(9), P(9) + 14)} />
        <Sparkle x={850} y={700} s={0.8 + Math.sin(f / 6) * 0.2} color={ORANGE} />
      </Panel>
    </svg>
  );
};

export const JariVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#dff1ff 0%,#eefaff 55%,#e3fff4 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 211) % 1000) - 40, top: 420 + ((i * 337) % 1000) + Math.sin(f / 30 + i) * 14, width: 80 + (i % 3) * 40, height: 80 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.5)'}} />
      ))}
      <Audio src={staticFile('vo/info_jari.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[4, 'pop'], [P(1), 'pop'], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'pop'], [P(5), 'pop'], [P(6), 'swipe', 0.3], [P(7), 'tick'], [P(8), 'pop'], [P(9), 'ding', 0.3]]} />
      <Tag label="SAINS HARIAN" color={BLUE} />
      <Title
        ink={INK}
        items={[
          {text: 'Kenapa jari berkedut?', a: 0, b: P(1), size: 80, color: BLUE},
          {text: 'Mitos lama', a: P(1), b: P(2), size: 90, color: RED},
          {text: 'Saraf arahkan darah', a: P(2), b: P(4), size: 80, color: ORANGE},
          {text: 'Kulit tertarik', a: P(4), b: P(6), size: 86, color: BLUE},
          {text: 'Grip lebih baik', a: P(6), b: P(7), size: 86, color: TEAL},
          {text: 'Saraf rosak?', a: P(7), b: JARI_TOTAL + 5, size: 90, color: RED},
        ]}
      />
      <SceneHook f={f} />
      <SceneOld f={f} />
      <SceneNerve f={f} />
      <SceneWrinkle f={f} />
      <SceneGrip f={f} />
      <SceneEnd f={f} />
      <Caption phrases={D.phrases} accent={BLUE} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
