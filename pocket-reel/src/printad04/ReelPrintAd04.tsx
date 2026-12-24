import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/700-italic.css';
import '@fontsource/playfair-display/800.css';
import '@fontsource/playfair-display/900.css';
import '@fontsource/playfair-display/900-italic.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/special-elite/400.css';
import {io, k, Masthead, P, Paper, PrintCaption, Stamp, Strike, useSpr} from './kit';

// Style 05b — Print Ad overlay, No. 04 "Nota Soft Selling": the AI raya film "Janji" plays in the frame,
// each story beat gets a note (hook, storytelling, emosi, jiwa & rasa, masa, walaupun AI). Bahasa Melayu.
const FPS = 30;
const s = (x: number) => Math.round(x * FPS);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// edit decision list (source seconds → output seconds); first one is voice over a black frame
type Seg = {src: [number, number]; at: number; audioOnly?: boolean};
const SEGS: Seg[] = [
  {src: [25.25, 27.2], at: 0.6, audioOnly: true},
  {src: [0.0, 14.8], at: 3.2},
  {src: [23.03, 39.75], at: 18.0},
  {src: [52.05, 57.5], at: 34.9},
  {src: [59.5, 66.0], at: 40.7},
];
const VIDEO_END = s(47.2);
const OUTRO = s(10.5);
export const PRINTAD04_TOTAL = VIDEO_END + OUTRO;
export const CREDIT_FILM = 'Janji — arahan oleh Shazrol Suhaime';
const L = 70;

// frame: 16:9 film inside the paper frame
const FW = 980;
const FH = Math.round((FW * 9) / 16);
const FX = (1080 - FW) / 2;
const FY = 610;
const Z = FY + FH + 96; // bottom zone (caption at 1790)

const SEC = {hook: 0, story: s(9.0), emosi: s(18.0), jiwa: s(34.9), masa: s(40.7)};
const PHRASES: [number, number][] = [[6, 9], [10, 16], [17, 24], [25, 28], [29, 34], [35, 40], [41, 43], [44, 45], [46, 49], [50, 54]];

const Label: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: P.sans, fontWeight: 700, fontSize: 22, letterSpacing: 6, color: P.ink, ...style}}>{children}</div>
);
const Type: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: P.type, fontSize: 30, color: P.ink, lineHeight: 1.35, ...style}}>{children}</div>
);
const Sheet: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'relative', background: '#f6f1e5', border: `3px solid ${P.ink}`, boxShadow: '8px 10px 0 rgba(40,30,10,.18)', padding: 22, boxSizing: 'border-box', ...style}}>{children}</div>
);
const Block: React.FC<{from: number; to: number; children: React.ReactNode; style?: React.CSSProperties}> = ({from, to, children, style}) => {
  const g = useCurrentFrame();
  if (g < from - 2 || g > to + 10) return null;
  const v = k(g, from, from + 8) * (1 - k(g, to, to + 8));
  return <div style={{position: 'absolute', opacity: v, filter: `blur(${(1 - v) * 8}px)`, ...style}}>{children}</div>;
};
/** serif words rising out of blur at explicit frames */
type Wd = [string, number, React.CSSProperties?];
const Line: React.FC<{w: Wd[]; size: number; italic?: boolean; weight?: number; color?: string; style?: React.CSSProperties}> = ({w, size, italic, weight = 900, color = P.ink, style}) => {
  const g = useCurrentFrame();
  return (
    <div style={{fontFamily: P.serif, fontWeight: weight, fontStyle: italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.01, color, ...style}}>
      {w.map(([t, at, st], i) =>
        t === '\n' ? (
          <br key={i} />
        ) : (
          <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: k(g, at, at + 9), filter: `blur(${(1 - k(g, at, at + 9)) * 10}px)`, transform: `translateY(${(1 - k(g, at, at + 9)) * 14}px)`, ...st}}>
            {t}
          </span>
        ),
      )}
    </div>
  );
};
const seq = (text: string, at: number, step = 4, st?: Record<number, React.CSSProperties>): Wd[] =>
  text.split(' ').map((t, i) => (t === '/' ? ['\n', 0] : [t, at + i * step, st?.[i]]));
const red: React.CSSProperties = {color: P.red};

// ------------------------------------------------------------------ headline zone: one note per beat
const Headlines: React.FC = () => (
  <>
    <Block from={s(0.2)} to={SEC.story} style={{left: L, right: L, top: 200}}>
      <Label>NOTA 1 · HOOK</Label>
      <Line w={seq('Suara dulu. / Gambar kemudian.', s(0.6), 5, {3: red, 4: red})} size={84} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.story} to={SEC.emosi} style={{left: L, right: L, top: 200}}>
      <Label>NOTA 2 · STORYTELLING</Label>
      <Line w={seq('Kenalkan watak. / Bagi impian kecil.', SEC.story + 4, 5, {4: red, 5: red})} size={78} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.emosi} to={SEC.jiwa} style={{left: L, right: L, top: 200}}>
      <Label>NOTA 3 · EMOSI</Label>
      <Line w={seq('Satu ayat / yang buat dada berat.', SEC.emosi + 4, 5, {6: red})} size={80} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.jiwa} to={SEC.masa} style={{left: L, right: L, top: 200}}>
      <Label>NOTA 4 · JIWA & RASA</Label>
      <Line w={seq('Biar senyap. / Biar cahaya bercakap.', SEC.jiwa + 4, 5, {4: red})} size={78} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.masa} to={VIDEO_END} style={{left: L, right: L, top: 200}}>
      <Label>NOTA 5 · MASA</Label>
      <Line w={seq('Tiga puluh tahun. / Tanpa satu ayat.', SEC.masa + 4, 5, {3: red, 4: red})} size={80} style={{marginTop: 14}} />
    </Block>
  </>
);

// ------------------------------------------------------------------ bottom zone graphics
const DONT = ['Logo di saat pertama', '"PROMOSI HEBAT!"', '"Nak video macam ni?"'];
const BEATS = ['Tarik', 'Kenal', 'Sentap', 'Lepas', 'Tandatangan'];

const Bottom: React.FC = () => {
  const g = useCurrentFrame();
  // story arc: dot position per beat
  const beat = interpolate(g, [SEC.story, SEC.story + 20, s(20.3), s(20.3) + 20, SEC.jiwa, SEC.jiwa + 20], [0, 1, 1, 2, 2, 3], cl);
  const year = Math.round(interpolate(g, [s(41.4), s(43.6)], [1996, 2026], {...cl, easing: io}));
  const yearIn = useSpr(g - s(40.9), 14, 140);
  return (
    <>
      {/* A — what a hook must NOT open with */}
      <Block from={s(3.0)} to={SEC.story} style={{left: 110, right: 110, top: Z}}>
        <Sheet style={{height: 390, padding: '20px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>JANGAN MULA DENGAN</Label>
          {DONT.map((t, i) => {
            const at = s(3.6) + i * 16;
            return (
              <div key={t} style={{marginTop: 18, opacity: k(g, at - 6, at + 2)}}>
                <span style={{position: 'relative', display: 'inline-block'}}>
                  <Type style={{fontSize: 34, color: P.inkSoft}}>{t}</Type>
                  {g >= at + 8 && <Strike at={at + 8} thick={7} />}
                </span>
              </div>
            );
          })}
          <Stamp at={s(6.4)} text="TAK BERBAU JUALAN" size={34} rot={-6} style={{right: 26, bottom: 22}} />
        </Sheet>
      </Block>

      {/* B–D — the five-beat story arc, the dot follows the film */}
      <Block from={SEC.story + 4} to={SEC.masa} style={{left: L, right: L, top: Z + 20}}>
        <Label>STRUKTUR CERITA · 5 RENTAK</Label>
        <svg width={940} height={250} style={{marginTop: 10, overflow: 'visible'}}>
          <path d="M20,200 C150,200 180,150 260,130 S420,40 470,40 S600,120 700,170 S860,200 920,190" fill="none" stroke={P.ink} strokeWidth={3} strokeDasharray={1400} strokeDashoffset={1400 * (1 - k(g, SEC.story + 6, SEC.story + 30))} />
          {BEATS.map((b, i) => {
            const pts = [[20, 200], [250, 132], [470, 40], [700, 170], [920, 190]][i];
            const cur = Math.abs(beat - i) < 0.5;
            return (
              <g key={b} opacity={k(g, SEC.story + 10 + i * 4, SEC.story + 18 + i * 4)}>
                <circle cx={pts[0]} cy={pts[1]} r={cur ? 13 : 8} fill={cur ? P.red : P.paper} stroke={P.ink} strokeWidth={3} />
                <text x={i === 4 ? pts[0] + 12 : i === 0 ? pts[0] - 12 : pts[0]} y={pts[1] + (i === 2 ? -26 : 42)} textAnchor={i === 4 ? 'end' : i === 0 ? 'start' : 'middle'} fontFamily="Space Grotesk" fontWeight={700} fontSize={22} letterSpacing={2} fill={cur ? P.red : P.ink}>
                  {b.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 940, height: 400, opacity: 1 - k(g, SEC.jiwa - 8, SEC.jiwa)}}>
          <Stamp at={s(20.4)} text="SENTAP" size={38} rot={-7} style={{left: 360, top: 290}} />
        </div>
        <Type style={{position: 'absolute', left: 0, top: 336, fontSize: 26, color: P.inkSoft, opacity: k(g, SEC.jiwa + 30, SEC.jiwa + 40)}}>Tiada dialog. Lima saat. Cukup.</Type>
      </Block>

      {/* E — 1996 → 2026 */}
      <Block from={s(40.9)} to={VIDEO_END} style={{left: L, right: L, top: Z + 10}}>
        <div style={{textAlign: 'center', opacity: yearIn, transform: `translateY(${(1 - yearIn) * 40}px)`}}>
          <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 200, lineHeight: 1, color: year === 2026 ? P.red : P.ink}}>{year}</div>
          <Label style={{color: P.inkSoft, marginTop: 14}}>MALAM RAYA 1996 → PAGI RAYA 2026</Label>
        </div>
      </Block>
    </>
  );
};

// ------------------------------------------------------------------ framed film
const Framed: React.FC = () => {
  const g = useCurrentFrame();
  const inn = useSpr(g, 16, 120);
  const out = k(g, VIDEO_END - 14, VIDEO_END);
  const opening: [string, number][] = [['Besok', 0.7], ['kalau', 1.04], ['Mak', 1.28], ['dah', 1.44], ['tak', 1.64], ['ada…', 1.86]];
  return (
    <div
      style={{
        position: 'absolute',
        left: FX - 14,
        top: FY - 14,
        width: FW + 28,
        background: '#fbf8f0',
        padding: 14,
        boxShadow: '0 30px 60px rgba(60,40,10,.25), 0 2px 0 rgba(0,0,0,.08)',
        transform: `translateY(${(1 - inn) * 80}px) rotate(${(1 - inn) * -2}deg) scale(${1 - out * 0.06})`,
        opacity: Math.min(1, inn * 1.5) * (1 - out),
      }}
    >
      <div style={{position: 'relative', width: FW, height: FH, overflow: 'hidden', background: '#0b0b0c'}}>
        {SEGS.filter((x) => !x.audioOnly).map((x, i) => {
          const len = s(x.src[1] - x.src[0]);
          return (
            <Sequence key={i} from={s(x.at)} durationInFrames={len} layout="none">
              <SegVideo x={x} len={len} />
            </Sequence>
          );
        })}
        {g < s(3.4) && (
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins', sans-serif", fontWeight: 300, fontSize: 44, color: '#f3e6c8', opacity: 1 - k(g, s(2.7), s(3.2))}}>
            {opening.map(([w, t], i) => (
              <span key={i} style={{marginRight: '0.3em', opacity: k(g, s(t) - 2, s(t) + 8), filter: `blur(${(1 - k(g, s(t) - 2, s(t) + 8)) * 8}px)`}}>
                {w}
              </span>
            ))}
          </div>
        )}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: P.sans, fontSize: 18, letterSpacing: 3, color: P.inkSoft, paddingTop: 10}}>
        <span>FIG. 4 — FILEM RAYA AI</span>
        <span>"JANJI" · SHAZROL SUHAIME</span>
      </div>
    </div>
  );
};
const SegVideo: React.FC<{x: Seg; len: number}> = ({x, len}) => {
  const fr = useCurrentFrame();
  const op = interpolate(fr, [0, 10, len - 8, len], [x.at === 3.2 ? 0 : 1, 1, 1, x.at === 34.9 || x.at === 18.0 ? 1 : 1], cl);
  return <OffthreadVideo src={staticFile('ref/janji_hd.mp4')} startFrom={s(x.src[0])} muted style={{position: 'absolute', inset: 0, width: FW, height: FH, opacity: op}} />;
};

// ------------------------------------------------------------------ outro: walaupun AI → brand last
const Outro: React.FC = () => {
  const g = useCurrentFrame();
  const a = VIDEO_END;
  const fade = k(g, PRINTAD04_TOTAL - 22, PRINTAD04_TOTAL - 2);
  const logo = useSpr(g - a - 200, 12, 140);
  if (g < a - 6) return null;
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <div style={{position: 'absolute', left: L, right: L, top: 430, textAlign: 'center'}}>
        <Label style={{opacity: k(g, a + 4, a + 14)}}>NOTA 6 · WALAUPUN AI</Label>
        <div style={{marginTop: 30}}>
          {['Tiada kamera.', 'Tiada pelakon.'].map((t, i) => (
            <div key={t} style={{position: 'relative', display: 'inline-block', margin: '0 18px', opacity: k(g, a + 10 + i * 14, a + 20 + i * 14)}}>
              <span style={{fontFamily: P.serif, fontWeight: 700, fontSize: 52, color: P.inkSoft}}>{t}</span>
            </div>
          ))}
        </div>
        <Line w={seq('Tapi rindu tu / tetap sampai.', a + 46, 5, {1: red})} size={100} italic style={{marginTop: 30}} />
        <Stamp at={a + 84} text="ADA JIWA" size={46} rot={-7} style={{left: 330, top: 470}} />
      </div>
      <div style={{position: 'absolute', left: L, right: L, top: 1150, textAlign: 'center', opacity: k(g, a + 120, a + 134)}}>
        <Type style={{fontSize: 34}}>Jenama? Hujung sekali. Kecil. Senyap.</Type>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.85 + logo * 0.15})`}}>
        <Img src={staticFile('logo-dark.png')} style={{width: 260}} />
      </div>
      <div style={{position: 'absolute', left: L, right: L, top: 1680, textAlign: 'center', fontFamily: P.sans, fontSize: 22, letterSpacing: 2, color: P.inkSoft, lineHeight: 1.6, opacity: k(g, a + 150, a + 170)}}>
        <div style={{height: 1, background: P.inkSoft, opacity: 0.5, marginBottom: 14}} />
        Filem: {CREDIT_FILM}
        <br />
        Graphics by Pocket Production
      </div>
    </AbsoluteFill>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  ...[0, 1, 2].map((i) => [s(3.6) + i * 16 + 8, 'min_swish', 0.3] as Cue),
  [s(6.4), 'min_thump', 0.45],
  [SEC.story, 'min_whoosh', 0.25],
  [SEC.emosi, 'min_whoosh', 0.25],
  [s(20.4), 'min_thump', 0.4],
  [SEC.jiwa, 'min_whoosh', 0.25],
  [SEC.masa, 'min_whoosh', 0.25],
  [s(43.6), 'min_tick', 0.4],
  [VIDEO_END + 84, 'min_thump', 0.45],
  [VIDEO_END + 200, 'min_chime', 0.45],
];

export const ReelPrintAd04: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(
      ['900 40px "Playfair Display"', 'italic 900 40px "Playfair Display"', '700 40px "Playfair Display"', '500 20px "Space Grotesk"', '700 20px "Space Grotesk"', '400 20px "Special Elite"', '300 40px Poppins'].map((x) => document.fonts.load(x)),
    ).then(() => continueRender(h));
  }, [h]);
  const g = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Paper />
      {SEGS.map((x, i) => {
        const len = s(x.src[1] - x.src[0]);
        return (
          <Sequence key={i} from={s(x.at)} durationInFrames={len} layout="none">
            <Audio src={staticFile('ref/janji_hd.mp4')} startFrom={s(x.src[0])} endAt={s(x.src[1])} volume={(fr) => interpolate(fr, [0, 6, len - 8, len], [0, 1, 1, 0], cl)} />
          </Sequence>
        );
      })}
      {/* outro bed: the film's closing score continues, then a soft music tail */}
      <Sequence from={VIDEO_END - 6} layout="none">
        <Audio src={staticFile('ref/janji_hd.mp4')} startFrom={s(66.0)} endAt={s(69.8)} volume={(fr) => interpolate(fr, [0, 8, s(3.8) - 20, s(3.8)], [0, 1, 1, 0], cl)} />
      </Sequence>
      <Sequence from={VIDEO_END + s(2.6)} layout="none">
        <Audio src={staticFile('music_subclair.mp3')} volume={(fr) => interpolate(fr, [0, 30, OUTRO - s(2.6) - 30, OUTRO - s(2.6)], [0, 0.3, 0.3, 0], cl)} />
      </Sequence>
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Framed />
      <Headlines />
      <Bottom />
      <Outro />
      <AbsoluteFill style={{opacity: 1 - k(g, PRINTAD04_TOTAL - 22, PRINTAD04_TOTAL - 2)}}>
        <Masthead no="04" title="NOTA SOFT SELLING" />
        <PrintCaption phrases={PHRASES} top={1790} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
