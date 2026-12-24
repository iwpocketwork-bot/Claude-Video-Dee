// Content of Pocket's 5 tips infographics, turned into 3D World info videos.
export type Visual =
  | {kind: 'swatch'; colors: string[]; widths?: number[]}
  | {kind: 'readable'}
  | {kind: 'photo'; src: string}
  | {kind: 'drone'}
  | {kind: 'font'; family: string; weight: number; italic?: boolean; size?: number};
export type Tip = {title: string; desc: string; visual: Visual};
export type TipsSet = {id: string; category: string; no: string; title: string[]; accent: number; tips: Tip[]; pro: string};

const ph = (k: string, n: number): Visual => ({kind: 'photo', src: `tips3d/${k}${n}.jpg`});

export const SETS: TipsSet[] = [
  {
    id: 'Colour',
    category: 'Design & Branding',
    no: '12',
    title: ['5 Asas', 'Colour Theory'],
    accent: 1,
    tips: [
      {title: 'Complementary', desc: 'Warna bertentangan pada colour wheel. Contrast kuat.', visual: {kind: 'swatch', colors: ['#0a44b8', '#ff6a0d']}},
      {title: 'Analogous', desc: 'Warna berjiran. Nampak harmoni dan tenang.', visual: {kind: 'swatch', colors: ['#0a44b8', '#12b59b', '#31d983']}},
      {title: 'Monochromatic', desc: 'Satu warna dengan shade berbeza. Clean dan elegan.', visual: {kind: 'swatch', colors: ['#2a0a5c', '#7c5cbf', '#b3a0e6', '#d9cbff', '#f1ecff']}},
      {title: 'Rule 60-30-10', desc: '60% warna utama, 30% sekunder, 10% accent.', visual: {kind: 'swatch', colors: ['#06397a', '#0f9b86', '#f5891f'], widths: [60, 30, 10]}},
      {title: 'Check Readability', desc: 'Pastikan text jelas dibaca atas background.', visual: {kind: 'readable'}},
    ],
    pro: 'Warna accent guna sikit sahaja. Bila semua ditonjolkan, tiada yang menonjol.',
  },
  {
    id: 'Produk',
    category: 'Product Photography',
    no: '15',
    title: ['5 Tips Ambil Gambar', 'Produk Guna Phone'],
    accent: 1,
    tips: [
      {title: 'Light Tingkap', desc: 'Letak produk dekat tingkap, cahaya lembut dan percuma.', visual: ph('produk', 1)},
      {title: 'Background Clean', desc: 'Kain, kertas atau dinding yang plain. Elak yang berserabut.', visual: ph('produk', 2)},
      {title: 'DIY Reflector', desc: 'Card board putih atau foil untuk isi balik shadow.', visual: ph('produk', 3)},
      {title: 'Angle 45°', desc: 'Biasanya paling flattering untuk kebanyakan produk.', visual: ph('produk', 4)},
      {title: 'Edit Ringan', desc: 'Adjust brightness dan contrast sedikit. Jangan overdo.', visual: ph('produk', 5)},
    ],
    pro: 'Ambil foto dari beberapa angle, termasuk close-up detail. Customer nak tengok semua sisi.',
  },
  {
    id: 'Angle',
    category: 'Teknik Photography',
    no: '09',
    title: ['5 Angle yang', 'Nampak Pro'],
    accent: 1,
    tips: [
      {title: 'Eye Level', desc: 'Setara mata subject. Natural dan senang connect.', visual: ph('angle', 1)},
      {title: 'Low Angle', desc: 'Ambil dari bawah, subject nampak kuat dan power.', visual: ph('angle', 2)},
      {title: 'High Angle', desc: 'Ambil dari atas, subject nampak kecil dan vulnerable.', visual: ph('angle', 3)},
      {title: "Bird's Eye", desc: 'Ambil dari atas, macam drone. Nampak keseluruhan susun atur.', visual: {kind: 'photo', src: 'tips3d/drone.jpg'}},
      {title: 'Dutch Angle', desc: 'Condongkan kamera sikit untuk bina tension.', visual: ph('angle', 5)},
    ],
    pro: 'Jangan ambil satu angle sahaja. Cuba 3 angle berbeza, kemudian pilih yang paling kuat.',
  },
  {
    id: 'BRoll',
    category: 'Teknik Videography',
    no: '10',
    title: ['5 B-Roll Shot', 'Wajib Ada'],
    accent: 0,
    tips: [
      {title: 'Establishing Shot', desc: 'Wide shot lokasi, penonton tahu "kat mana".', visual: ph('broll', 1)},
      {title: 'Detail Shot', desc: 'Close-up tangan, objek atau tekstur.', visual: ph('broll', 2)},
      {title: 'Action Shot', desc: 'Rakam proses kerja yang tengah berlaku.', visual: ph('broll', 3)},
      {title: 'Reaction Shot', desc: 'Muka orang yang tengah dengar atau tengok.', visual: ph('broll', 4)},
      {title: 'Cutaway', desc: 'Shot sampingan untuk sorok jump cut semasa edit.', visual: ph('broll', 5)},
    ],
    pro: 'Rakam B-roll lebih banyak daripada yang anda rasa perlu. Editor akan berterima kasih.',
  },
  {
    id: 'Font',
    category: 'Graphic Design',
    no: '11',
    title: ['5 Tips', 'Pilih Font'],
    accent: 1,
    tips: [
      {title: 'Maksimum 2 Font', desc: 'Satu untuk heading, satu untuk body text.', visual: {kind: 'font', family: "'Poppins', sans-serif", weight: 800}},
      {title: 'Pilih yang Readable', desc: 'Cantik tak guna kalau susah dibaca.', visual: {kind: 'font', family: "'Poppins', sans-serif", weight: 400}},
      {title: 'Beza Size & Weight', desc: 'Heading bold besar, body regular kecil.', visual: {kind: 'font', family: "'Poppins', sans-serif", weight: 800, size: 1.25}},
      {title: 'Serif vs Sans-serif', desc: 'Sans-serif lebih clean untuk skrin, serif lebih classic.', visual: {kind: 'font', family: "'Playfair Display', serif", weight: 700}},
      {title: 'Spacing yang Selesa', desc: 'Jangan terlalu rapat. Bagi ruang antara huruf dan baris.', visual: {kind: 'font', family: "'Poppins', sans-serif", weight: 300, italic: true}},
    ],
    pro: 'Kalau ragu-ragu, guna satu font family dengan weight yang berbeza.',
  },
];
