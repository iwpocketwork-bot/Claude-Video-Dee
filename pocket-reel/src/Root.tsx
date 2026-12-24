import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
import {ReelMinimal} from './minimal/ReelMinimal';
import {ReelWorld} from './world/ReelWorld';
import {ReelTips, TIPS_DURATION} from './tips/ReelTips';
import {ReelTips2} from './tips2/ReelTips2';
import {TOTAL as TIPS2_TOTAL} from './tips2/timing';
import {ReelPremium, PREMIUM_TOTAL} from './premium/ReelPremium';
import {ReelPremiumEN, PREMIUM_EN_TOTAL} from './premium_en/ReelPremiumEN';
import {ReelSignature, SIG_TOTAL} from './signature/ReelSignature';
import {ReelSignaturePrint, SIGP_TOTAL} from './signature/ReelSignaturePrint';
import {ReelPrintAd02, PRINTAD02_TOTAL} from './printad02/ReelPrintAd02';
import {ReelClean01, CLEAN01_TOTAL} from './clean01/ReelClean01';
import {ReelPrintAd03, PRINTAD03_TOTAL} from './printad03/ReelPrintAd03';
import {ReelJanjiTeaser, JANJI_TOTAL} from './janji/ReelJanjiTeaser';
import {ReelPrintAd04, PRINTAD04_TOTAL} from './printad04/ReelPrintAd04';
import {ReelClaudeEdit, CE_TOTAL} from './claudeedit/ReelClaudeEdit';
import {ReelJanjiKupas, KUPAS_TOTAL} from './janji/ReelJanjiKupas';
import {ReelShowcase, SHOWCASE_TOTAL} from './showcase/ReelShowcase';
import {ReelNano, NANO_TOTAL} from './collage/ReelNano';
import {ReelTips3D, TIPS3D_TOTAL} from './tips3d/ReelTips3D';
import {ReelFramesTips, FRAMES_TOTAL} from './frames/ReelFramesTips';
import {ReelPrintAd05, PRINTAD05_TOTAL} from './printad05/ReelPrintAd05';
import {ReelSignatureClean, SIGC_TOTAL} from './signature/ReelSignatureClean';

export const RemotionRoot: React.FC = () => (
  <>
    {/* Style 01 — Kinetic UI (locked) */}
    <Composition id="PocketReel" component={Reel} durationInFrames={900} fps={30} width={1080} height={1920} />
    {/* Style 01 — Kinetic UI: 16:9 website */}
    <Composition id="PocketReelWide" component={Reel} durationInFrames={900} fps={30} width={1920} height={1080} />
    {/* Style 02 — Minimal Elegan */}
    <Composition id="PocketReelMinimal" component={ReelMinimal} durationInFrames={900} fps={30} width={1080} height={1920} />
    {/* Style 03 — 3D World */}
    <Composition id="PocketReelWorld" component={ReelWorld} durationInFrames={900} fps={30} width={1080} height={1920} />
    {/* Style 03 — 3D World, landscape for website */}
    <Composition id="PocketReelWorldWide" component={ReelWorld} durationInFrames={900} fps={30} width={1920} height={1080} />
    {/* Style 04 — Kinetic Explainer: Tips rakam video guna telefon */}
    <Composition id="PocketTips" component={ReelTips} durationInFrames={TIPS_DURATION} fps={30} width={1080} height={1920} />
    {/* Style 04b — Kinetic Explainer v2: ikut rujukan, VO lelaki, telefon 3D realistik */}
    <Composition id="PocketTipsVO" component={ReelTips2} durationInFrames={TIPS2_TOTAL} fps={30} width={1080} height={1920} defaultProps={{music: 'music.mp3'}} />
    <Composition id="PocketTipsVOSubClair" component={ReelTips2} durationInFrames={TIPS2_TOTAL} fps={30} width={1080} height={1920} defaultProps={{music: 'music_subclair.mp3'}} />
    <Composition id="PocketTipsVOSubClairWide" component={ReelTips2} durationInFrames={TIPS2_TOTAL} fps={30} width={1920} height={1080} defaultProps={{music: 'music_subclair.mp3'}} />
    {/* Style 05 — Iklan Cetak Klasik: Berhenti panggil produk anda premium */}
    <Composition id="PocketPremium" component={ReelPremium} durationInFrames={PREMIUM_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 05b — original video + print-ad overlay graphics (English) */}
    {/* Style 05b — Print Ad overlay, episode 02: people buy safe decisions */}
    <Composition id="PocketPrintAd02" component={ReelPrintAd02} durationInFrames={PRINTAD02_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 05b — Print Ad overlay, episode 03: three things break a business */}
    <Composition id="PocketPrintAd03" component={ReelPrintAd03} durationInFrames={PRINTAD03_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 05b — Print Ad No. 04: soft-selling notes over the AI raya film "Janji" (BM) */}
    <Composition id="PocketPrintAd04" component={ReelPrintAd04} durationInFrames={PRINTAD04_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 05b — Print Ad No. 05: tell their story, not yours (Nike "Just Do It") */}
    <Composition id="PocketPrintAd05" component={ReelPrintAd05} durationInFrames={PRINTAD05_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="PocketPremiumEN" component={ReelPremiumEN} durationInFrames={PREMIUM_EN_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06 — Pocket Signature (mix of Styles 01–05, REF-04 content) */}
    <Composition id="PocketSignature" component={ReelSignature} durationInFrames={SIG_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06b — Pocket Signature content in the print-ad (Style 05) look */}
    <Composition id="PocketSignaturePrint" component={ReelSignaturePrint} durationInFrames={SIGP_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06c — Pocket Clean: REF-04 look with Pocket brand kit */}
    {/* Pocket Clean applied to own footage: cut-out talking head, upscaled, 16:9 */}
    <Composition id="PocketClean01Wide" component={ReelClean01} durationInFrames={CLEAN01_TOTAL} fps={30} width={1920} height={1080} />
    {/* "Janji" AI raya film — soft-sell teaser, 9:16 */}
    <Composition id="JanjiTeaser" component={ReelJanjiTeaser} durationInFrames={JANJI_TOTAL} fps={30} width={1080} height={1920} />
    {/* Pocket Clean tutorial: Edit Video Guna Claude, step by step (9:16) */}
    <Composition id="ClaudeEditTutorial" component={ReelClaudeEdit} durationInFrames={CE_TOTAL} fps={30} width={1080} height={1920} />
    {/* "Janji" breakdown (kupasan) — Pocket Clean, text only, 9:16 */}
    <Composition id="JanjiKupasan" component={ReelJanjiKupas} durationInFrames={KUPAS_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 07 — Pocket Showcase: before → final output, Kelas Video Guna AI (9:16) */}
    <Composition id="PocketShowcase" component={ReelShowcase} durationInFrames={SHOWCASE_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 08 — Pocket Collage: cut-out speaker + editorial collage typography (Dot / Nano talk) */}
    <Composition id="PocketCollageNano" component={ReelNano} durationInFrames={NANO_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 03 3D World — tips info videos from Pocket infographics (9:16) */}
    <Composition id="Tips3D-Colour" component={ReelTips3D} durationInFrames={TIPS3D_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Colour'}} />
    <Composition id="Tips3D-Produk" component={ReelTips3D} durationInFrames={TIPS3D_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Produk'}} />
    <Composition id="Tips3D-Angle" component={ReelTips3D} durationInFrames={TIPS3D_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Angle'}} />
    <Composition id="Tips3D-BRoll" component={ReelTips3D} durationInFrames={TIPS3D_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'BRoll'}} />
    <Composition id="Tips3D-Font" component={ReelTips3D} durationInFrames={TIPS3D_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Font'}} />
    {/* Style 09 Pocket Frames — tips videos in the "Frames" reel look (9:16, text only) */}
    <Composition id="Frames-Colour" component={ReelFramesTips} durationInFrames={FRAMES_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Colour'}} />
    <Composition id="Frames-Produk" component={ReelFramesTips} durationInFrames={FRAMES_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Produk'}} />
    <Composition id="Frames-Angle" component={ReelFramesTips} durationInFrames={FRAMES_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Angle'}} />
    <Composition id="Frames-BRoll" component={ReelFramesTips} durationInFrames={FRAMES_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'BRoll'}} />
    <Composition id="Frames-Font" component={ReelFramesTips} durationInFrames={FRAMES_TOTAL} fps={30} width={1080} height={1920} defaultProps={{setId: 'Font'}} />
    <Composition id="PocketSignatureClean" component={ReelSignatureClean} durationInFrames={SIGC_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="PocketSignatureCleanWide" component={ReelSignatureClean} durationInFrames={SIGC_TOTAL} fps={30} width={1920} height={1080} />
  </>
);
