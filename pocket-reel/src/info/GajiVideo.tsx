import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import vo from '../../public/vo/info_gaji.json';
import {Caption, Sfx, Steps, Tag, Title, VoData, fr, k, vis, font, useSpr, money} from './kit';

const D = vo as VoData;
const P = (i: number) => fr(D.phrases[i].start);
const E = (i: number) => fr(D.phrases[i].end);
export const GAJI_TOTAL = fr(D.duration) + 50;

const INK = '#14213d';
const TEAL = '#1f9d8b';
const ORANGE = '#f28c28';
const GREEN = '#6c5ce7';
const RED = '#e63946';
const SAL = 3000;

const Coin: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 38, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#ffc83d" />
    <circle r={r * 0.74} fill="none" stroke="#e8a317" strokeWidth={5} />
    <text y={r * 0.3} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={r * 0.85} fill="#c98a0a">
      $
    </text>
  </g>
);

const Wallet: React.FC = () => (
  <g>
    <rect x={-210} y={-120} width={420} height={260} rx={44} fill="#2b3a67" />
    <rect x={-210} y={-120} width={420} height={90} rx={44} fill="#3c4f8a" />
    <rect x={60} y={-20} width={170} height={96} rx={34} fill="#ffd166" />
    <circle cx={110} cy={28} r={16} fill="#2b3a67" />
  </g>
);

// ----- scene 1 : hook (gaji hilang) -----
const SceneHook: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, 0, P(3) - 2, 8);
  const inn = useSpr(0, 11, 130);
  const drain = k(f, P(1) + 4, P(2) + 10);
  const amt = SAL * (1 - drain);
  const q = useSpr(P(2) + 2, 9, 200);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform={`translate(540 1000) scale(${inn})`}>
        <Wallet />
        {/* coins leaving the wallet */}
        {Array.from({length: 9}).map((_, i) => {
          const st = P(1) + 2 + i * 5;
          const t = Math.max(0, f - st);
          if (t <= 0) return null;
          const x = -120 + i * 38 + t * (i % 2 ? 7 : -7);
          const y = -150 - t * 14 + t * t * 0.6;
          return <Coin key={i} x={x} y={y} r={30} rot={t * 14} />;
        })}
      </g>
      <g transform="translate(540 700)" opacity={k(f, 4, 16)}>
        <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={170} fill={amt < 400 ? RED : INK} letterSpacing={-6} style={{fontVariantNumeric: 'tabular-nums'}}>
          {money(amt)}
        </text>
        <text y={64} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={40} fill="#6b7a99" letterSpacing={6}>
          {drain > 0.5 ? 'HUJUNG BULAN' : 'GAJI SEBULAN'}
        </text>
      </g>
      {[0, 1, 2].map((i) => (
        <text key={i} x={300 + i * 240} y={1330 - Math.sin(f / 6 + i) * 10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={150} fill={RED} opacity={q * 0.9} transform={`rotate(${(i - 1) * 10} ${300 + i * 240} 1280)`}>
          ?
        </text>
      ))}
    </svg>
  );
};

// ----- scene 2 : rumus 50/30/20 -----
const SceneRule: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(3) - 2, P(6) + 4, 10);
  const cards: [string, string, string, number][] = [
    ['50', 'KEPERLUAN', TEAL, P(4)],
    ['30', 'KEHENDAK', ORANGE, P(5)],
    ['20', 'SIMPANAN', GREEN, P(6) - 14],
  ];
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      {cards.map(([n, label, c, at], i) => {
        const s = k(f, at - 4, at + 14);
        const y = 540 + i * 270;
        return (
          <g key={i} transform={`translate(${(1 - s) * (i % 2 ? 700 : -700)} 0)`} opacity={s}>
            <rect x={90} y={y} width={900} height={230} rx={48} fill={c} />
            <text x={150} y={y + 168} fontFamily={font} fontWeight={900} fontSize={170} fill="#fff" letterSpacing={-5}>
              {n}
              <tspan fontSize={80}>%</tspan>
            </text>
            <text x={930} y={y + 132} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={54} fill="rgba(255,255,255,.95)" letterSpacing={3}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ----- scene 3 : donut + rows -----
const Icon: React.FC<{kind: string; c: string}> = ({kind, c}) => {
  if (kind === 'house')
    return (
      <g fill={c}>
        <polygon points="0,-18 20,-2 -20,-2" />
        <rect x={-14} y={-2} width={28} height={20} rx={3} />
      </g>
    );
  if (kind === 'bowl')
    return (
      <g fill={c}>
        <path d="M-20 -2 H20 Q18 18 0 18 Q-18 18 -20 -2 Z" />
        <rect x={-3} y={-18} width={6} height={14} rx={3} />
        <rect x={7} y={-18} width={6} height={14} rx={3} />
      </g>
    );
  if (kind === 'bolt') return <polygon points="4,-20 -12,4 -2,4 -6,20 12,-6 2,-6" fill={c} />;
  if (kind === 'party')
    return (
      <g fill={c}>
        <polygon points="-16,18 0,-18 16,18" />
        <circle cx={14} cy={-14} r={4} />
        <circle cx={-16} cy={-10} r={3.5} />
      </g>
    );
  return <polygon points="0,-20 6,-6 20,-6 9,3 13,18 0,10 -13,18 -9,3 -20,-6 -6,-6" fill={c} />;
};

const Chip: React.FC<{x: number; y: number; text: string; icon: string; c: string; at: number}> = ({x, y, text, icon, c, at}) => {
  const f = useCurrentFrame();
  const s = k(f, at, at + 12);
  const w = text.length * 22 + 100;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s}>
      <rect x={0} y={-34} width={w} height={68} rx={34} fill="#fff" stroke={c} strokeWidth={5} />
      <g transform="translate(40 0)">
        <Icon kind={icon} c={c} />
      </g>
      <text x={72} y={11} fontFamily={font} fontWeight={800} fontSize={33} fill={INK}>
        {text}
      </text>
    </g>
  );
};

const SceneSplit: React.FC<{f: number}> = ({f}) => {
  const o = vis(f, P(6) - 4, P(17) + 6, 6);
  const R = 180;
  const C = 2 * Math.PI * R;
  const seg = [
    {c: TEAL, p: 0.5, a: P(6), b: E(6)},
    {c: ORANGE, p: 0.3, a: P(11), b: E(11)},
    {c: GREEN, p: 0.2, a: P(14), b: E(14)},
  ];
  let off = 0;
  const arcs = seg.map((s) => {
    const len = s.p * C * k(f, s.a, s.b);
    const el = (
      <circle key={s.c} r={R} fill="none" stroke={s.c} strokeWidth={84} strokeDasharray={`${len} ${C}`} strokeDashoffset={-off * C} transform="rotate(-90)" />
    );
    off += s.p;
    return el;
  });
  const row = (i: number, y: number, c: string, pct: string, name: string, amt: number, at: number, chips: (y: number) => React.ReactNode) => {
    const s = k(f, at - 4, at + 14);
    return (
      <g key={i} transform={`translate(0 ${(1 - s) * 50})`} opacity={s}>
        <rect x={60} y={y} width={960} height={150} rx={38} fill="#fff" />
        <rect x={60} y={y} width={22} height={150} rx={11} fill={c} />
        <text x={115} y={y + 64} fontFamily={font} fontWeight={900} fontSize={50} fill={c}>
          {pct} {name}
        </text>
        <text x={985} y={y + 64} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={54} fill={INK} style={{fontVariantNumeric: 'tabular-nums'}}>
          {money(amt)}
        </text>
        {chips(y)}
      </g>
    );
  };
  const a1 = SAL * 0.5 * k(f, P(10), E(10) - 4);
  const a2 = SAL * 0.3 * k(f, P(13), E(13) - 4);
  const a3 = SAL * 0.2 * k(f, P(16), E(16) - 4);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <g transform="translate(540 650)">
        <circle r={R} fill="none" stroke="rgba(20,33,61,.08)" strokeWidth={84} />
        {arcs}
        <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK} letterSpacing={-1}>
          {money(SAL)}
        </text>
        <text y={44} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={30} fill="#6b7a99" letterSpacing={5}>
          GAJI
        </text>
      </g>
      <g transform={`translate(0 0)`}>
        {row(0, 890, TEAL, '50%', 'Keperluan', a1, P(6), (y) => (
          <>
            <Chip x={115} y={y + 108} text="Sewa" icon="house" c={TEAL} at={P(7)} />
            <Chip x={330} y={y + 108} text="Makan" icon="bowl" c={TEAL} at={P(8)} />
            <Chip x={565} y={y + 108} text="Bil" icon="bolt" c={TEAL} at={P(9)} />
          </>
        ))}
        {row(1, 1050, ORANGE, '30%', 'Kehendak', a2, P(11), (y) => (
          <>
            <Chip x={115} y={y + 108} text="Makan luar" icon="bowl" c={ORANGE} at={P(12)} />
            <Chip x={455} y={y + 108} text="Hiburan" icon="party" c={ORANGE} at={P(12) + 18} />
          </>
        ))}
        {row(2, 1210, GREEN, '20%', 'Simpanan', a3, P(14), (y) => (
          <Chip x={115} y={y + 108} text="Simpan dulu" icon="star" c={GREEN} at={P(15)} />
        ))}
      </g>
    </svg>
  );
};

// ----- scene 4 : savings grow -----
const SceneGrow: React.FC<{f: number}> = ({f}) => {
  const a = P(17);
  const o = k(f, a, a + 10);
  const months = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun'];
  const bars = months.map((m, i) => {
    const s = k(f, a + 6 + i * 9, a + 24 + i * 9);
    const h = (i + 1) * 68 * s;
    return (
      <g key={m} transform={`translate(${130 + i * 140} 0)`}>
        <rect x={0} y={1180 - h} width={104} height={h} rx={22} fill={GREEN} opacity={0.85 + i * 0.03} />
        <text x={52} y={1230} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={32} fill="#6b7a99">
          {m}
        </text>
        {s > 0.6 && (
          <text x={52} y={1180 - h - 18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill={GREEN}>
            {(i + 1) * 600}
          </text>
        )}
      </g>
    );
  });
  const total = 3600 * k(f, a + 6, a + 66);
  const fin = useSpr(P(19), 11, 150);
  const fin2 = useSpr(P(20), 11, 150);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity: o}}>
      <line x1={90} y1={1180} x2={990} y2={1180} stroke="rgba(20,33,61,.2)" strokeWidth={5} strokeLinecap="round" />
      {bars}
      <g transform="translate(540 640)">
        <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill={GREEN} letterSpacing={-4} style={{fontVariantNumeric: 'tabular-nums'}}>
          {money(total)}
        </text>
        <text y={58} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={36} fill="#6b7a99" letterSpacing={4}>
          6 BULAN × RM 600
        </text>
      </g>
      {[0, 1, 2].map((i) => {
        const t = Math.max(0, f - (a + 40 + i * 10));
        return <Coin key={i} x={150 + i * 70} y={900 - ((t * 4) % 170)} r={34} rot={t * 10} />;
      })}
      <g transform={`translate(540 1300)`}>
        <g transform={`translate(-262 0) scale(${fin})`} opacity={fin}>
          <rect x={-200} y={-48} width={400} height={96} rx={48} fill={GREEN} />
          <text y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#fff" letterSpacing={2}>
            SIMPAN DULU
          </text>
        </g>
        <g opacity={fin2}>
          <path d="M-22 0 H10 M-2 -14 L12 0 L-2 14" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform={`translate(262 0) scale(${fin2})`} opacity={fin2}>
          <rect x={-205} y={-48} width={410} height={96} rx={48} fill={ORANGE} />
          <text y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#fff" letterSpacing={2}>
            BARU BELANJA
          </text>
        </g>
      </g>
    </svg>
  );
};

export const GajiVideo: React.FC = () => {
  const f = useCurrentFrame();
  const stepAt = [P(6), P(11), P(14)];
  const active = stepAt.reduce((acc, a, i) => (f >= a ? i : acc), -1);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fff3d6 0%,#ffe9c2 55%,#ffd9a8 100%)', overflow: 'hidden'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((i * 241) % 1000) - 40, top: 420 + ((i * 313) % 1000) + Math.sin(f / 30 + i) * 14, width: 90 + (i % 3) * 40, height: 90 + (i % 3) * 40, borderRadius: '50%', background: 'rgba(255,255,255,.3)'}} />
      ))}
      <Audio src={staticFile('vo/info_gaji.mp3')} volume={1} />
      <Audio src={staticFile('music_subclair.mp3')} volume={0.09} />
      <Sfx
        list={[
          [4, 'pop'],
          [P(1) + 4, 'whoosh', 0.3],
          [P(2) + 2, 'impact', 0.3],
          [P(3), 'whoosh'],
          [P(4), 'pop'],
          [P(5), 'pop'],
          [P(6) - 14, 'pop'],
          [P(6), 'swipe', 0.3],
          [P(7), 'tick'],
          [P(8), 'tick'],
          [P(9), 'tick'],
          [P(10), 'ding', 0.3],
          [P(11), 'swipe', 0.3],
          [P(13), 'ding', 0.3],
          [P(14), 'swipe', 0.3],
          [P(16), 'ding', 0.3],
          [P(17), 'whoosh'],
          [P(19), 'pop'],
          [P(20), 'pop'],
        ]}
      />
      <Tag label="DUIT & KEWANGAN" color={TEAL} />
      <Title
        ink={INK}
        items={[
          {text: 'Gaji ke mana\nhilang?', a: 0, b: P(3) - 2, size: 100, color: INK},
          {text: 'Rumus 50 · 30 · 20', a: P(3), b: P(6), size: 78, color: TEAL},
          {text: 'Keperluan 50%', a: P(6), b: P(11), size: 74, color: TEAL},
          {text: 'Kehendak 30%', a: P(11), b: P(14), size: 74, color: ORANGE},
          {text: 'Simpanan 20%', a: P(14), b: P(17), size: 74, color: GREEN},
          {text: 'Buat setiap bulan', a: P(17), b: P(19) - 4, size: 80, color: INK},
          {text: 'Simpan dulu,\nbaru belanja', a: P(19) - 4, b: GAJI_TOTAL + 5, size: 92, color: GREEN},
        ]}
      />
      {f >= P(6) && f < P(17) && <Steps n={3} active={active} color={TEAL} at={stepAt} />}
      <SceneHook f={f} />
      <SceneRule f={f} />
      <SceneSplit f={f} />
      <SceneGrow f={f} />
      <Caption phrases={D.phrases} accent={TEAL} ink={INK} bottom={400} />
    </AbsoluteFill>
  );
};
