import constructionImg from '../assets/images/services-media/construction.png';
import estimationImg from '../assets/images/services-media/estimation.png';
import renovationImg from '../assets/images/services-media/renovation.png';
import constructionHero from '../assets/images/bg-images/constructionbg.jpeg';
import estimationHero from '../assets/images/bg-images/estimation.jpg';
import renovationHero from '../assets/images/bg-images/renovation.jpg';

export const company = {
  name: 'KHI Tameraat',
  tagline: 'Crafting dreams. We build, we renovate.',
  phone: '(+92) 312 1955286',
  phoneHref: 'tel:+923121955286',
  email: 'info@khitameraat.com',
  emailHref: 'mailto:info@khitameraat.com',
  address: 'Block D, Satellite Town, Rawalpindi',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61560569131512',
    instagram: 'https://www.instagram.com/khitameraat/',
    linkedin: 'https://www.linkedin.com/company/khitameraat/',
  },
};

export const services = [
  {
    slug: 'construction',
    title: 'Construction',
    image: constructionImg,
    heroImage: constructionHero,
    summary:
      'Residential, commercial and structural construction delivered end-to-end with strict quality control.',
    intro:
      'From foundations to finishing, our engineers manage every stage of the build so your project is delivered safely, on schedule and to specification.',
    offerings: [
      'Residential houses and villas',
      'Commercial and office build-outs',
      'Structural and civil works',
      'Grey structure and finishing',
      'Site supervision and project management',
    ],
  },
  {
    slug: 'estimation',
    title: 'Estimation & Drafting',
    image: estimationImg,
    heroImage: estimationHero,
    summary:
      'Accurate quantity takeoffs, cost estimates and technical drawings for projects in Pakistan and the USA.',
    intro:
      'Reliable numbers are the foundation of every successful project. We prepare detailed takeoffs, BOQs and drawings that help owners and contractors plan with confidence.',
    offerings: [
      'Quantity takeoff and BOQ',
      'Detailed cost estimation',
      'Architectural and structural drafting',
      'Centerline and reinforcement plans',
      'Grading reports',
    ],
  },
  {
    slug: 'renovation',
    title: 'Renovation',
    image: renovationImg,
    heroImage: renovationHero,
    summary:
      'Renovation and refurbishment that modernises homes, sports facilities and commercial spaces.',
    intro:
      'We breathe new life into existing spaces, improving function, comfort and value while keeping disruption to a minimum.',
    offerings: [
      'Home remodelling',
      'Commercial refurbishment',
      'Interior and exterior upgrades',
      'Flooring, plumbing and electrical works',
      'Facility and warehouse upgrades',
    ],
  },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    children: services.map((s) => ({ label: s.title, to: `/${s.slug}` })),
  },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];
