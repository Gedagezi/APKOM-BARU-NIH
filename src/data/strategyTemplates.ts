import {
  CampaignObjective,
  MarketingChannel,
  StrategyInput,
  StrategyOutput,
  StrategyTemplate,
} from '../types';
import { formatIDR, generateId } from '../utils/formatters';

export const strategyTemplates: StrategyTemplate[] = [
  {
    id: 'tpl_brand_awareness',
    name: 'Brand Awareness Campaign Template',
    objective: 'Brand Awareness',
    tagline: 'Fokus pada jangkauan luas, pengenalan nilai brand, dan daya ingat pesan utama.',
    recommendedDuration: '4–6 Minggu',
    recommendedChannels: ['Instagram', 'TikTok', 'YouTube'],
    defaultPillars: [
      'Cerita & Nilai Inti Brand',
      'Edukasi Masalah yang Relevan dengan Audiens',
      'Konten Visual Mudah Dibagikan (Shareable)',
      'Kolaborasi Kreator & Bukti Sosial Awal',
    ],
    defaultFormats: ['Short Video (Reels / TikTok)', 'Carousel Informatif', 'Video Profil Singkat'],
    budgetSplit: [
      { category: 'Produksi Konten Visual & Video', percentage: 35 },
      { category: 'Distribusi Iklan Jangkauan (Reach Ads)', percentage: 40 },
      { category: 'Kolaborasi Kreator / Komunitas', percentage: 20 },
      { category: 'Cadangan Optimasi', percentage: 5 },
    ],
    kpiTargets: [
      { metric: 'Total Reach', target: '150.000+ akun unik' },
      { metric: 'Impressions', target: '350.000+ tayangan' },
      { metric: 'CPM Efektif', target: '< Rp 28.000' },
      { metric: 'Share & Save Rate', target: '>= 2,5% dari Reach' },
    ],
  },
  {
    id: 'tpl_product_launch',
    name: 'Product Launch Campaign Template',
    objective: 'Product Launch',
    tagline: 'Alur bertahap dari fase teaser, pengungkapan produk, hingga dorongan adopsi awal.',
    recommendedDuration: '4–8 Minggu',
    recommendedChannels: ['Instagram', 'TikTok', 'Website', 'Email Marketing'],
    defaultPillars: [
      'Teaser & Hitung Mundur Peluncuran',
      'Demonstrasi Keunggulan & Cara Pakai Produk',
      'Testimoni Pengguna Awal / Early Adopter',
      'Penawaran Khusus Periode Peluncuran',
    ],
    defaultFormats: ['Video Unboxing & Demo', 'Landing Page Produk', 'Carousel Spesifikasi', 'Email Peluncuran'],
    budgetSplit: [
      { category: 'Produksi Aset Peluncuran & Landing Page', percentage: 30 },
      { category: 'Iklan Awareness & Traffic Peluncuran', percentage: 40 },
      { category: 'Seeding Produk & Ulasan Kreator', percentage: 20 },
      { category: 'Retargeting Pembeli Awal', percentage: 10 },
    ],
    kpiTargets: [
      { metric: 'Kunjungan Halaman Produk', target: '15.000+ klik' },
      { metric: 'CTR Iklan Peluncuran', target: '>= 1,8%' },
      { metric: 'Pendaftar / Pembeli Awal', target: '300+ transaksi perdana' },
      { metric: 'ROAS Periode Launch', target: '>= 2,8x' },
    ],
  },
  {
    id: 'tpl_engagement',
    name: 'Engagement Campaign Template',
    objective: 'Engagement',
    tagline: 'Mendorong percakapan dua arah, komentar bermakna, simpanan konten, dan interaksi komunitas.',
    recommendedDuration: '4 Minggu',
    recommendedChannels: ['Instagram', 'TikTok', 'X'],
    defaultPillars: [
      'Pertanyaan & Polling Interaktif',
      'Konten Edukasi Praktis (Save-Worthy)',
      'Behind the Scenes & Sisi Manusiawi Brand',
      'Tantangan atau Partisipasi Audiens (UGC)',
    ],
    defaultFormats: ['Carousel Tips Ringkas', 'Story Polling & Q&A', 'Video Respon Komentar'],
    budgetSplit: [
      { category: 'Produksi Konten Interaktif', percentage: 45 },
      { category: 'Boost Konten Berperforma Tinggi', percentage: 30 },
      { category: 'Hadiah & Apresiasi Partisipasi Audiens', percentage: 15 },
      { category: 'Cadangan Eksperimen Format', percentage: 10 },
    ],
    kpiTargets: [
      { metric: 'Engagement Rate', target: '>= 4,0%' },
      { metric: 'Total Komentar & Share', target: '2.500+ interaksi' },
      { metric: 'Jumlah Konten Tersimpan (Saves)', target: '1.800+ saves' },
      { metric: 'Pertumbuhan Pengikut Organik', target: '+8% per bulan' },
    ],
  },
  {
    id: 'tpl_lead_generation',
    name: 'Lead Generation Campaign Template',
    objective: 'Lead Generation',
    tagline: 'Mengubah perhatian audiens menjadi prospek berkualitas melalui magnet nilai dan form terstruktur.',
    recommendedDuration: '4–6 Minggu',
    recommendedChannels: ['LinkedIn', 'Instagram', 'Website', 'Email Marketing'],
    defaultPillars: [
      'Studi Kasus & Bukti Hasil Nyata',
      'Sumber Daya Gratis (Panduan / Template / Webinar)',
      'Jawaban atas Hambatan Utama Prospek',
      'Ajakan Konsultasi atau Pendaftaran Jelas',
    ],
    defaultFormats: ['Lead Form / Landing Page', 'Infografis Studi Kasus', 'Video Testimoni Klien', 'Email Follow-up'],
    budgetSplit: [
      { category: 'Iklan Lead Generation & Retargeting', percentage: 50 },
      { category: 'Pengembangan Lead Magnet & Landing Page', percentage: 25 },
      { category: 'Materi Edukasi & Studi Kasus', percentage: 15 },
      { category: 'Otomasi Alur Email Follow-up', percentage: 10 },
    ],
    kpiTargets: [
      { metric: 'Jumlah Prospek (Leads)', target: '400+ prospek terverifikasi' },
      { metric: 'Conversion Rate Landing Page', target: '>= 12%' },
      { metric: 'Cost per Lead (CPL)', target: '< Rp 45.000' },
      { metric: 'CTR Iklan', target: '>= 1,6%' },
    ],
  },
  {
    id: 'tpl_sales_conversion',
    name: 'Sales Conversion Campaign Template',
    objective: 'Sales Conversion',
    tagline: 'Memaksimalkan penjualan terukur dengan penawaran tajam, bukti kepercayaan, dan retargeting.',
    recommendedDuration: '2–4 Minggu',
    recommendedChannels: ['Instagram', 'Facebook', 'Website', 'Email Marketing'],
    defaultPillars: [
      'Penawaran Utama & Nilai Tambah Produk',
      'Ulasan Pelanggan & Jaminan Kualitas',
      'Perbandingan Sebelum & Sesudah Penggunaan',
      'Pengingat Batas Waktu Promo (Urgency Wajar)',
    ],
    defaultFormats: ['Catalog / Dynamic Ads', 'Video Testimoni Singkat', 'Carousel Testimoni & Promo', 'Email Pengingat Keranjang'],
    budgetSplit: [
      { category: 'Iklan Konversi & Retargeting Keranjang', percentage: 55 },
      { category: 'Produksi Aset Iklan Berorientasi Produk', percentage: 25 },
      { category: 'Insentif Promo / Bundling', percentage: 15 },
      { category: 'Pengujian A/B Copy & Visual', percentage: 5 },
    ],
    kpiTargets: [
      { metric: 'ROAS (Return on Ad Spend)', target: '>= 3,5x' },
      { metric: 'Conversion Rate', target: '>= 2,5%' },
      { metric: 'CPC Efektif', target: '< Rp 3.500' },
      { metric: 'Total Transaksi Terkonversi', target: '250+ pesanan' },
    ],
  },
];

const channelRoleMap: Record<MarketingChannel, string> = {
  Instagram: 'Membangun kedekatan visual melalui Reels, Carousel edukatif, dan interaksi Story harian.',
  TikTok: 'Menjangkau audiens baru secara organik dan berbayar lewat video pendek autentik berdurasi 15–45 detik.',
  YouTube: 'Menyajikan pembahasan mendalam, demo lengkap, dan dokumentasi cerita brand berjangka panjang.',
  Facebook: 'Mendukung distribusi iklan tersegmen berdasarkan minat serta menjangkau komunitas grup relevan.',
  X: 'Menghidupkan percakapan cepat, utas edukatif, dan respons topik yang sedang dibahas audiens.',
  LinkedIn: 'Menyasar pengambil keputusan profesional dan B2B lewat studi kasus serta wawasan industri.',
  Website: 'Menjadi pusat konversi utama, katalog informasi resmi, dan halaman penangkap prospek.',
  'Email Marketing': 'Merawat hubungan dengan pelanggan atau prospek lewat buletin berkala dan pengingat penawaran.',
  'Offline Activation': 'Menghadirkan pengalaman langsung produk melalui acara komunitas, pameran, atau gerai fisik.',
};

const toneGuidanceMap: Record<string, string> = {
  Professional: 'Gunakan bahasa lugas, data yang terverifikasi, dan struktur pesan yang meyakinkan.',
  Friendly: 'Sapa audiens dengan hangat seperti rekan terpercaya dan hindari istilah yang terlalu kaku.',
  Educational: 'Fokus pada langkah praktis, penjelasan sebab-akibat, dan contoh nyata yang mudah dipraktikkan.',
  Entertaining: 'Sisipkan alur cerita ringan, hook visual cepat di 3 detik pertama, dan situasi keseharian.',
  Inspirational: 'Angkat aspirasi positif audiens serta perubahan nyata yang bisa dicapai bersama produk.',
  Persuasive: 'Tonjolkan manfaat langsung, bukti sosial pelanggan, dan ajakan bertindak (CTA) yang jelas.',
  Casual: 'Pakai kalimat percakapan sehari-hari yang natural, singkat, dan dekat dengan gaya bahasa target audiens.',
};

export function findTemplateByObjective(objective: CampaignObjective): StrategyTemplate {
  return (
    strategyTemplates.find((t) => t.objective === objective) ||
    strategyTemplates[0]
  );
}

export function buildDeterministicStrategy(
  input: StrategyInput,
  existingId?: string
): StrategyOutput {
  const template =
    strategyTemplates.find((t) => t.id === input.templateId) ||
    findTemplateByObjective(input.objective);

  const selectedChannels =
    input.channels.length > 0 ? input.channels : template.recommendedChannels;

  const charText =
    input.characteristics.length > 0
      ? input.characteristics.join(', ')
      : 'Aktif mencari solusi praktis di kanal digital';

  const budgetValue = input.budget > 0 ? input.budget : 25000000;

  const overview = `Campaign "${input.campaignName || 'Tanpa Judul'}" dirancang untuk brand ${
    input.brandName || 'Anda'
  } di industri ${input.industry || 'umum'} guna memasarkan ${
    input.productOrService || 'produk/layanan utama'
  }. Dengan durasi ${input.duration || template.recommendedDuration} dan estimasi anggaran ${formatIDR(
    budgetValue
  )}, seluruh aktivitas difokuskan pada tujuan ${input.objective} menggunakan kerangka "${
    template.name
  }". ${input.description ? input.description : ''}`.trim();

  const objectives = `Tujuan utama campaign ini adalah mencapai ${input.objective} secara terukur melalui ${
    selectedChannels.length
  } channel prioritas (${selectedChannels.join(', ')}). Persepsi brand yang ingin dibangun adalah "${
    input.desiredPerception || 'terpercaya, relevan, dan memberi nilai nyata bagi pengguna'
  }".`;

  const audiencePersona = `Target utama berada pada rentang usia ${
    input.targetAge || '22–38 tahun'
  }${input.gender && input.gender !== 'Semua' ? ` (${input.gender})` : ''} yang berdomisili di ${
    input.location || 'kota-kota besar di Indonesia'
  }. Karakteristik utama: ${charText}. Minat dominan meliputi ${
    input.interests || 'gaya hidup modern dan efisiensi harian'
  }. Tantangan utama (pain points) yang dihadapi adalah ${
    input.painPoints || 'keterbatasan waktu dan kebingungan memilih solusi yang tepat'
  }, dengan kebutuhan utama berupa ${
    input.needs || 'solusi yang jelas, transparan, dan mudah diakses'
  }. Kebiasaan konsumsi informasi: ${
    input.behavior || 'aktif membandingkan ulasan dan konten video pendek sebelum memutuskan'
  }.`;

  const mainCommunicationMessage = `"${
    input.mainMessage ||
    `${input.brandName || 'Brand'} hadir memberi cara yang lebih terarah untuk memenuhi kebutuhan Anda.`
  }" — Disampaikan dengan gaya komunikasi ${input.toneOfVoice}. ${
    toneGuidanceMap[input.toneOfVoice] || ''
  } Poin komunikasi kunci: ${
    input.keyPoints || 'Keunggulan produk, kejelasan manfaat, dan kemudahan akses.'
  }`;

  const campaignPositioning = `Mengusung tema "${
    input.campaignTheme || `${input.objective} Berbasis Nilai Nyata`
  }", ${input.brandName || 'brand'} memposisikan ${
    input.productOrService || 'penawarannya'
  } sebagai pilihan yang lebih terstruktur dan relevan dibanding pendekatan umum di pasar${
    input.competitorReferences
      ? `, dengan memperhatikan diferensiasi terhadap referensi kompetitor (${input.competitorReferences})`
      : ''
  }.`;

  const contentPillars = template.defaultPillars.map((pillar, idx) => {
    if (idx === 0 && input.campaignTheme) {
      return `${pillar} — Fokus tema "${input.campaignTheme}"`;
    }
    if (idx === 1 && input.painPoints) {
      return `${pillar} — Menjawab kendala: ${input.painPoints}`;
    }
    return pillar;
  });

  const channelStrategy = selectedChannels.map((ch, idx) => ({
    channel: ch,
    priority: idx + 1,
    role: channelRoleMap[ch],
  }));

  const timeline = [
    {
      phase: 'Fase 1 — Persiapan & Produksi Aset',
      duration: 'Minggu 1',
      focus: `Finalisasi pesan "${input.mainMessage || template.name}", pembuatan aset visual, dan penyiapan tracking link.`,
    },
    {
      phase: 'Fase 2 — Peluncuran & Distribusi Awal',
      duration: 'Minggu 2–3',
      focus: `Publikasi konten pilar utama di ${selectedChannels.slice(0, 2).join(' & ')} serta pemantauan respons audiens.`,
    },
    {
      phase: 'Fase 3 — Optimasi & Dorongan Konversi',
      duration: 'Minggu 4+',
      focus: 'Meningkatkan porsi format dengan performa tertinggi dan menjalankan evaluasi metrik mingguan.',
    },
  ];

  const budgetAllocation = template.budgetSplit.map((item) => ({
    category: item.category,
    percentage: item.percentage,
    amount: Math.round((budgetValue * item.percentage) / 100),
  }));

  const checklist = [
    { id: 'chk_1', item: 'Seluruh key visual dan copywriting telah sesuai tone of voice', done: true },
    { id: 'chk_2', item: 'Kalender konten mingguan terjadwal untuk seluruh channel prioritas', done: false },
    { id: 'chk_3', item: 'Parameter UTM dan tautan konversi sudah diuji sebelum tayang', done: false },
    { id: 'chk_4', item: 'Jadwal evaluasi performa mingguan sudah ditetapkan bersama tim', done: false },
  ];

  const now = new Date().toISOString();

  return {
    id: existingId || generateId('str'),
    title: input.campaignName || `Strategi ${input.brandName || 'Baru'}`,
    createdAt: now,
    updatedAt: now,
    input,
    sections: {
      overview,
      objectives,
      audiencePersona,
      mainCommunicationMessage,
      campaignPositioning,
      contentPillars,
      channelStrategy,
      contentFormats: template.defaultFormats,
      timeline,
      suggestedKpis: template.kpiTargets,
      budgetAllocation,
      checklist,
    },
  };
}

export const defaultStrategyInput: StrategyInput = {
  campaignName: 'Kampanye Kembali Aktif 2026',
  brandName: 'Karsa Living',
  industry: 'Home & Living',
  productOrService: 'Paket Tekstil Ruang Tamu Linen',
  description: 'Memperkenalkan koleksi tekstil rumah berbahan sejuk untuk keluarga muda urban.',
  objective: 'Brand Awareness',
  duration: '4 Minggu',
  budget: 30000000,
  targetAge: '25–38 tahun',
  gender: 'Semua',
  location: 'Jabodetabek, Bandung, Surabaya',
  characteristics: ['Menyukai desain minimalis', 'Aktif mencari inspirasi rumah di media sosial'],
  interests: 'Interior rumah, gaya hidup sehat, produk lokal berkualitas',
  painPoints: 'Sulit menemukan kain rumah yang sejuk, awet, dan warnanya serasi',
  needs: 'Panduan padu padan warna dan material yang tahan lama',
  behavior: 'Menonton video review singkat sebelum membeli secara online',
  mainMessage: 'Ruang nyaman dimulai dari pilihan material yang tepat.',
  toneOfVoice: 'Friendly',
  keyPoints: 'Bahan linen lokal sejuk, warna netral mudah dipadukan, garansi jahitan.',
  desiredPerception: 'Hangat, modern, dan dapat diandalkan untuk kebutuhan hunian harian.',
  campaignTheme: 'Nyaman Tanpa Berlebihan',
  competitorReferences: 'RuangTeduh Home, Kasa & Kayu',
  channels: ['Instagram', 'TikTok', 'Website'],
  templateId: 'tpl_brand_awareness',
};
