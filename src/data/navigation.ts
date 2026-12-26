export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Selected Work',
    links: [
      { label: 'Social Media Carousel', href: '#work' },
      { label: 'Social Media Feed & Promo', href: '#work' },
      { label: 'Social Media Story', href: '#work' },
      { label: 'Marketplace & Banner Cetak', href: '#work' },
      { label: 'Packaging Design', href: '#work' },
      { label: 'Streetwear & Illustration', href: '#work' },
    ],
  },
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Selected Work', href: '#work' },
      { label: 'Design Process', href: '#process' },
      { label: 'Services & Scope', href: '#services' },
      { label: 'Pengalaman & Pendidikan', href: '#about' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Software & Tools',
    links: [
      { label: 'Adobe Illustrator', href: '#about' },
      { label: 'Adobe Photoshop', href: '#about' },
      { label: 'Figma & Affinity', href: '#about' },
      { label: 'Canva', href: '#about' },
      { label: 'Blender (3D)', href: '#about' },
      { label: 'CapCut (Motion)', href: '#about' },
    ],
  },
];
