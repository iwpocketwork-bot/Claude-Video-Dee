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
import {Car} from './Art';
import {io, k, Masthead, P, Paper, PrintCaption, Said, Stamp, Strike, useSpr, W, WE} from './kit';

// Style 05b — Print Ad overlay, No. 05: "Tell their story, not yours" (Nike "Just Do It", original English video kept)
const VIDEO_END = Math.round(47.1 * 30);
const OUTRO = 255;
export const PRINTAD05_TOTAL = VIDEO_END + OUTRO;
// Source credits — confirm the creator's handle with the user before publishing
export const CREDIT_VIDEO = 'Prime Brains | The Business Minds';
export const CREDIT_AD = 'Nike "Just Do It" (1988), featuring Walt Stack';
const L = 70;

// video frame geometry (source 720x1280; picture y 330–955, burned-in captions start ~y885 → crop at 830)
const FW = 940;
const SCALE = FW / 720;
const SRC_TOP = 330;
const SRC_H = 500;
const FH = Math.round(SRC_H * SCALE);
const FX = (1080 - FW) / 2;
const FY = 600;
const Z = FY + FH + 84;

const SEC = {
  a: 0,
  b: W(8) - 6, // Your customers don't care…
  c: W(23) - 6, // Nike had a great founder story
  e: W(52) - 6, // They put this old guy on
  e2: W(69) - 4, // …jogging across the Golden Gate Bridge
  f: W(80) - 6, // That's it. No sales pitch.
  g: W(88) - 6, // everybody watching at home
  h: W(107) - 6, // Nike didn't tell their story
  i: W(118) - 4, // go through your ad (H held a little longer)
  j: W(134) - 6, // People don't buy your brand
};
const PHRASES: [number, number][] = [
  [0, 7], [8, 14], [15, 22], [23, 28], [29, 32], [33, 39], [40, 46], [47, 51], [52, 57], [58, 63], [64, 68], [69, 74], [75, 79], [80, 84], [85, 87],
  [88, 93], [94, 103], [104, 106], [107, 112], [113, 115], [116, 120], [121, 126], [127, 133], [134, 138], [139, 144], [145, 147],
];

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
const Typed: React.FC<{text: string; a: number; b: number}> = ({text, a, b}) => {
  const g = useCurrentFrame();
  const n = Math.round(interpolate(g, [a, b], [0, text.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return <>{text.slice(0, n)}</>;
};
/** a line that gets struck through at frame `at` */
const StruckLine: React.FC<{children: React.ReactNode; at: number; size?: number; style?: React.CSSProperties}> = ({children, at, size = 30, style}) => {
  const g = useCurrentFrame();
  return (
    <div style={{marginTop: 14, ...style}}>
      <span style={{position: 'relative', display: 'inline-block'}}>
        <Type style={{fontSize: size, color: g >= at ? P.inkSoft : P.ink}}>{children}</Type>
        {g >= at && <Strike at={at} thick={7} />}
      </span>
    </div>
  );
};
const red = {color: P.red};
const redI = {color: P.red, fontStyle: 'italic' as const};

/** engraved suspension bridge with a lone runner crossing */
const Bridge: React.FC<{draw: number; run: number}> = ({draw, run}) => (
  <svg width={940} height={300} viewBox="0 0 940 300">
    <g fill="none" stroke={P.ink} strokeWidth={3} strokeDasharray={2400} strokeDashoffset={2400 * (1 - draw)}>
      <path d="M0 230 L940 230" strokeWidth={5} />
      <path d="M0 246 L940 246" />
      <path d="M230 230 L230 40 M262 230 L262 40 M230 40 L262 40 M230 90 L262 90 M230 150 L262 150" strokeWidth={4} />
      <path d="M678 230 L678 40 M710 230 L710 40 M678 40 L710 40 M678 90 L710 90 M678 150 L710 150" strokeWidth={4} />
      <path d="M0 160 Q120 210 246 44 Q470 250 694 44 Q820 210 940 160" />
      {[60, 120, 180, 310, 380, 450, 520, 590, 760, 820, 880].map((x) => (
        <path key={x} d={`M${x} 230 L${x} ${x < 246 ? 175 - (246 - x) * 0.2 : x < 694 ? 205 - Math.sin(((x - 246) / 448) * Math.PI) * 140 : 175 - (x - 694) * 0.2}`} strokeWidth={1.5} />
      ))}
      <path d="M0 280 Q120 268 240 280 T480 280 T720 280 T940 280" strokeWidth={1.5} opacity={0.5} />
    </g>
    {/* the runner */}
    <g transform={`translate(${40 + run * 860} 204)`} opacity={draw}>
      <circle cx={0} cy={-6} r={5} fill={P.red} />
      <path d="M0 0 L0 14 M0 14 L-6 24 M0 14 L7 22 M0 4 L-7 10 M0 4 L7 8" stroke={P.red} strokeWidth={3} strokeLinecap="round" />
    </g>
  </svg>
);

// ------------------------------------------------------------------ headline zone
const Headlines: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <>
      <Block from={SEC.a} to={SEC.b} style={{left: L, right: L, top: 210}}>
        <Label>THE QUESTION</Label>
        <Said from={0} to={7} size={82} italic weight={900} breaks={[3]} accent={{6: red, 7: red}} style={{marginTop: 12}} />
      </Block>
      <Block from={SEC.b} to={SEC.c} style={{left: L, right: L, top: 200}}>
        <Said from={8} to={14} size={66} breaks={[10]} accent={{12: redI, 13: redI, 14: redI}} />
        <Said from={15} to={22} size={42} italic weight={700} color={P.inkSoft} breaks={[18]} accent={{20: red, 21: red}} style={{marginTop: 14}} />
      </Block>
      <Block from={SEC.c} to={W(40) - 6} style={{left: L, right: L, top: 220}}>
        <Said from={23} to={28} size={76} breaks={[25]} accent={{27: redI, 28: redI}} />
      </Block>
      <Block from={W(40) - 6} to={SEC.e} style={{left: L, right: L, top: 200}}>
        <Label>THE FAMOUS SLOGAN</Label>
        <Said from={44} to={46} size={124} italic weight={900} accent={{44: red, 45: red, 46: red}} style={{marginTop: 6}} />
        <Said from={47} to={51} size={44} italic weight={700} color={P.inkSoft} />
      </Block>
      <Block from={SEC.e} to={SEC.f} style={{left: L, right: L, top: 220}}>
        <Label>THE STAR OF THE AD</Label>
        <Said from={52} to={57} size={78} breaks={[54]} accent={{55: redI, 56: redI}} style={{marginTop: 12}} />
      </Block>
      <Block from={SEC.f} to={SEC.g} style={{left: L, right: L, top: 210}}>
        <Said from={80} to={84} size={76} breaks={[81]} accent={{82: red, 83: red, 84: red}} />
        <Said from={85} to={87} size={48} italic weight={700} color={P.inkSoft} style={{marginTop: 10}} />
      </Block>
      <Block from={SEC.g} to={SEC.h} style={{left: L, right: L, top: 200}}>
        <Said from={94} to={103} size={46} italic weight={700} color={P.inkSoft} breaks={[98]} />
        <Said from={104} to={106} size={104} italic weight={900} accent={{106: red}} style={{marginTop: 8}} />
      </Block>
      <Block from={SEC.h} to={SEC.i} style={{left: L, right: L, top: 210}}>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Said from={107} to={112} size={56} color={P.inkSoft} />
          {g >= W(113) && <Strike at={W(113)} thick={10} />}
        </div>
        <Said from={113} to={115} size={112} italic weight={900} accent={{115: red}} style={{marginTop: 10}} />
      </Block>
      <Block from={SEC.i} to={SEC.j} style={{left: L, right: L, top: 200}}>
        <Said from={116} to={126} size={56} breaks={[120]} accent={{121: red, 122: red, 123: red}} />
        <Said from={127} to={133} size={46} italic weight={700} color={P.inkSoft} accent={{130: red}} style={{marginTop: 12}} />
      </Block>
      <Block from={SEC.j} to={VIDEO_END} style={{left: L, right: L, top: 200}}>
        <Said from={134} to={138} size={56} color={P.inkSoft} />
        <Said from={139} to={147} size={66} italic weight={900} breaks={[143]} accent={{142: red, 143: red, 144: red}} style={{marginTop: 10}} />
      </Block>
    </>
  );
};

// ------------------------------------------------------------------ bottom zone
const Bottom: React.FC = () => {
  const g = useCurrentFrame();
  const sheet = useSpr(g - W(8), 14, 150);
  const car = useSpr(g - SEC.c - 4, 14, 150);
  const draw = k(g, SEC.e2 + 2, SEC.e2 + 30, io);
  const run = k(g, W(74), SEC.f - 4, (x) => x);
  return (
    <>
      {/* A–B: the "About us" page nobody reads */}
      <Block from={W(8) - 4} to={SEC.c} style={{left: 110, right: 110, top: Z - 10}}>
        <Sheet style={{height: 400, padding: '22px 30px', opacity: sheet, transform: `translateY(${(1 - sheet) * 40}px) rotate(-1deg)`}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>ABOUT US · PAGE 1</Label>
          <StruckLine at={W(12)}>Founded in a small garage in 1998…</StruckLine>
          <StruckLine at={W(14) + 4}>Our humble beginnings shaped us…</StruckLine>
          <StruckLine at={W(20)}>Our mission: to deliver excellence.</StruckLine>
          <Stamp at={W(22)} text="NOBODY CARES" size={44} rot={-7} style={{left: 240, top: 260}} />
        </Sheet>
      </Block>

      {/* C–D: the founder story they never used */}
      <Block from={SEC.c + 4} to={SEC.e} style={{left: 110, right: 110, top: Z - 10}}>
        <Sheet style={{height: 400, padding: '20px 26px', opacity: car, transform: `translateY(${(1 - car) * 40}px)`}}>
          <Label style={{fontSize: 20}}>THE FOUNDER STORY</Label>
          <div style={{marginTop: 10}}>
            <Car w={440} draw={k(g, W(29), W(39))} />
          </div>
          <Type style={{fontSize: 26, marginTop: 8}}>
            <Typed text="Two guys. Shoes. The trunk of a car." a={W(29)} b={WE(39)} />
          </Type>
          <Stamp at={W(50)} text="NOT IN THE AD" size={30} rot={-8} style={{left: 500, top: 110}} />
        </Sheet>
      </Block>

      {/* E: the star's profile card */}
      <Block from={SEC.e + 4} to={SEC.e2} style={{left: 140, right: 140, top: Z - 10}}>
        <Sheet style={{height: 380, padding: '22px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>CASTING CARD</Label>
          {[
            ['AGE', '80 years old', 58],
            ['JOB', 'Retired construction worker', 61],
            ['ROUTINE', '17 miles every morning', 64],
          ].map(([a, b, at]) => (
            <div key={a as string} style={{display: 'flex', gap: 20, marginTop: 22, opacity: k(g, W(at as number) - 2, W(at as number) + 6)}}>
              <Label style={{width: 150, fontSize: 20, paddingTop: 6}}>{a}</Label>
              <Type style={{flex: 1}}>{b}</Type>
            </div>
          ))}
        </Sheet>
      </Block>

      {/* E2: across the bridge */}
      <Block from={SEC.e2} to={SEC.f} style={{left: L, right: L, top: Z + 20}}>
        <Bridge draw={draw} run={run} />
        <Type style={{fontSize: 24, color: P.inkSoft, textAlign: 'center', marginTop: 4, opacity: k(g, W(77), W(77) + 8)}}>FIG. 5a — one man, one bridge, one morning run.</Type>
      </Block>

      {/* F: what the ad left out */}
      <Block from={SEC.f + 4} to={SEC.g} style={{left: 140, right: 140, top: Z - 10}}>
        <Sheet style={{height: 380, padding: '22px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>WHAT'S IN THE AD?</Label>
          <StruckLine at={W(83)}>Sales pitch</StruckLine>
          <StruckLine at={W(86)}>Product features</StruckLine>
          <StruckLine at={W(87)}>The company</StruckLine>
          <Type style={{marginTop: 14, color: P.red, opacity: k(g, W(87) + 6, W(87) + 14)}}>✓ A man running.</Type>
        </Sheet>
      </Block>

      {/* G: the viewer at home */}
      <Block from={SEC.g + 4} to={SEC.h} style={{left: 140, right: 140, top: Z - 10}}>
        <Sheet style={{height: 380, padding: '22px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>VIEWER AT HOME · NOTES</Label>
          <Type style={{marginTop: 22}}>
            <Typed text="Too old? He's 80." a={W(95)} b={W(98)} />
          </Type>
          <Type style={{marginTop: 12}}>
            <Typed text="Too tired? He runs 17 miles." a={W(99)} b={WE(103)} />
          </Type>
          <Stamp at={W(106)} text="NO EXCUSES" size={46} rot={-6} style={{left: 220, top: 250}} />
        </Sheet>
      </Block>

      {/* H: their story vs your story */}
      <Block from={SEC.h + 4} to={SEC.i} style={{left: L, right: L, top: Z - 10}}>
        <div style={{display: 'flex', fontFamily: P.sans, fontWeight: 700, letterSpacing: 5, fontSize: 22, borderBottom: `3px solid ${P.ink}`, paddingBottom: 8}}>
          <div style={{flex: 1}}>THEIR STORY</div>
          <div style={{flex: 1}}>YOUR STORY</div>
        </div>
        {[
          ['The founders', 'You'],
          ['A garage, a car trunk', 'Your morning'],
          ['Their mission', 'Your excuse, gone'],
        ].map(([a, b], i) => (
          <div key={a} style={{display: 'flex', alignItems: 'center', height: 110, borderBottom: `2px solid ${P.ink}`}}>
            <div style={{flex: 1}}>
              <span style={{position: 'relative', display: 'inline-block'}}>
                <Type style={{fontSize: 32, color: P.inkSoft, opacity: k(g, SEC.h + 6 + i * 6, SEC.h + 14 + i * 6)}}>{a}</Type>
                {g >= W(111) + i * 4 && <Strike at={W(111) + i * 4} thick={7} />}
              </span>
            </div>
            <div style={{flex: 1, fontFamily: P.serif, fontWeight: 900, fontSize: 40, color: P.red, opacity: k(g, W(115) + i * 5, W(115) + i * 5 + 8)}}>{b} ✓</div>
          </div>
        ))}
      </Block>

      {/* I: rewrite the ad copy */}
      <Block from={SEC.i + 4} to={SEC.j} style={{left: 110, right: 110, top: Z - 10}}>
        <Sheet style={{height: 400, padding: '22px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>YOUR AD · DRAFT 2</Label>
          <StruckLine at={W(121)}>We are the leading provider of…</StruckLine>
          <StruckLine at={W(122) + 2}>Our award-winning team has…</StruckLine>
          <StruckLine at={W(123) + 4}>Since 1998, we have proudly…</StruckLine>
          <Type style={{marginTop: 18, color: P.red, fontSize: 32}}>
            <Typed text="→ You, finally doing the thing." a={W(128)} b={WE(133)} />
          </Type>
        </Sheet>
      </Block>

      {/* J: brand vs the better self */}
      <Block from={SEC.j + 4} to={VIDEO_END} style={{left: L, right: L, top: Z + 20, height: 380}}>
        <div style={{textAlign: 'center'}}>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: P.serif, fontWeight: 900, fontSize: 120, color: P.inkSoft}}>
            your brand
            {g >= W(138) && <Strike at={W(138)} thick={12} />}
          </span>
        </div>
        <Stamp at={W(144)} text="THEIR BETTER SELF" size={48} rot={-6} style={{left: 140, top: 190}} />
      </Block>
    </>
  );
};

// ------------------------------------------------------------------ framed original video
const Framed: React.FC = () => {
  const g = useCurrentFrame();
  const inn = useSpr(g, 16, 120);
  const out = k(g, VIDEO_END - 14, VIDEO_END);
  return (
    <div style={{position: 'absolute', left: FX - 14, top: FY - 14, width: FW + 28, background: '#fbf8f0', padding: 14, boxShadow: '0 30px 60px rgba(60,40,10,.25), 0 2px 0 rgba(0,0,0,.08)', transform: `translateY(${(1 - inn) * 80}px) rotate(${(1 - inn) * -2}deg) scale(${1 - out * 0.06})`, opacity: Math.min(1, inn * 1.5) * (1 - out)}}>
      <div style={{position: 'relative', width: FW, height: FH, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('ref/printad05_orig.mp4')} style={{position: 'absolute', left: 0, top: -SRC_TOP * SCALE, width: FW, height: 1280 * SCALE}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: P.sans, fontSize: 18, letterSpacing: 3, color: P.inkSoft, paddingTop: 10}}>
        <span>FIG. 5 — ON BRAND STORIES</span>
        <span>VIDEO: {CREDIT_VIDEO.toUpperCase()}</span>
      </div>
    </div>
  );
};

const EndCard: React.FC = () => {
  const g = useCurrentFrame();
  const s = useSpr(g - VIDEO_END - 4, 13, 140);
  const logo = useSpr(g - VIDEO_END - 50, 12, 140);
  const fade = k(g, PRINTAD05_TOTAL - 22, PRINTAD05_TOTAL - 2);
  if (g < VIDEO_END - 6) return null;
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <div style={{position: 'absolute', left: L, right: L, top: 620, textAlign: 'center', opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
        <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 92, lineHeight: 1.08}}>
          Tell <span style={{color: P.red, fontStyle: 'italic'}}>their</span> story.
          <br />
          <span style={{position: 'relative', display: 'inline-block', color: P.inkSoft}}>
            Not yours.
            {g > VIDEO_END + 24 && <Strike at={VIDEO_END + 24} thick={10} />}
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.85 + logo * 0.15})`}}>
        <Img src={staticFile('logo-dark.png')} style={{width: 300}} />
      </div>
      <div style={{position: 'absolute', left: L, right: L, top: 1660, textAlign: 'center', fontFamily: P.sans, fontSize: 22, letterSpacing: 2, color: P.inkSoft, lineHeight: 1.6, opacity: k(g, VIDEO_END + 70, VIDEO_END + 90)}}>
        <div style={{height: 1, background: P.inkSoft, opacity: 0.5, marginBottom: 14}} />
        Video source: {CREDIT_VIDEO}
        <br />
        {CREDIT_AD}
        <br />
        Graphics by Pocket Production
      </div>
    </AbsoluteFill>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [W(8), 'min_swish', 0.3],
  [W(12), 'min_swish', 0.3],
  [W(20), 'min_swish', 0.3],
  [W(22), 'min_thump', 0.5],
  [SEC.c, 'min_whoosh', 0.3],
  [W(40) - 6, 'min_whoosh', 0.3],
  [W(50), 'min_thump', 0.5],
  [SEC.e, 'min_whoosh', 0.3],
  ...[58, 61, 64].map((i) => [W(i), 'min_tick', 0.35] as Cue),
  [SEC.e2, 'min_swish', 0.3],
  [SEC.f, 'min_whoosh', 0.3],
  ...[83, 86, 87].map((i) => [W(i), 'min_swish', 0.25] as Cue),
  [SEC.g, 'min_whoosh', 0.3],
  [W(106), 'min_thump', 0.5],
  [SEC.h, 'min_whoosh', 0.3],
  [W(113), 'min_swish', 0.35],
  [SEC.i, 'min_whoosh', 0.3],
  [W(121), 'min_swish', 0.3],
  [W(128), 'min_tick', 0.35],
  [SEC.j, 'min_whoosh', 0.3],
  [W(138), 'min_swish', 0.35],
  [W(144), 'min_thump', 0.55],
  [VIDEO_END, 'min_whoosh', 0.4],
  [VIDEO_END + 24, 'min_swish', 0.35],
  [VIDEO_END + 50, 'min_chime', 0.5],
];

export const ReelPrintAd05: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['900 40px "Playfair Display"', 'italic 900 40px "Playfair Display"', '800 40px "Playfair Display"', 'italic 700 40px "Playfair Display"', '700 40px "Playfair Display"', '500 20px "Space Grotesk"', '700 20px "Space Grotesk"', '400 20px "Special Elite"'].map((x) => document.fonts.load(x))).then(() => continueRender(h));
  }, [h]);
  const g = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Paper />
      <Sequence from={VIDEO_END - 10} layout="none">
        <Audio src={staticFile('music_subclair.mp3')} volume={(fr) => interpolate(fr, [0, 20, OUTRO - 20, OUTRO + 8], [0, 0.35, 0.35, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      </Sequence>
      {CUES.map(([fr, name, vol], i) => (
        <Sequence key={i} from={fr} durationInFrames={75} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <Framed />
      <Headlines />
      <Bottom />
      <EndCard />
      <AbsoluteFill style={{opacity: 1 - k(g, PRINTAD05_TOTAL - 22, PRINTAD05_TOTAL - 2)}}>
        <Masthead no="05" />
        <PrintCaption phrases={PHRASES} top={1790} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
