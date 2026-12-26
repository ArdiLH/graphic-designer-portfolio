export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  category: string;
  filterGroup: 'social' | 'packaging' | 'illustration';
  year: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  deliverables: string[];
  clientType: string;
  accentColor: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'carousel-01',
    slug: 'social-media-carousel-01',
    index: '01',
    title: 'Social Media Carousel I',
    category: 'Social Media Design',
    filterGroup: 'social',
    year: '2025–2026',
    shortDescription:
      'Koleksi desain carousel edukatif dan promosi dengan alur visual yang terstruktur untuk meningkatkan engagement audiens.',
    fullDescription:
      'Rangkaian desain Social Media Carousel yang menggabungkan hierarki tipografi yang jelas, komposisi foto produk, dan transisi antar-slide yang konsisten untuk kebutuhan branding maupun kampanye digital.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/3.svg`,
    deliverables: ['Carousel Layout', 'Visual Storytelling', 'Copy Hierarchy', 'Export Ready'],
    clientType: 'Commercial & Brand Campaigns',
    accentColor: '#3EE98A',
    featured: true,
  },
  {
    id: 'carousel-02',
    slug: 'social-media-carousel-02',
    index: '02',
    title: 'Social Media Carousel II',
    category: 'Social Media Design',
    filterGroup: 'social',
    year: '2025–2026',
    shortDescription:
      'Eksplorasi lanjutan desain multi-slide untuk product highlight, informasi teknis, dan storytelling brand di Instagram.',
    fullDescription:
      'Seri lanjutan Social Media Carousel dengan pendekatan tata letak dinamis, kontras warna yang kuat, dan elemen grafis yang memandu pembaca dari slide pertama hingga call-to-action.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/4.svg`,
    deliverables: ['Multi-Slide System', 'Iconography', 'Brand Consistency', 'IG Ready'],
    clientType: 'Digital Brand Content',
    accentColor: '#8CF4B8',
  },
  {
    id: 'feed-promo-01',
    slug: 'social-media-feed-promo-01',
    index: '03',
    title: 'Social Media Feed & Promo I',
    category: 'Social Media & Promo',
    filterGroup: 'social',
    year: '2024–2026',
    shortDescription:
      'Desain visual feed dan materi promo komersial dengan fokus pada kejelasan penawaran dan daya tarik produk.',
    fullDescription:
      'Kumpulan desain Feed & Promo yang dirancang untuk menarik perhatian cepat di lini masa media sosial, menonjolkan visual produk, badge promo, serta tipografi yang tegas.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/5.svg`,
    deliverables: ['Feed Grid', 'Promo Key Visual', 'Retouching', 'Campaign Assets'],
    clientType: 'Retail & Consumer Brands',
    accentColor: '#3EE98A',
  },
  {
    id: 'feed-promo-02',
    slug: 'social-media-feed-promo-02',
    index: '04',
    title: 'Social Media Feed & Promo II',
    category: 'Social Media & Promo',
    filterGroup: 'social',
    year: '2024–2026',
    shortDescription:
      'Variasi kampanye promo musiman, peluncuran produk, dan konten informatif dengan identitas visual yang rapi.',
    fullDescription:
      'Pengembangan visual promosi untuk berbagai kebutuhan industri—dari kosmetik hingga produk komersial—dengan penekanan pada komposisi warna dan keterbacaan pesan.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/6.svg`,
    deliverables: ['Seasonal Promo', 'Product Compositing', 'Typography', 'Social Templates'],
    clientType: 'Multi-Industry Campaigns',
    accentColor: '#5EEAD4',
  },
  {
    id: 'social-story',
    slug: 'social-media-story',
    index: '05',
    title: 'Social Media Story',
    category: 'Social Media Design',
    filterGroup: 'social',
    year: '2024–2026',
    shortDescription:
      'Desain format vertikal (9:16) untuk Instagram Story, flash sale, pengumuman produk, dan interaksi harian.',
    fullDescription:
      'Optimasi komposisi vertikal 9:16 yang memperhatikan safe-zone antarmuka Instagram Story agar teks, CTA, dan fokus visual tetap tampil tajam di layar mobile.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/7.svg`,
    deliverables: ['9:16 Vertical Layout', 'CTA Framing', 'Story Templates', 'Quick Turnaround'],
    clientType: 'Daily Brand Activation',
    accentColor: '#3EE98A',
  },
  {
    id: 'marketplace-banner',
    slug: 'sampul-marketplace-banner-cetak',
    index: '06',
    title: 'Marketplace & Banner Cetak',
    category: 'Marketplace & Print',
    filterGroup: 'packaging',
    year: '2022–2026',
    shortDescription:
      'Desain sampul toko marketplace, banner digital e-commerce, serta spanduk dan media cetak skala besar.',
    fullDescription:
      'Menggabungkan kebutuhan konversi visual di platform marketplace dengan kesiapan teknis media cetak (CMYK, resolusi tinggi, dan proporsi spanduk/banner lapangan).',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/8.svg`,
    deliverables: ['Marketplace Banner', 'Print-Ready CMYK', 'Large Format', 'Storefront Cover'],
    clientType: 'E-Commerce & Offline Print',
    accentColor: '#4ADE80',
  },
  {
    id: 'sport-design',
    slug: 'sport-design',
    index: '07',
    title: 'Sport Design',
    category: 'Sport & Apparel',
    filterGroup: 'illustration',
    year: '2023–2026',
    shortDescription:
      'Eksplorasi desain bertema olahraga dengan energi dinamis, tipografi agresif, dan komposisi visual atletis.',
    fullDescription:
      'Karya visual bertema olahraga yang memadukan efek pencahayaan dramatis, komposisi dinamis, dan tipografi berkarakter kuat untuk poster, jersey, maupun konten tim.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/9.svg`,
    deliverables: ['Sport Poster', 'Dynamic Lighting', 'Jersey Visual', 'Key Visual'],
    clientType: 'Sport & Community Visuals',
    accentColor: '#3EE98A',
  },
  {
    id: 'illustration-design',
    slug: 'illustration-design',
    index: '08',
    title: 'Illustration Design',
    category: 'Illustration',
    filterGroup: 'illustration',
    year: '2022–2026',
    shortDescription:
      'Karya ilustrasi vektor dan digital dengan detail presisi untuk kebutuhan karakter, maskot, dan editorial.',
    fullDescription:
      'Pengembangan ilustrasi orisinal menggunakan Adobe Illustrator dan Affinity—mencakup garis vektor presisi, shading terstruktur, serta adaptasi gaya sesuai karakter proyek.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/10.svg`,
    deliverables: ['Vector Illustration', 'Character & Mascot', 'Line Art', 'Coloring'],
    clientType: 'Custom Illustration Projects',
    accentColor: '#6EE7B7',
  },
  {
    id: 'packaging-design',
    slug: 'packaging-design',
    index: '09',
    title: 'Packaging Design',
    category: 'Packaging Design',
    filterGroup: 'packaging',
    year: '2024–2026',
    shortDescription:
      'Desain kemasan produk, tata letak label, informasi komposisi, dan visualisasi 3D mockup yang siap produksi.',
    fullDescription:
      'Perancangan kemasan yang mempertimbangkan estetika rak, keterbacaan informasi produk, dan standar dieline produksi—membantu produk tampil meyakinkan di tangan konsumen.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/11.svg`,
    deliverables: ['Packaging Layout', 'Dieline & Label', '3D Mockup', 'Print Production'],
    clientType: 'Cosmetic & Product Packaging',
    accentColor: '#3EE98A',
    featured: true,
  },
  {
    id: 'streetwear-design',
    slug: 'tshirt-design-streetwear',
    index: '10',
    title: 'T-Shirt Design Streetwear',
    category: 'Apparel & Streetwear',
    filterGroup: 'illustration',
    year: '2023–2026',
    shortDescription:
      'Desain grafis kaos bergaya streetwear dengan perpaduan ilustrasi bold, tipografi eksperimental, dan estetika urban.',
    fullDescription:
      'Konsep grafis apparel streetwear yang siap sablon (separasi warna dan detail halftone), menonjolkan karakter visual yang kuat untuk brand clothing independen.',
    coverImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/12.svg`,
    deliverables: ['Apparel Graphic', 'Streetwear Type', 'Screenprint Ready', 'Mockup'],
    clientType: 'Clothing & Streetwear Brand',
    accentColor: '#8CF4B8',
  },
];
