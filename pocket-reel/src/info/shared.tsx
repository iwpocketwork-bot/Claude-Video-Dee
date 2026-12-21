import React from 'react';
import {font} from './kit';

export const Panel: React.FC<{id: string; y?: number; h?: number; fill?: string; stroke?: string; children: React.ReactNode}> = ({id, y = 470, h = 800, fill = 'rgba(255,255,255,.6)', stroke, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={60} y={y} width={960} height={h} rx={60} />
    </clipPath>
    <rect x={60} y={y} width={960} height={h} rx={60} fill={fill} stroke={stroke} strokeWidth={stroke ? 3 : 0} />
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

export const Sun: React.FC<{f: number; r?: number}> = ({f, r = 60}) => (
  <g>
    <circle r={r * 1.7 + Math.sin(f / 8) * 5} fill="rgba(255,194,51,.25)" />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-5} y={-r * 1.55} width={10} height={r * 0.45} rx={5} fill="#ffb703" transform={`rotate(${i * 30 + f * 1.2})`} />
    ))}
    <circle r={r} fill="#ffc233" />
  </g>
);

export const Cloud: React.FC<{s?: number; fill?: string}> = ({s = 1, fill = '#fff'}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={20} rx={150} ry={46} fill={fill} />
    <circle cx={-60} cy={-6} r={56} fill={fill} />
    <circle cx={18} cy={-34} r={74} fill={fill} />
    <circle cx={88} cy={0} r={50} fill={fill} />
  </g>
);

/** simple round face. mood: happy | sad | hot | tired */
export const Face: React.FC<{r?: number; mood?: 'happy' | 'sad' | 'hot' | 'ok'; skin?: string; blink?: boolean}> = ({r = 100, mood = 'happy', skin = '#f2c09a', blink}) => {
  const e = blink ? 0.1 : 1;
  return (
    <g>
      <circle r={r} fill={mood === 'hot' ? '#ff7b6b' : skin} />
      <ellipse cx={-r * 0.36} cy={-r * 0.1} rx={r * 0.09} ry={r * 0.12 * e} fill="#2b2b3a" />
      <ellipse cx={r * 0.36} cy={-r * 0.1} rx={r * 0.09} ry={r * 0.12 * e} fill="#2b2b3a" />
      {mood === 'happy' && <path d={`M${-r * 0.3} ${r * 0.28} Q0 ${r * 0.6} ${r * 0.3} ${r * 0.28}`} stroke="#2b2b3a" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />}
      {mood === 'ok' && <path d={`M${-r * 0.25} ${r * 0.38} H${r * 0.25}`} stroke="#2b2b3a" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />}
      {mood === 'sad' && <path d={`M${-r * 0.3} ${r * 0.5} Q0 ${r * 0.2} ${r * 0.3} ${r * 0.5}`} stroke="#2b2b3a" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />}
      {mood === 'hot' && <ellipse cy={r * 0.42} rx={r * 0.2} ry={r * 0.26} fill="#7a1f1f" />}
      <ellipse cx={-r * 0.62} cy={r * 0.2} rx={r * 0.13} ry={r * 0.08} fill="#ff9db0" opacity={0.6} />
      <ellipse cx={r * 0.62} cy={r * 0.2} rx={r * 0.13} ry={r * 0.08} fill="#ff9db0" opacity={0.6} />
    </g>
  );
};

export const Pill: React.FC<{x: number; y: number; w: number; text: string; fill: string; color?: string; size?: number; s?: number}> = ({x, y, w, text, fill, color = '#fff', size = 42, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-w / 2} y={-size * 1.05} width={w} height={size * 2.1} rx={size * 1.05} fill={fill} />
    <text y={size * 0.36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={color}>
      {text}
    </text>
  </g>
);

export const Sparkle: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#fff'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill={color} />
);
