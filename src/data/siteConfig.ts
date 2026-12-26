export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  name: 'Ardi Lukmanul Hakim',
  monogram: 'AL',
  profession: 'Graphic Designer',
  location: 'Indonesia',
  availability: 'Available for Work & Commissions',
  headlineTop: 'Graphic Designer &',
  headlineBottom: 'Visual Thinker.',
  description:
    'Graphic Designer yang kreatif, teliti, dan berpengalaman dalam mengembangkan desain visual. Mampu beradaptasi dengan berbagai kebutuhan desain serta menyelesaikan pekerjaan secara efektif dan tepat waktu.',
  email: 'abc.ardi.xyz@gmail.com',
  brandLogo: `${import.meta.env.BASE_URL}assets/logos/logo-placeholder.svg`,
  profileImage: `${import.meta.env.BASE_URL}assets/images/profile/ardi-profile.jpg`,
  aboutImage: `${import.meta.env.BASE_URL}assets/portfolio-slides/2.svg`,
  coverSlide: `${import.meta.env.BASE_URL}assets/portfolio-slides/1.svg`,
  socials: [
    { label: 'Email', handle: 'abc.ardi.xyz@gmail.com', href: 'mailto:abc.ardi.xyz@gmail.com' },
    { label: 'Portfolio', handle: 'Selected Works', href: '#work' },
    { label: 'Experience', handle: '2020 – 2026', href: '#about' },
    { label: 'Services', handle: 'Capabilities', href: '#services' },
  ] as SocialLink[],
  tools: [
    'Adobe Illustrator',
    'Adobe Photoshop',
    'Figma',
    'Affinity',
    'Canva',
    'Blender',
    'CapCut',
  ],
  disciplines: [
    'Social Media Carousel',
    'Social Media Feed & Promo',
    'Social Media Story',
    'Sampul Marketplace',
    'Banner Cetak',
    'Sport Design',
    'Illustration Design',
    'Packaging Design',
    'Streetwear Apparel',
    'Visual Communication',
  ],
};
