import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_kilat.json';
import {Caption, Sfx, Tag, Title, VoData, fr, k, vis, font, useSpr} from './kit';
import {Panel, Cloud, Pill, Sparkle} from './shared';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
export const KILAT_TOTAL = fr(D.duration) + 50;

const INK = '#14183a';
const YELLOW = '#ffd23f';
const CYAN = '#4cc9f0';
const PINK = '#ff7096';
const LIME = '#b5e48c';

const Bolt: React.FC<{s?: number; fill?: string}> = ({s = 1, fill = YELLOW}) => (
  <polygon transform={`scale(${s})`} points="20,-150 -60,20 -8,20 -40,150 70,-30 10,-30 50,-150" fill={fill} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
);

const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(2) + 4, 8);
  const flash = k(f, 6, 10) * (1 - k(f, 10, 24));
  const boom = k(f, P(1), P(1) + 14);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="hk" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)">
        <g transform={`translate(540 640)`}>
          <Cloud s={2} fill="#59607f" />
        </g>
        <g transform="translate(540 1000)" opacity={k(f, 6, 8)}>
          <Bolt s={1.8} />
        </g>
        {[0, 1, 2].map((i) => {
          const t = ((f - P(1)) * 0.03 + i * 0.33) % 1;
          return <circle key={i} cx={540} cy={1100} r={60 + t * 380} fill="none" stroke={CYAN} strokeWidth={14} opacity={boom * (1 - t)} />;
        })}
        <text x={540} y={1130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill="#fff" opacity={boom} transform={`rotate(${Math.sin(f) * 2} 540 1100)`}>
          BUM!
        </text>
        <rect x={60} y={470} width={960} height={800} fill="#fff" opacity={flash * 0.6} />
      </Panel>
    </svg>
  );
};

const SceneRace: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(2) - 2, P(6), 8);
  const cyc = 80;
  const t = ((f - P(2)) % cyc) / cyc;
  const light = Math.min(1, t * 14);
  const sound = Math.min(1, t * 1.15);
  const lx = 200 + light * 640;
  const sx = 200 + sound * 640;
  const sync = k(f, P(3), P(3) + 12);
  const eye = k(f, P(4), P(4) + 8);
  const lag = k(f, P(5), P(5) + 12);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="rc" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)">
        {/* cloud + bolt start */}
        <g transform="translate(200 640)">
          <Cloud s={0.9} fill="#59607f" />
          <g transform="translate(0 100)">
            <Bolt s={0.45} />
          </g>
        </g>
        {/* finish: eye */}
        <g transform="translate(900 840)">
          <ellipse rx={78} ry={52} fill="#fff" />
          <circle r={28} fill={CYAN} />
          <circle r={12} fill={INK} />
          {eye > 0 && <circle r={110 * eye} fill="none" stroke={YELLOW} strokeWidth={10} opacity={1 - eye} />}
        </g>
        {/* lanes */}
        <g>
          <rect x={200} y={880} width={640} height={26} rx={13} fill="rgba(255,255,255,.12)" />
          <rect x={200} y={1030} width={640} height={26} rx={13} fill="rgba(255,255,255,.12)" />
          <circle cx={lx} cy={893} r={34} fill={YELLOW} />
          <circle cx={lx} cy={893} r={58} fill="rgba(255,210,63,.3)" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${sx - 30 - i * 24} ${1043 - 28 + i * 0} q-14 28 0 56`} stroke={CYAN} strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - i * 0.3} />
          ))}
        </g>
        <text x={200} y={850} fontFamily={font} fontWeight={900} fontSize={40} fill={YELLOW}>
          CAHAYA: laju
        </text>
        <text x={200} y={1100} fontFamily={font} fontWeight={900} fontSize={40} fill={CYAN}>
          BUNYI: perlahan
        </text>
        <Pill x={540} y={560} w={430} text="Mula serentak" fill={PINK} size={36} s={sync} />
        {lag > 0 && (
          <g opacity={lag}>
            <Sparkle x={900} y={730} s={0.7} color={YELLOW} />
            <text x={900} y={1000} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#fff">
              nampak!
            </text>
          </g>
        )}
        {lag > 0 && (
          <text x={900} y={1160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={CYAN}>
            tunggu...
          </text>
        )}
      </Panel>
    </svg>
  );
};

const SceneCount: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 2, P(9), 8);
  const sec = k(f, P(6) + 10, P(7) + 22) * 3;
  const card = useSpr(P(7), 11, 150);
  const km = useSpr(P(8), 11, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="ct" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)">
        <g transform="translate(540 760)">
          <circle r={190} fill="#fff" />
          <circle r={190} fill="none" stroke={CYAN} strokeWidth={18} />
          <rect x={-18} y={-250} width={36} height={44} rx={10} fill={CYAN} />
          <line x1={0} y1={0} x2={0} y2={-140} stroke={PINK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${sec * 120})`} />
          <circle r={16} fill={INK} />
          <text y={130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
            {Math.floor(sec)} s
          </text>
        </g>
        <g transform={`translate(540 1130) scale(${card})`} opacity={card}>
          <rect x={-380} y={-70} width={760} height={140} rx={70} fill={YELLOW} />
          <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={68} fill={INK}>
            3 saat
          </text>
        </g>
        {km > 0 && (
          <g transform={`translate(540 1130) scale(${km})`} opacity={km}>
            <rect x={-380} y={-70} width={760} height={140} rx={70} fill={LIME} />
            <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill={INK}>
              3 saat ≈ 1 km
            </text>
          </g>
        )}
      </Panel>
    </svg>
  );
};

const SceneNear: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(9) - 2, P(11), 8);
  const a = k(f, P(9), P(9) + 20);
  const b = k(f, P(10), P(10) + 20);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="nr" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)">
        <g transform="translate(130 760)">
          <Cloud s={0.6} fill="#59607f" />
          <g transform="translate(0 70)">
            <Bolt s={0.3} />
          </g>
        </g>
        <rect x={230} y={950} width={720} height={44} rx={22} fill="rgba(255,255,255,.12)" />
        <rect x={230} y={1100} width={720} height={44} rx={22} fill="rgba(255,255,255,.12)" />
        <rect x={230} y={950} width={170 * a} height={44} rx={22} fill={LIME} />
        <rect x={230} y={1100} width={720 * b} height={44} rx={22} fill={PINK} />
        <text x={230} y={925} fontFamily={font} fontWeight={900} fontSize={42} fill={LIME}>
          Singkat = dekat
        </text>
        <text x={230} y={1075} fontFamily={font} fontWeight={900} fontSize={42} fill={PINK}>
          Lama = jauh
        </text>
        <g transform="translate(870 740)">
          <rect x={-60} y={-10} width={120} height={90} rx={10} fill="#fff" />
          <polygon points="-80,-10 0,-80 80,-10" fill={CYAN} />
        </g>
      </Panel>
    </svg>
  );
};

const SceneShelter: React.FC<{f: number}> = ({f}) => {
  const a = P(11);
  const o = k(f, a - 2, a + 10);
  const s = useSpr(a, 10, 140);
  const shield = useSpr(P(12), 9, 170);
  const strike = Math.floor(f / 40) % 2;
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <Panel id="sl" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)">
        <g transform="translate(300 600)">
          <Cloud s={1} fill="#59607f" />
          {strike === 0 && (
            <g transform="translate(0 150)">
              <Bolt s={0.5} />
            </g>
          )}
        </g>
        <g transform={`translate(620 1000) scale(${s})`}>
          <rect x={-170} y={-20} width={340} height={230} rx={18} fill="#fff" />
          <polygon points="-210,-20 0,-190 210,-20" fill={PINK} />
          <rect x={-40} y={80} width={80} height={130} rx={10} fill={CYAN} />
          <rect x={-130} y={30} width={70} height={60} rx={8} fill="#ffe9a8" />
          <rect x={60} y={30} width={70} height={60} rx={8} fill="#ffe9a8" />
        </g>
        <g transform={`translate(840 760) scale(${shield})`} opacity={shield}>
          <path d="M0 -90 L80 -60 V10 Q80 70 0 100 Q-80 70 -80 10 V-60 Z" fill={LIME} stroke="#fff" strokeWidth={8} />
          <path d="M-30 5 L-8 30 L36 -22" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Panel>
    </svg>
  );
};

export const KilatVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#0f1233 0%,#1d2257 60%,#2c3175 100%)', overflow: 'hidden'}}>
      {Array.from({length: 16}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 223) % 1060, top: 60 + ((i * 307) % 1800), width: 5 + (i % 3) * 3, height: 5 + (i % 3) * 3, borderRadius: '50%', background: '#fff', opacity: 0.15 + 0.3 * Math.abs(Math.sin(f / 20 + i))}} />
      ))}
      <Audio src={staticFile('vo/info_kilat.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.08} />
      <Sfx list={[[6, 'impact', 0.4], [P(1), 'impact', 0.35], [P(2), 'whoosh'], [P(3), 'pop'], [P(4), 'ding', 0.25], [P(6), 'tick'], [P(7), 'pop'], [P(8), 'ding', 0.3], [P(9), 'swipe', 0.3], [P(11), 'whoosh'], [P(12), 'ding', 0.3]]} />
      <Tag label="SAINS RINGKAS" color="#6b4de6" />
      <Title
        ink="#ffffff"
        items={[
          {text: 'Kilat dulu, guruh kemudian', a: 0, b: P(2), size: 64, color: YELLOW},
          {text: 'Cahaya lebih laju', a: P(2), b: P(6), size: 78, color: YELLOW},
          {text: 'Kira saat: 3 s = 1 km', a: P(6), b: P(9), size: 68, color: LIME},
          {text: 'Makin singkat, makin dekat', a: P(9), b: P(11), size: 64, color: PINK},
          {text: 'Cepat berlindung!', a: P(11), b: KILAT_TOTAL + 5, size: 84, color: LIME},
        ]}
      />
      <SceneHook f={f} />
      <SceneRace f={f} />
      <SceneCount f={f} />
      <SceneNear f={f} />
      <SceneShelter f={f} />
      <Caption phrases={D.phrases} accent="#6b4de6" ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
