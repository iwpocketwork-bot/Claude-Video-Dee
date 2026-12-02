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
import {k, Masthead, P, Paper, PrintCaption, Said, Stamp, Strike, useSpr, W, WE} from './kit';

// Style 05b — Print Ad overlay, episode 03: "Three things break a business" (original English video kept)
const VIDEO_END = Math.round(53.38 * 30); // source dips to black at 53.4 s
const OUTRO = 255; // 8.5s end card
export const PRINTAD03_TOTAL = VIDEO_END + OUTRO;
// Source credit — confirm the creator's handle with the user before publishing
export const CREDIT_VIDEO = 'Prime Brains | The Business Minds';
const L = 70;

// video frame geometry (source 720x1280; picture y 352–925, burned-in captions start ~y820 → crop at 812)
const FW = 980;
const SCALE = FW / 720;
const SRC_TOP = 352;
const SRC_H = 460;
const FH = Math.round(SRC_H * SCALE);
const FX = (1080 - FW) / 2;
const FY = 600;
const Z = FY + FH + 84; // top of bottom zone (caption sits at 1790)

const SEC = {
  a: 0,
  a2: W(9) - 6, // They fail because one of three things…
  b: W(26) - 6, // One, distribution
  c: W(62) - 6, // That's the whole game
  d: W(66) - 6, // If people don't see you…
  e: W(94) - 6, // Because a business is built…
  f: W(108) - 6, // So before you spend another year…
  g: W(122) - 6, // Ask what they use now…
  h: W(142) - 6, // You didn't lose a business
};
const PHRASES: [number, number][] = [
  [0, 4], [5, 8], [9, 13], [14, 17], [18, 22], [23, 25], [26, 27], [28, 31], [32, 36], [37, 38], [39, 43], [44, 48],
  [49, 51], [52, 56], [57, 61], [62, 65], [66, 70], [71, 73], [74, 79], [80, 82], [83, 89], [90, 93],
  [94, 98], [99, 103], [104, 107], [108, 113], [114, 117], [118, 121], [122, 126], [127, 130], [131, 136],
  [137, 141], [142, 146], [147, 151], [152, 157],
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
/** text typed letter by letter between two frames */
const Typed: React.FC<{text: string; a: number; b: number}> = ({text, a, b}) => {
  const g = useCurrentFrame();
  const n = Math.round(interpolate(g, [a, b], [0, text.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return <>{text.slice(0, n)}</>;
};
const red = {color: P.red};
const redI = {color: P.red, fontStyle: 'italic' as const};

// ------------------------------------------------------------------ headline zone (top)
const Headlines: React.FC = () => (
  <>
    <Block from={SEC.a} to={SEC.a2} style={{left: L, right: L, top: 200}}>
      <Said from={0} to={3} size={70} breaks={[1]} accent={{2: red, 3: red}} />
      <Said from={4} to={8} size={46} italic weight={700} color={P.inkSoft} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.a2} to={SEC.b} style={{left: L, right: L, top: 200}}>
      <Said from={9} to={17} size={62} breaks={[13]} accent={{14: redI, 15: redI}} />
      <Said from={18} to={25} size={42} italic weight={700} color={P.inkSoft} breaks={[22]} accent={{24: red, 25: red}} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.b} to={W(37) - 6} style={{left: L, right: L, top: 220}}>
      <Label>REASON NO. 1</Label>
      <Said from={26} to={27} size={100} italic weight={900} accent={{27: red}} style={{marginTop: 10}} />
    </Block>
    <Block from={W(37) - 6} to={W(49) - 6} style={{left: L, right: L, top: 220}}>
      <Label>REASON NO. 2</Label>
      <Said from={37} to={38} size={100} italic weight={900} accent={{38: red}} style={{marginTop: 10}} />
    </Block>
    <Block from={W(49) - 6} to={SEC.c} style={{left: L, right: L, top: 220}}>
      <Label>REASON NO. 3</Label>
      <Said from={49} to={51} size={100} italic weight={900} accent={{50: red, 51: red}} style={{marginTop: 10}} />
    </Block>
    <Block from={SEC.c} to={SEC.d} style={{left: L, right: L, top: 240}}>
      <Said from={62} to={65} size={100} italic weight={900} />
      <Stamp at={W(64)} text="THE WHOLE GAME" size={40} rot={-6} style={{left: 0, top: 236}} />
    </Block>
    <Block from={SEC.d} to={SEC.e} style={{left: L, right: L, top: 210}}>
      <Label>THE DIAGNOSIS</Label>
      <Said from={62} to={65} size={64} italic weight={900} style={{marginTop: 12}} />
    </Block>
    <Block from={SEC.e} to={SEC.f} style={{left: L, right: L, top: 200}}>
      <Said from={94} to={103} size={52} breaks={[97]} accent={{100: redI}} />
      <Said from={104} to={107} size={84} italic weight={900} accent={{105: red, 106: red, 107: red}} style={{marginTop: 10}} />
    </Block>
    <Block from={SEC.f} to={SEC.g} style={{left: L, right: L, top: 200}}>
      <Said from={108} to={117} size={44} italic weight={700} color={P.inkSoft} breaks={[113]} accent={{116: red}} />
      <Said from={118} to={121} size={100} weight={900} accent={{120: redI, 121: redI}} style={{marginTop: 14}} />
    </Block>
    <Block from={SEC.g} to={SEC.h} style={{left: L, right: L, top: 200}}>
      <Label>THE ONLY RESEARCH THAT COUNTS</Label>
      <Said from={137} to={141} size={86} italic weight={900} breaks={[139]} accent={{141: red}} style={{marginTop: 12}} />
    </Block>
    <Block from={SEC.h} to={VIDEO_END} style={{left: L, right: L, top: 200}}>
      <Said from={142} to={146} size={56} color={P.inkSoft} />
      <Said from={147} to={157} size={58} italic weight={900} breaks={[150]} accent={{148: red}} style={{marginTop: 10}} />
    </Block>
  </>
);

// ------------------------------------------------------------------ bottom zone graphics
const REASONS = [
  {n: '1', t: 'Distribution', q: 'Can you get in front of the right people?', at: 26, qa: 28, qb: 36},
  {n: '2', t: 'Sales', q: 'Can they trust you enough to say yes?', at: 37, qa: 39, qb: 48},
  {n: '3', t: 'The offer', q: 'Is the problem painful enough to care now?', at: 49, qa: 52, qb: 61},
];
const DIAG = [
  {s: "They don't see you.", b: 'DISTRIBUTION', sa: 66, sb: 70, at: 71},
  {s: "They listen, don't buy.", b: 'SALES', sa: 74, sb: 79, at: 80},
  {s: "They get it, don't care.", b: 'THE OFFER', sa: 83, sb: 89, at: 91},
];
const QS = [
  {q: 'What do you use now?', a: 122, b: 126},
  {q: 'What annoys you?', a: 127, b: 130},
  {q: 'What would make you switch?', a: 131, b: 136},
];

const Bottom: React.FC = () => {
  const g = useCurrentFrame();
  const prod = useSpr(g - W(5), 14, 150);
  const boxes = [0, 1, 2].map((i) => k(g, W(14) + i * 4, W(14) + i * 4 + 10));
  const fixArrow = k(g, W(22), W(22) + 10);
  const days = Math.round(interpolate(g, [W(112), W(113) + 12], [0, 365], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <>
      {/* A — the product is fine */}
      <Block from={W(5) - 4} to={SEC.a2} style={{left: 190, right: 190, top: Z}}>
        <Sheet style={{height: 330, textAlign: 'center', opacity: prod, transform: `translateY(${(1 - prod) * 50}px)`}}>
          <Label style={{fontSize: 20}}>EXHIBIT A · THE PRODUCT</Label>
          <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 70, letterSpacing: 6, marginTop: 14}}>★★★★☆</div>
          <Type style={{marginTop: 6}}>Works. Customers like it.</Type>
          <Stamp at={W(8) + 4} text="NOT THE PROBLEM" size={36} rot={-6} style={{left: 140, top: 228}} />
        </Sheet>
      </Block>

      {/* A2 — three parts, fixing the wrong one */}
      <Block from={SEC.a2 + 4} to={SEC.b} style={{left: L, right: L, top: Z}}>
        <div style={{display: 'flex', gap: 24}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{flex: 1, opacity: boxes[i], transform: `translateY(${(1 - boxes[i]) * 40}px)`}}>
              <Sheet style={{height: 230, textAlign: 'center', padding: 14}}>
                <Label style={{fontSize: 18}}>PART NO. {i + 1}</Label>
                <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 110, lineHeight: 1.2}}>?</div>
                {i === 2 && <Stamp at={W(17)} text="BROKEN" size={30} rot={-8} style={{left: 46, top: 150}} />}
                {i === 0 && <Stamp at={W(24)} text="WRONG ONE" size={26} rot={6} style={{left: 22, top: 150}} />}
              </Sheet>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 26, opacity: fixArrow, transform: `translateX(${(1 - fixArrow) * -30}px)`}}>
          <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 50}}>↑</div>
          <Type>The founder keeps fixing this one.</Type>
        </div>
      </Block>

      {/* B — the three reasons, one row at a time */}
      <Block from={SEC.b + 4} to={SEC.d} style={{left: L, right: L, top: Z - 10}}>
        <div style={{borderTop: `3px solid ${P.ink}`}}>
          {REASONS.map((r) => {
            const s = k(g, W(r.at) - 2, W(r.at) + 8);
            return (
              <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 24, height: 140, borderBottom: `2px solid ${P.ink}`, opacity: s, transform: `translateX(${(1 - s) * 40}px)`}}>
                <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 96, width: 80, textAlign: 'center', color: P.red}}>{r.n}</div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 46}}>{r.t}</div>
                  <Type style={{fontSize: 26, color: P.inkSoft}}>
                    <Typed text={r.q} a={W(r.qa)} b={WE(r.qb)} />
                  </Type>
                </div>
              </div>
            );
          })}
        </div>
      </Block>

      {/* D — diagnosis chart: symptom → what's broken */}
      <Block from={SEC.d + 4} to={SEC.e} style={{left: L, right: L, top: Z - 10}}>
        <div style={{display: 'flex', fontFamily: P.sans, fontWeight: 700, letterSpacing: 5, fontSize: 20, borderBottom: `3px solid ${P.ink}`, paddingBottom: 8}}>
          <div style={{flex: 1.25}}>IF PEOPLE…</div>
          <div style={{flex: 1}}>THEN BROKEN:</div>
        </div>
        {DIAG.map((d) => {
          const s = k(g, W(d.sa) - 2, W(d.sa) + 8);
          const b = useSpr(g - W(d.at), 11, 200);
          return (
            <div key={d.b} style={{display: 'flex', alignItems: 'center', height: 124, borderBottom: `2px solid ${P.ink}`, opacity: s}}>
              <Type style={{flex: 1.25, fontSize: 32}}>
                <Typed text={d.s} a={W(d.sa)} b={WE(d.sb)} />
              </Type>
              <div style={{flex: 1}}>
                <span style={{display: 'inline-block', border: `4px solid ${P.red}`, color: P.red, fontFamily: P.sans, fontWeight: 700, letterSpacing: 3, fontSize: 32, padding: '4px 14px', transform: `scale(${g >= W(d.at) ? 2 - b : 0}) rotate(-3deg)`, opacity: Math.min(1, b * 1.5)}}>{d.b}</span>
              </div>
            </div>
          );
        })}
      </Block>

      {/* E — the receipt: a stranger chooses to pay */}
      <Block from={SEC.e + 4} to={SEC.f} style={{left: 230, right: 230, top: Z - 10}}>
        <Sheet style={{height: 420, background: '#fbf8f0', padding: '22px 34px'}}>
          <Label style={{fontSize: 20, textAlign: 'center', borderBottom: `2px dashed ${P.ink}`, paddingBottom: 10}}>SALES RECEIPT</Label>
          {[
            ['Customer', 'a stranger', 100],
            ['Sees the value', '✓', 103],
            ['Chooses to pay', '✓', 106],
          ].map(([a, b, at]) => (
            <div key={a as string} style={{display: 'flex', justifyContent: 'space-between', marginTop: 20, opacity: k(g, W(at as number), W(at as number) + 8)}}>
              <Type>{a}</Type>
              <Type style={{color: P.red}}>{b}</Type>
            </div>
          ))}
          <div style={{borderTop: `2px dashed ${P.ink}`, marginTop: 22, paddingTop: 12, display: 'flex', justifyContent: 'space-between', opacity: k(g, W(105), W(105) + 8)}}>
            <Label style={{fontSize: 22}}>THAT'S A BUSINESS</Label>
          </div>
          <Stamp at={W(107)} text="PAID" size={62} rot={-10} style={{left: 190, top: 318}} />
        </Sheet>
      </Block>

      {/* F — another year, crossed out */}
      <Block from={W(111) - 4} to={SEC.g} style={{left: L, right: L, top: Z}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
          <div style={{textAlign: 'center', width: 440}}>
            <span style={{position: 'relative', display: 'inline-block', fontFamily: P.serif, fontWeight: 900, fontSize: 170, lineHeight: 1, color: P.inkSoft}}>
              {days}
              {g >= W(116) && <Strike at={W(116)} thick={14} />}
            </span>
            <Label style={{color: P.inkSoft, marginTop: 18}}>DAYS IMPROVING THE WRONG THING</Label>
          </div>
          <div style={{flex: 1, position: 'relative', height: 260}}>
            <Stamp at={W(120)} text="TALK TO BUYERS" size={40} rot={-8} style={{left: 0, top: 100}} />
          </div>
        </div>
      </Block>

      {/* G — the buyer interview form */}
      <Block from={SEC.g + 2} to={SEC.h} style={{left: 120, right: 120, top: Z - 10}}>
        <Sheet style={{height: 420, padding: '20px 30px'}}>
          <Label style={{fontSize: 20, borderBottom: `2px solid ${P.ink}`, paddingBottom: 8}}>BUYER INTERVIEW · 3 QUESTIONS</Label>
          {QS.map((q, i) => (
            <div key={q.q} style={{marginTop: 18, opacity: k(g, W(q.a) - 2, W(q.a) + 6)}}>
              <Type>
                <span style={{color: P.red}}>Q{i + 1}.</span> <Typed text={q.q} a={W(q.a)} b={WE(q.b)} />
              </Type>
              <div style={{height: 2, background: P.inkSoft, opacity: 0.35, marginTop: 6}} />
            </div>
          ))}
          <Stamp at={W(138)} text="NOW LISTEN." size={44} rot={-7} style={{left: 280, top: 320}} />
        </Sheet>
      </Block>

      {/* H — business crossed out → escaped */}
      <Block from={SEC.h + 4} to={VIDEO_END} style={{left: L, right: L, top: Z + 10, height: 400}}>
        <div style={{textAlign: 'center'}}>
          <Label style={{color: P.inkSoft}}>CASE CLOSED</Label>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: P.serif, fontWeight: 900, fontSize: 110, color: P.inkSoft, marginTop: 6}}>
            “lost business”
            {g >= W(147) && <Strike at={W(147)} thick={12} />}
          </span>
        </div>
        <Stamp at={W(148)} text="ESCAPED A BAD IDEA" size={44} rot={-6} style={{left: 160, top: 210}} />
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
      <div style={{position: 'relative', width: FW, height: FH, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('ref/printad03_orig.mp4')} style={{position: 'absolute', left: 0, top: -SRC_TOP * SCALE, width: FW, height: 1280 * SCALE}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: P.sans, fontSize: 18, letterSpacing: 3, color: P.inkSoft, paddingTop: 10}}>
        <span>FIG. 3 — ON BUSINESS</span>
        <span>VIDEO: {CREDIT_VIDEO.toUpperCase()}</span>
      </div>
    </div>
  );
};

const EndCard: React.FC = () => {
  const g = useCurrentFrame();
  const s = useSpr(g - VIDEO_END - 4, 13, 140);
  const logo = useSpr(g - VIDEO_END - 50, 12, 140);
  const fade = k(g, PRINTAD03_TOTAL - 22, PRINTAD03_TOTAL - 2);
  if (g < VIDEO_END - 6) return null;
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <div style={{position: 'absolute', left: L, right: L, top: 600, textAlign: 'center', opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
        <div style={{fontFamily: P.serif, fontWeight: 900, fontSize: 84, lineHeight: 1.1}}>
          Can the right people
          <br />
          <span style={{color: P.red, fontStyle: 'italic'}}>see</span> you?
        </div>
        <div style={{fontFamily: P.type, fontSize: 32, color: P.inkSoft, marginTop: 26, opacity: k(g, VIDEO_END + 26, VIDEO_END + 40)}}>Fix distribution with content that gets seen.</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1040, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.85 + logo * 0.15})`}}>
        <Img src={staticFile('logo-dark.png')} style={{width: 300}} />
      </div>
      <div style={{position: 'absolute', left: L, right: L, top: 1680, textAlign: 'center', fontFamily: P.sans, fontSize: 22, letterSpacing: 2, color: P.inkSoft, lineHeight: 1.6, opacity: k(g, VIDEO_END + 70, VIDEO_END + 90)}}>
        <div style={{height: 1, background: P.inkSoft, opacity: 0.5, marginBottom: 14}} />
        Video source: {CREDIT_VIDEO}
        <br />
        Graphics by Pocket Production
      </div>
    </AbsoluteFill>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [W(5), 'pop', 0.3],
  [W(8) + 4, 'min_thump', 0.45],
  [SEC.a2, 'min_whoosh', 0.3],
  ...[0, 1, 2].map((i) => [W(14) + i * 4, 'pop', 0.25] as Cue),
  [W(17), 'min_thump', 0.45],
  [W(24), 'min_thump', 0.45],
  [SEC.b, 'min_whoosh', 0.3],
  ...REASONS.map((r) => [W(r.at), 'min_swish', 0.3] as Cue),
  [W(64), 'min_thump', 0.5],
  [SEC.d, 'min_whoosh', 0.3],
  ...DIAG.map((d) => [W(d.at), 'min_thump', 0.45] as Cue),
  [SEC.e, 'min_whoosh', 0.3],
  [W(103), 'min_tick', 0.35],
  [W(106), 'min_tick', 0.35],
  [W(107), 'min_thump', 0.55],
  [SEC.f, 'min_whoosh', 0.3],
  [W(116), 'min_swish', 0.35],
  [W(120), 'min_thump', 0.5],
  [SEC.g, 'min_whoosh', 0.3],
  ...QS.map((q) => [W(q.a), 'min_tick', 0.3] as Cue),
  [W(138), 'min_thump', 0.5],
  [SEC.h, 'min_whoosh', 0.3],
  [W(147), 'min_swish', 0.35],
  [W(148), 'min_thump', 0.55],
  [VIDEO_END, 'min_whoosh', 0.4],
  [VIDEO_END + 50, 'min_chime', 0.5],
];

export const ReelPrintAd03: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(
      ['900 40px "Playfair Display"', 'italic 900 40px "Playfair Display"', '800 40px "Playfair Display"', 'italic 700 40px "Playfair Display"', '700 40px "Playfair Display"', '500 20px "Space Grotesk"', '700 20px "Space Grotesk"', '400 20px "Special Elite"'].map((x) =>
        document.fonts.load(x),
      ),
    ).then(() => continueRender(h));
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
      <AbsoluteFill style={{opacity: 1 - k(g, PRINTAD03_TOTAL - 22, PRINTAD03_TOTAL - 2)}}>
        <Masthead no="03" />
        <PrintCaption phrases={PHRASES} top={1790} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
