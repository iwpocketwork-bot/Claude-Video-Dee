import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/300-italic.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/playfair-display/700.css';
import {CameraRig, Room, Shot} from '../world/Room';
import {Glass, io, k, mix3, useSpring, W} from '../world/ui';
import {SETS, Tip, TipsSet, Visual} from './data';

// Style 03 "3D World" info video: one Pocket tips infographic → 45 s, 9:16.
// The night-blue 3D studio stays alive behind (camera moves to a new spot for every tip, soft focus),
// frosted-glass cards carry the content.
const s = (x: number) => Math.round(x * 30);
const T = {intro: 0, tip0: s(5), tipLen: s(6), pro: s(35), end: s(41)};
export const TIPS3D_TOTAL = s(45);
const tipAt = (i: number) => T.tip0 + i * T.tipLen;

// camera stops: intro dolly, five tips around the room, pro tip at the laptop, end wide
const SHOTS: Shot[] = [
  {pos: [0, 1.6, 4.9], target: [0, 1.25, -0.6], fov: 52},
  {pos: [0, 1.15, 2.9], target: [0, 0.85, -0.3], fov: 52},
  {pos: [-1.25, 1.65, 1.35], target: [-2.55, 1.6, -1.25], fov: 48},
  {pos: [0.5, 1.75, 2.2], target: [0, 1.9, -1.6], fov: 50},
  {pos: [1.25, 1.65, 1.35], target: [2.55, 1.6, -1.25], fov: 48},
  {pos: [0.4, 0.85, 1.6], target: [0.1, 0.5, 0.45], fov: 46},
  {pos: [-0.9, 1.4, 2.4], target: [0.2, 0.9, -0.6], fov: 50},
  {pos: [0, 0.75, 1.1], target: [0, 0.5, 0.2], fov: 46},
  {pos: [0, 1.5, 3.6], target: [0, 1.1, -0.6], fov: 52},
];
// frame at which the camera reaches each stop (moves take 30 frames)
const STOPS = [0, T.tip0 - 10, tipAt(1) - 10, tipAt(2) - 10, tipAt(3) - 10, tipAt(4) - 10, T.pro - 40, T.pro - 6, T.end];
const useShot = (): Shot => {
  const f = useCurrentFrame();
  let i = 0;
  for (let j = 1; j < STOPS.length; j++) if (f >= STOPS[j] - 30) i = j;
  if (i === 0) return SHOTS[0];
  const prev = SHOTS[i - 1];
  const cur = SHOTS[i];
  const t = i === 1 ? k(f, 0, STOPS[1], io) : k(f, STOPS[i] - 30, STOPS[i], io);
  return {pos: mix3(prev.pos, cur.pos, t), target: mix3(prev.target, cur.target, t), fov: (prev.fov ?? 50) + ((cur.fov ?? 50) - (prev.fov ?? 50)) * t};
};

const World: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const shot = useShot();
  const blur = interpolate(f, [T.tip0 - 20, T.tip0, T.end, T.end + 20], [0, 6, 6, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{filter: `blur(${blur}px) brightness(${1 - blur * 0.035})`}}>
      <ThreeCanvas width={width} height={height} gl={{antialias: true}}>
        <CameraRig {...shot} />
        <Room />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

const Vignette: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(0,0,0,.6) 100%)', pointerEvents: 'none'}} />;

/** logo + category, persistent */
const Header: React.FC<{set: TipsSet}> = ({set}) => {
  const f = useCurrentFrame();
  const v = k(f, 6, 20) * (1 - k(f, T.end - 6, T.end + 6));
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 86, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: v}}>
      <Img src={staticFile('logo-white.png')} style={{height: 48}} />
      <div style={{textAlign: 'right', fontFamily: W.font, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: '#fff', lineHeight: 1.4}}>
        {set.category.toUpperCase()}
        <br />
        <span style={{color: W.lime}}>TIPS #{set.no}</span>
      </div>
    </div>
  );
};

/** 5-step progress under the header while the tips run */
const Progress: React.FC = () => {
  const f = useCurrentFrame();
  const vis = k(f, T.tip0 - 6, T.tip0 + 8) * (1 - k(f, T.pro - 6, T.pro + 6));
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 200, display: 'flex', gap: 12, opacity: vis}}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.18)', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${k(f, tipAt(i), tipAt(i) + T.tipLen, (x) => x) * 100}%`, background: W.lime}} />
        </div>
      ))}
    </div>
  );
};

const Intro: React.FC<{set: TipsSet}> = ({set}) => {
  const f = useCurrentFrame();
  const chip = useSpring(12, 14, 160);
  const out = k(f, T.tip0 - 12, T.tip0);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 500, opacity: 1 - out, filter: `blur(${out * 12}px)`, transform: `translateY(${-out * 40}px)`}}>
      <div style={{display: 'inline-block', transform: `scale(${chip})`, transformOrigin: '0 50%'}}>
        <Glass radius={40} style={{padding: '12px 28px', fontSize: 28, fontWeight: 600, letterSpacing: 2}}>
          {set.category.toUpperCase()} · TIPS #{set.no}
        </Glass>
      </div>
      <div style={{marginTop: 34, fontFamily: W.font, fontWeight: 800, fontSize: set.title.join(' ').length > 28 ? 92 : 112, lineHeight: 1.05, letterSpacing: -3, color: '#fff', textShadow: '0 10px 40px rgba(0,0,0,.5)'}}>
        {set.title.map((ln, li) =>
          <div key={li}>
            {ln.split(' ').map((w, wi) => {
              const at = 24 + (li * 4 + wi) * 5;
              const v = k(f, at, at + 12);
              const accent = li === 0 && wi === 0;
              return (
                <span key={wi} style={{display: 'inline-block', marginRight: '0.24em', opacity: v, filter: `blur(${(1 - v) * 12}px)`, transform: `translateY(${(1 - v) * 30}px)`, color: accent ? W.lime : '#fff'}}>
                  {w}
                </span>
              );
            })}
          </div>,
        )}
      </div>
      <div style={{width: 200 * k(f, 70, 100, io), height: 6, borderRadius: 3, background: W.lime, marginTop: 36}} />
    </div>
  );
};

// ------------------------------------------------------------------ tip visuals
const VisualBox: React.FC<{v: Visual; at: number}> = ({v, at}) => {
  const f = useCurrentFrame();
  if (v.kind === 'swatch') {
    const ws = v.widths ?? v.colors.map(() => 1);
    return (
      <div style={{display: 'flex', height: '100%', gap: 6}}>
        {v.colors.map((c, i) => {
          const g = k(f, at + 14 + i * 5, at + 30 + i * 5);
          return (
            <div key={i} style={{flex: ws[i], position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${g * 100}%`, background: c, borderRadius: 16}} />
              {v.widths && <div style={{position: 'absolute', left: 12, bottom: 12, fontFamily: W.font, fontWeight: 800, fontSize: 30, color: '#fff', opacity: k(f, at + 40 + i * 6, at + 48 + i * 6)}}>{v.widths[i]}%</div>}
            </div>
          );
        })}
      </div>
    );
  }
  if (v.kind === 'readable') {
    const a = k(f, at + 14, at + 26);
    const b = k(f, at + 34, at + 46);
    return (
      <div style={{display: 'flex', height: '100%', gap: 14}}>
        <div style={{flex: 1, borderRadius: 18, background: '#f8f1df', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: a, transform: `scale(${0.9 + a * 0.1})`}}>
          <div style={{fontFamily: W.font, fontWeight: 700, fontSize: 52, color: '#111'}}>Teks Jelas</div>
          <div style={{fontFamily: W.font, fontWeight: 800, fontSize: 40, color: '#1a9b4b', marginTop: 10}}>✓</div>
        </div>
        <div style={{flex: 1, borderRadius: 18, background: '#f2f2f2', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: b, transform: `scale(${0.9 + b * 0.1})`}}>
          <div style={{fontFamily: W.font, fontWeight: 400, fontSize: 52, color: '#dcdcd6'}}>Teks Kabur</div>
          <div style={{fontFamily: W.font, fontWeight: 800, fontSize: 40, color: '#ff6a3d', marginTop: 10}}>✗</div>
        </div>
      </div>
    );
  }
  if (v.kind === 'photo') {
    const z = interpolate(f, [at, at + T.tipLen], [1.08, 1.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return <Img src={staticFile(v.src)} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 20, transform: `scale(${z})`}} />;
  }
  if (v.kind === 'drone') return <div style={{height: '100%', borderRadius: 20, background: '#86a560'}} />; // drone view lives in the Frames style
  // font specimen
  const sp = k(f, at + 12, at + 26);
  const spacing = v.italic ? interpolate(f, [at + 30, at + 70], [-6, 18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : -4;
  return (
    <div style={{height: '100%', borderRadius: 20, background: '#f6f1e7', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40}}>
      <div style={{fontFamily: v.family, fontWeight: v.weight, fontStyle: v.italic ? 'italic' : 'normal', fontSize: 230 * (v.size ?? 1), lineHeight: 1, letterSpacing: spacing, color: '#111', opacity: sp, transform: `scale(${0.85 + sp * 0.15})`}}>Aa</div>
      {v.size && <div style={{fontFamily: v.family, fontWeight: 400, fontSize: 60, color: '#555', opacity: k(f, at + 34, at + 44)}}>aa</div>}
    </div>
  );
};

const TipCard: React.FC<{tip: Tip; i: number}> = ({tip, i}) => {
  const f = useCurrentFrame();
  const at = tipAt(i);
  const sp = useSpring(at + 2, 15, 120);
  const num = useSpring(at + 8, 11, 200);
  const out = k(f, at + T.tipLen - 8, at + T.tipLen + 2);
  const fl = Math.sin((f - at) / 26) * 2;
  return (
    <div style={{position: 'absolute', left: 60, top: 380, width: 960, perspective: 1600, opacity: Math.min(1, sp * 1.4) * (1 - out)}}>
      <div style={{transform: `rotateX(${6 + fl + (1 - sp) * 25}deg) rotateY(${(i % 2 ? 8 : -8) * (1 - sp * 0.6)}deg) translateY(${(1 - sp) * 120}px) scale(${0.85 + sp * 0.15})`, filter: `blur(${(1 - sp) * 10 + out * 12}px)`}}>
        <Glass radius={44} style={{padding: 44}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <div style={{flex: 'none', width: 120, height: 120, borderRadius: 60, background: W.lime, color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: W.font, fontWeight: 800, fontSize: 52, transform: `scale(${num}) rotate(${(1 - num) * -40}deg)`, boxShadow: `0 0 40px ${W.lime}66`}}>{('0' + (i + 1)).slice(-2)}</div>
            <div style={{fontFamily: W.font, fontWeight: 700, fontSize: tip.title.length > 16 ? 56 : 66, lineHeight: 1.1, letterSpacing: -1.5}}>{tip.title}</div>
          </div>
          <div style={{fontFamily: W.font, fontWeight: 400, fontSize: 38, lineHeight: 1.4, color: 'rgba(255,255,255,.88)', marginTop: 30, opacity: k(f, at + 16, at + 28), transform: `translateY(${(1 - k(f, at + 16, at + 28)) * 16}px)`}}>{tip.desc}</div>
          <div style={{height: 540, marginTop: 36, borderRadius: 22, overflow: 'hidden', background: 'rgba(0,0,0,.18)', padding: tip.visual.kind === 'photo' ? 0 : 14}}>
            <VisualBox v={tip.visual} at={at} />
          </div>
        </Glass>
      </div>
    </div>
  );
};

const Pro: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const sp = useSpring(T.pro + 2, 14, 130);
  const out = k(f, T.end - 8, T.end + 4);
  const words = text.split(' ');
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 640, opacity: Math.min(1, sp * 1.4) * (1 - out), transform: `translateY(${(1 - sp) * 100}px) scale(${0.88 + sp * 0.12})`, filter: `blur(${out * 12}px)`}}>
      <Glass radius={44} style={{padding: '48px 48px 54px', background: 'linear-gradient(135deg, rgba(10,12,20,.82), rgba(20,24,40,.72))', border: `2px solid ${W.lime}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <svg width={96} height={96} viewBox="0 0 48 48">
            <circle cx={24} cy={24} r={22} fill="none" stroke={W.lime} strokeWidth={2} />
            <path d="M24 12a8 8 0 0 0-5 14.2V30h10v-3.8A8 8 0 0 0 24 12z M20 33h8 M21 36h6" fill="none" stroke={W.lime} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 10))} />
          </svg>
          <div style={{fontFamily: W.font, fontWeight: 700, fontSize: 64, color: W.lime}}>Pro tip:</div>
        </div>
        <div style={{fontFamily: W.font, fontWeight: 500, fontSize: 46, lineHeight: 1.4, color: '#fff', marginTop: 28}}>
          {words.map((w, i) => {
            const v = k(f, T.pro + 20 + i * 3, T.pro + 30 + i * 3);
            return (
              <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: v, filter: `blur(${(1 - v) * 8}px)`}}>
                {w}
              </span>
            );
          })}
        </div>
      </Glass>
    </div>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const t = k(f, T.end + 4, T.end + 18);
  const logo = useSpring(T.end + 40, 14, 140);
  const fade = k(f, TIPS3D_TOTAL - 14, TIPS3D_TOTAL - 1);
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 720, textAlign: 'center', fontFamily: W.font, color: '#fff', opacity: t, transform: `translateY(${(1 - t) * 30}px)`}}>
        <div style={{fontWeight: 700, fontSize: 70, letterSpacing: -1.5}}>
          Follow untuk <span style={{color: W.lime}}>tips</span> lagi
        </div>
        <div style={{fontWeight: 500, fontSize: 34, color: 'rgba(255,255,255,.75)', marginTop: 16}}>@pocket_production</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.85 + logo * 0.15})`}}>
        <Img src={staticFile('logo-white.png')} style={{width: 300}} />
      </div>
    </AbsoluteFill>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [2, 'min_whoosh', 0.5],
  [24, 'pop', 0.4],
  ...[0, 1, 2, 3, 4].map((i) => [tipAt(i), 'min_whoosh', 0.4] as Cue),
  ...[0, 1, 2, 3, 4].map((i) => [tipAt(i) + 8, 'pop', 0.45] as Cue),
  [T.pro, 'min_swish', 0.45],
  [T.pro + 4, 'shimmer', 0.35],
  [T.end, 'min_whoosh', 0.5],
  [T.end + 40, 'min_chime', 0.5],
];

export const ReelTips3D: React.FC<{setId: string}> = ({setId}) => {
  const set = SETS.find((x) => x.id === setId) ?? SETS[0];
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['300 40px Poppins', 'italic 300 40px Poppins', '400 40px Poppins', '500 40px Poppins', '600 40px Poppins', '700 40px Poppins', '800 40px Poppins', '700 40px "Playfair Display"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#06080e'}}>
      <Audio src={staticFile('music_subclair.mp3')} volume={(fr) => interpolate(fr, [0, 15, TIPS3D_TOTAL - 30, TIPS3D_TOTAL - 1], [0, 0.5, 0.5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <World />
      <Vignette />
      <Header set={set} />
      <Progress />
      {f < T.tip0 + 4 && <Intro set={set} />}
      {set.tips.map((tip, i) => (f >= tipAt(i) - 2 && f < tipAt(i) + T.tipLen + 4 ? <TipCard key={i} tip={tip} i={i} /> : null))}
      {f >= T.pro - 2 && f < T.end + 6 && <Pro text={set.pro} />}
      {f >= T.end - 2 && <End />}
    </AbsoluteFill>
  );
};
