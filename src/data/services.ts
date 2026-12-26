export interface ServiceTier {
  id: string;
  label: string;
  headline: string;
  summary: string;
  columns: {
    name: string;
    scope: string;
    timeline: string;
    metrics: { label: string; value: string }[];
    extraMetrics: { label: string; value: string }[];
  }[];
}

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'social',
    label: 'Social Media',
    headline: 'Social Media Design',
    summary: 'Desain konten Carousel, Feed & Promo, hingga Story yang konsisten dan siap tayang.',
    columns: [
      {
        name: 'Story Pack',
        scope: 'Vertical 9:16',
        timeline: '2–3 Hari',
        metrics: [
          { label: 'Format', value: 'IG / TikTok Story' },
          { label: 'Safe-Zone', value: 'UI Optimized' },
          { label: 'Visual Style', value: 'Brand Matched' },
          { label: 'Output', value: 'PNG / JPG / MP4' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '2 Putaran' },
          { label: 'Tools', value: 'PS / AI / Canva' },
          { label: 'Handoff', value: 'Ready to Post' },
        ],
      },
      {
        name: 'Feed & Promo',
        scope: 'Single & Grid',
        timeline: '3–5 Hari',
        metrics: [
          { label: 'Fokus', value: 'Promo & Produk' },
          { label: 'Retouching', value: 'Color & Lighting' },
          { label: 'Tipografi', value: 'Tegas & Jelas' },
          { label: 'Adaptasi', value: 'Feed + Story' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '3 Putaran' },
          { label: 'Source File', value: 'AI / PSD / Figma' },
          { label: 'Template', value: 'Editable' },
        ],
      },
      {
        name: 'Carousel Series',
        scope: 'Multi-Slide',
        timeline: '4–7 Hari',
        metrics: [
          { label: 'Struktur', value: '5–10 Slide Flow' },
          { label: 'Storytelling', value: 'Hook ke CTA' },
          { label: 'Ikon & Grafis', value: 'Custom Vector' },
          { label: 'Konsistensi', value: 'Seamless Grid' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '3 Putaran' },
          { label: 'Copy Layout', value: 'Included' },
          { label: 'Handoff', value: 'PDF + PNG' },
        ],
      },
      {
        name: 'Monthly Retainer',
        scope: 'Full Social Kit',
        timeline: 'Bulanan',
        metrics: [
          { label: 'Cakupan', value: 'Feed + Carousel' },
          { label: 'Story', value: 'Promo Harian' },
          { label: 'Motion', value: 'Reels / CapCut' },
          { label: 'Turnaround', value: 'Cepat & Tepat' },
        ],
        extraMetrics: [
          { label: 'Koordinasi', value: 'Rutin' },
          { label: 'Bank Aset', value: 'Terorganisir' },
          { label: 'Fleksibel', value: 'Sesuai Brief' },
        ],
      },
    ],
  },
  {
    id: 'packaging',
    label: 'Packaging & Print',
    headline: 'Packaging & Media Cetak',
    summary: 'Desain kemasan produk, label, sampul marketplace, serta banner cetak resolusi tinggi.',
    columns: [
      {
        name: 'Marketplace Kit',
        scope: 'Storefront & Banner',
        timeline: '2–4 Hari',
        metrics: [
          { label: 'Platform', value: 'Shopee / Tokped' },
          { label: 'Sampul Toko', value: 'Header + Promo' },
          { label: 'Thumbnail', value: 'High-CTR Frame' },
          { label: 'Format', value: 'Web Optimized' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '2 Putaran' },
          { label: 'Badge Promo', value: 'Included' },
          { label: 'Source', value: 'PSD / AI' },
        ],
      },
      {
        name: 'Banner Cetak',
        scope: 'Spanduk & X-Banner',
        timeline: '2–3 Hari',
        metrics: [
          { label: 'Color Mode', value: 'CMYK Print-Ready' },
          { label: 'Skala', value: 'Large Format' },
          { label: 'Bleed & Margin', value: 'Presisi Cetak' },
          { label: 'Output', value: 'PDF / TIFF / AI' },
        ],
        extraMetrics: [
          { label: 'Pre-Press', value: 'Font Outlined' },
          { label: 'Revisi', value: '2 Putaran' },
          { label: 'Proofing', value: 'Digital Preview' },
        ],
      },
      {
        name: 'Packaging Label',
        scope: 'Box / Pouch / Botol',
        timeline: '5–7 Hari',
        metrics: [
          { label: 'Dieline', value: 'Presisi Produksi' },
          { label: 'Info Produk', value: 'Rapi & Terbaca' },
          { label: '3D Mockup', value: 'Blender / PS' },
          { label: 'Final File', value: 'Vector CMYK' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '3 Putaran' },
          { label: 'Barcode / Legal', value: 'Formatted' },
          { label: 'Vendor Ready', value: 'Ya' },
        ],
      },
      {
        name: 'Full Product Line',
        scope: 'Multi-SKU System',
        timeline: '2–3 Minggu',
        metrics: [
          { label: 'Sistem Grid', value: 'Konsisten' },
          { label: 'Color Coding', value: 'Per Varian' },
          { label: '3D Renders', value: 'Full Suite' },
          { label: 'Promo Kit', value: 'Marketplace' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: 'Iteratif' },
          { label: 'Koordinasi Cetak', value: 'Specs Sheet' },
          { label: 'Handoff', value: 'Master ZIP' },
        ],
      },
    ],
  },
  {
    id: 'illustration',
    label: 'Illustration & Apparel',
    headline: 'Illustration, Sport & Streetwear',
    summary: 'Ilustrasi vektor presisi, desain sport dinamis, hingga grafis kaos streetwear siap sablon.',
    columns: [
      {
        name: 'Vector Illustration',
        scope: 'Custom Artwork',
        timeline: '3–5 Hari',
        metrics: [
          { label: 'Gaya', value: 'Clean Vector' },
          { label: 'Skala', value: 'Infinite SVG/AI' },
          { label: 'Detail', value: 'Presisi Tinggi' },
          { label: 'Lisensi', value: 'Komersial' },
        ],
        extraMetrics: [
          { label: 'Tools', value: 'Illustrator / Affinity' },
          { label: 'Revisi', value: '2 Putaran' },
          { label: 'Formats', value: 'AI / SVG / PNG' },
        ],
      },
      {
        name: 'Sport Design',
        scope: 'Poster & Tim',
        timeline: '3–5 Hari',
        metrics: [
          { label: 'Komposisi', value: 'Dinamis & Bold' },
          { label: 'Manipulasi', value: 'Lighting & FX' },
          { label: 'Tipografi', value: 'Sport Display' },
          { label: 'Output', value: 'Print & Social' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: '3 Putaran' },
          { label: 'Jersey Mockup', value: 'Opsional' },
          { label: 'Resolusi', value: 'High-DPI' },
        ],
      },
      {
        name: 'Streetwear Tee',
        scope: 'Front + Back Graphic',
        timeline: '4–6 Hari',
        metrics: [
          { label: 'Estetika', value: 'Urban / Street' },
          { label: 'Separasi', value: 'Siap Sablon' },
          { label: 'Mockup', value: 'Apparel 3D/2D' },
          { label: 'File Master', value: 'Layered PSD/AI' },
        ],
        extraMetrics: [
          { label: 'Halftone', value: 'Screenprint Ready' },
          { label: 'Revisi', value: '3 Putaran' },
          { label: 'Hangtag', value: 'Opsional' },
        ],
      },
      {
        name: 'Capsule Collection',
        scope: '3–5 Desain Apparel',
        timeline: '2 Minggu',
        metrics: [
          { label: 'Konsep', value: 'Tema Terpadu' },
          { label: 'Grafis', value: 'Ilustrasi + Type' },
          { label: 'Lookbook', value: 'Social Assets' },
          { label: 'Produksi', value: 'Vendor Ready' },
        ],
        extraMetrics: [
          { label: 'Revisi', value: 'Iteratif' },
          { label: 'Mockup', value: 'Semua Varian' },
          { label: 'Handoff', value: 'Full Package' },
        ],
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: 'STEP 1',
    title: 'Brief & Riset Kebutuhan',
    description:
      'Memahami tujuan bisnis, target audiens, serta referensi visual yang dibutuhkan agar konsep desain tepat sasaran sejak awal.',
    cardTitle: '01 / Analisis Brief & Arah Visual',
    cardBadge: 'Tahap Strategi',
    cardMetric: 'Brief + Moodboard + Target Audiens',
  },
  {
    step: 'STEP 2',
    title: 'Eksplorasi & Pengembangan Desain',
    description:
      'Menerjemahkan konsep menjadi tata letak, tipografi, ilustrasi, atau kemasan menggunakan Adobe Illustrator, Photoshop, Figma, hingga Blender.',
    cardTitle: '02 / Eksekusi & Komposisi Visual',
    cardBadge: 'Tahap Desain',
    cardMetric: 'Illustrator + Photoshop + Figma',
  },
  {
    step: 'STEP 3',
    title: 'Refinement & Final Handoff',
    description:
      'Penyempurnaan detail, pengecekan teknis cetak atau digital, dan penyerahan file master secara rapi dan tepat waktu.',
    cardTitle: '03 / Finalisasi & Penyerahan Aset',
    cardBadge: 'Tahap Produksi',
    cardMetric: 'Print-Ready CMYK & Digital Assets',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '2020',
    label: 'MS. Digital Printing — Graphic Design (3 Bulan)',
    detail:
      'Mengawali pengalaman industri di percetakan digital, menangani persiapan file cetak, layout spanduk, banner, dan kontrol kualitas warna.',
  },
  {
    year: '2021',
    label: 'PT. Indomarco Prismatama — Graphic Design (3 Bulan)',
    detail:
      'Berkontribusi dalam pembuatan materi visual promosi ritel dengan ritme kerja cepat, rapi, dan sesuai standar korporat.',
  },
  {
    year: '2022–2024',
    label: 'PT. Global Prima Textile Indo — Graphic Design',
    detail:
      'Mengembangkan berbagai kebutuhan desain visual selama 2 tahun, mulai dari materi promosi produk, katalog, hingga aset komunikasi digital.',
  },
  {
    year: '2024–2025',
    label: 'PT. Ran Cosmetic Indonesia — Graphic Design',
    detail:
      'Menangani visual branding kosmetik, social media feed & carousel, sampul marketplace, serta desain kemasan produk yang menarik.',
  },
  {
    year: '2025–2026',
    label: 'PT. SWI Marine Indo — Graphic Design',
    detail:
      'Mengelola kebutuhan desain visual perusahaan secara menyeluruh—mulai dari materi digital, banner cetak, hingga komunikasi visual produk.',
  },
];

export const EDUCATION_HISTORY = [
  {
    school: 'Universitas Pamulang',
    detail: 'Semester 5 (Aktif)',
    period: 'Sekarang',
  },
  {
    school: 'SMK Bintang Nusantara',
    detail: 'Multimedia',
    period: '2017 – 2020',
  },
  {
    school: 'MTs Baitis Salmah',
    detail: 'Pendidikan Menengah Pertama',
    period: '2014 – 2017',
  },
  {
    school: 'SDN Pondok Pucung 01',
    detail: 'Pendidikan Dasar',
    period: '2008 – 2014',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Layanan desain apa saja yang paling sering dikerjakan?',
    answer:
      'Saya berpengalaman mengerjakan Social Media Design (Carousel, Feed, Story), Sampul Marketplace, Banner Cetak, Packaging Design, Sport Design, Illustration, dan T-Shirt Streetwear.',
  },
  {
    question: 'Software desain apa saja yang dikuasai?',
    answer:
      'Saya menggunakan Adobe Illustrator, Adobe Photoshop, Figma, Affinity, Canva, Blender (untuk kebutuhan 3D/mockup), serta CapCut untuk konten motion singkat.',
  },
  {
    question: 'Apakah bisa menangani desain untuk kebutuhan cetak (CMYK) sekaligus digital?',
    answer:
      'Ya. Berbekal pengalaman di MS. Digital Printing hingga industri kosmetik dan tekstil, saya terbiasa menyiapkan file digital (RGB) maupun file siap cetak (CMYK, bleed, dan dieline).',
  },
  {
    question: 'Bagaimana alur kerja jika ingin bekerja sama atau merekrut?',
    answer:
      'Silakan hubungi melalui email abc.ardi.xyz@gmail.com dengan menyertakan brief singkat atau kebutuhan posisi/proyek. Saya siap berdiskusi dan menyesuaikan kebutuhan desain Anda.',
  },
  {
    question: 'Apakah tersedia untuk proyek freelance maupun full-time?',
    answer:
      'Terbuka untuk diskusi proyek freelance, kontrak desain, maupun peluang kerja sama profesional yang sesuai dengan jadwal dan kebutuhan tim Anda.',
  },
];

export const TESTIMONIALS = [
  {
    author: 'Tim Marketing & Brand',
    role: 'Industri Kosmetik & Retail',
    rating: 5,
    quote:
      'Konten promo dan carousel yang dibuat selalu rapi, tepat waktu, dan langsung siap digunakan untuk kampanye marketplace maupun media sosial.',
  },
  {
    author: 'Divisi Produksi & Cetak',
    role: 'Percetakan & Tekstil',
    rating: 5,
    quote:
      'File desain selalu bersih dan siap naik cetak tanpa kendala teknis. Sangat teliti pada ukuran, warna, dan komposisi.',
  },
  {
    author: 'Klien Apparel & Sport',
    role: 'Streetwear & Komunitas',
    rating: 5,
    quote:
      'Eksekusi ilustrasi dan grafis kaos punya karakter yang kuat serta mudah diaplikasikan ke proses sablon.',
  },
  {
    author: 'Tim Operasional',
    role: 'Korporat & Marine',
    rating: 5,
    quote:
      'Adaptif terhadap berbagai kebutuhan desain mendadak namun tetap menjaga kualitas visual yang konsisten.',
  },
];

export const JOURNAL_EXPERIMENTS = [
  {
    id: 'exp-1',
    title: 'Social Media Carousel & Storytelling Visual',
    excerpt:
      'Menyusun alur informasi multi-slide yang ringkas, mudah dibaca di layar mobile, dan menjaga identitas brand.',
    image: `${import.meta.env.BASE_URL}assets/portfolio-slides/3.svg`,
    tag: 'Social Media',
  },
  {
    id: 'exp-2',
    title: 'Packaging Design & Dieline Siap Produksi',
    excerpt:
      'Menyeimbangkan estetika kemasan modern dengan keterbacaan informasi produk serta kesiapan file cetak.',
    image: `${import.meta.env.BASE_URL}assets/portfolio-slides/11.svg`,
    tag: 'Packaging',
  },
  {
    id: 'exp-3',
    title: 'Eksplorasi Ilustrasi Vektor & Sport Visual',
    excerpt:
      'Mengolah detail garis vektor dan pencahayaan dinamis untuk kebutuhan poster olahraga hingga aset karakter.',
    image: `${import.meta.env.BASE_URL}assets/portfolio-slides/9.svg`,
    tag: 'Sport & Vector',
  },
  {
    id: 'exp-4',
    title: 'Streetwear T-Shirt Graphic & Tipografi Urban',
    excerpt:
      'Menggabungkan ilustrasi bold dan tipografi ekspresif yang dirancang khusus untuk media apparel.',
    image: `${import.meta.env.BASE_URL}assets/portfolio-slides/12.svg`,
    tag: 'Streetwear',
  },
];
