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
import {ReelSignatureClean, SIGC_TOTAL} from './signature/ReelSignatureClean';

import {AirVideo, AIR_TOTAL} from './info/AirVideo';
import {GajiVideo, GAJI_TOTAL} from './info/GajiVideo';
import {LangitVideo, LANGIT_TOTAL} from './info/LangitVideo';
import {NasiVideo, NASI_TOTAL} from './info/NasiVideo';
import {TidurVideo, TIDUR_TOTAL} from './info/TidurVideo';
import {PokokVideo, POKOK_TOTAL} from './info/PokokVideo';
import {KilatVideo, KILAT_TOTAL} from './info/KilatVideo';
import {DanaVideo, DANA_TOTAL} from './info/DanaVideo';
import {SampahVideo, SAMPAH_TOTAL} from './info/SampahVideo';
import {PedasVideo, PEDAS_TOTAL} from './info/PedasVideo';
import {SabunVideo, SABUN_TOTAL} from './info/SabunVideo';
import {MakananVideo, MAKANAN_TOTAL} from './info/MakananVideo';
import {SuriaVideo, SURIA_TOTAL} from './info/SuriaVideo';
import {BersinVideo, BERSIN_TOTAL} from './info/BersinVideo';
import {BateriVideo, BATERI_TOTAL} from './info/BateriVideo';
import {PelangiVideo, PELANGI_TOTAL} from './info/PelangiVideo';
import {LautVideo, LAUT_TOTAL} from './info/LautVideo';
import {MenguapVideo, MENGUAP_TOTAL} from './info/MenguapVideo';
import {JariVideo, JARI_TOTAL} from './info/JariVideo';
import {PerutVideo, PERUT_TOTAL} from './info/PerutVideo';
import {InflasiVideo, INFLASI_TOTAL} from './info/InflasiVideo';
import {KompaunVideo, KOMPAUN_TOTAL} from './info/KompaunVideo';
import {PermintaanVideo, PERMINTAAN_TOTAL} from './info/PermintaanVideo';
import {KospeluangVideo, KOSPELUANG_TOTAL} from './info/KospeluangVideo';
import {TelurVideo, TELUR_TOTAL} from './info/TelurVideo';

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
    <Composition id="PocketPremiumEN" component={ReelPremiumEN} durationInFrames={PREMIUM_EN_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06 — Pocket Signature (mix of Styles 01–05, REF-04 content) */}
    <Composition id="PocketSignature" component={ReelSignature} durationInFrames={SIG_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06b — Pocket Signature content in the print-ad (Style 05) look */}
    <Composition id="PocketSignaturePrint" component={ReelSignaturePrint} durationInFrames={SIGP_TOTAL} fps={30} width={1080} height={1920} />
    {/* Style 06c — Pocket Clean: REF-04 look with Pocket brand kit */}
    <Composition id="PocketSignatureClean" component={ReelSignatureClean} durationInFrames={SIGC_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="PocketSignatureCleanWide" component={ReelSignatureClean} durationInFrames={SIGC_TOTAL} fps={30} width={1920} height={1080} />
    {/* Info Explainer — 2D flat infographic + VO BM (Meta MMS) */}
    <Composition id="InfoAir" component={AirVideo} durationInFrames={AIR_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoGaji" component={GajiVideo} durationInFrames={GAJI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoLangit" component={LangitVideo} durationInFrames={LANGIT_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoNasi" component={NasiVideo} durationInFrames={NASI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoTidur" component={TidurVideo} durationInFrames={TIDUR_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoPokok" component={PokokVideo} durationInFrames={POKOK_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoKilat" component={KilatVideo} durationInFrames={KILAT_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoDana" component={DanaVideo} durationInFrames={DANA_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoSampah" component={SampahVideo} durationInFrames={SAMPAH_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoPedas" component={PedasVideo} durationInFrames={PEDAS_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoSabun" component={SabunVideo} durationInFrames={SABUN_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoMakanan" component={MakananVideo} durationInFrames={MAKANAN_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoSuria" component={SuriaVideo} durationInFrames={SURIA_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoBersin" component={BersinVideo} durationInFrames={BERSIN_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoBateri" component={BateriVideo} durationInFrames={BATERI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoPelangi" component={PelangiVideo} durationInFrames={PELANGI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoLaut" component={LautVideo} durationInFrames={LAUT_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoMenguap" component={MenguapVideo} durationInFrames={MENGUAP_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoJari" component={JariVideo} durationInFrames={JARI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoPerut" component={PerutVideo} durationInFrames={PERUT_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoInflasi" component={InflasiVideo} durationInFrames={INFLASI_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoKompaun" component={KompaunVideo} durationInFrames={KOMPAUN_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoPermintaan" component={PermintaanVideo} durationInFrames={PERMINTAAN_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoKospeluang" component={KospeluangVideo} durationInFrames={KOSPELUANG_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="InfoTelur" component={TelurVideo} durationInFrames={TELUR_TOTAL} fps={30} width={1080} height={1920} />
  </>
);
