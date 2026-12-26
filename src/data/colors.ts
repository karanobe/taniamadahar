import type { ImageMetadata } from 'astro';
import rani from '../assets/looks/rani.jpg';
import marigold from '../assets/looks/marigold.jpg';
import emerald from '../assets/looks/emerald.jpg';
import sindoor from '../assets/looks/sindoor.jpg';
import rosewood from '../assets/looks/rosewood.jpg';
import sRani from '../assets/swatches/rani.jpg';
import sMarigold from '../assets/swatches/marigold.jpg';
import sEmerald from '../assets/swatches/emerald.jpg';
import sSindoor from '../assets/swatches/sindoor.jpg';
import sRosewood from '../assets/swatches/rosewood.jpg';
import sChampagne from '../assets/swatches/champagne.jpg';
import sSage from '../assets/swatches/sage.jpg';
import sIvory from '../assets/swatches/ivory.jpg';
import p1 from '../assets/portfolio1.jpg';
import p2 from '../assets/portfolio2.jpg';
import p3 from '../assets/portfolio3.jpg';
import p4 from '../assets/portfolio4.jpg';
import p5 from '../assets/portfolio5.jpg';
import p6 from '../assets/portfolio6.jpg';
import p7 from '../assets/portfolio7.jpg';
import p8 from '../assets/portfolio8.jpg';
import p9 from '../assets/portfolio9.jpg';
import p10 from '../assets/portfolio10.jpg';
import p11 from '../assets/portfolio11.jpg';
import p12 from '../assets/portfolio12.jpg';
import rail from '../assets/hero.jpg';

export interface Look {
  id: string;
  name: string;
  /** Page ground. Every value is deep enough for pale text on top. */
  dye: string;
  swatch: ImageMetadata;
  note: string;
  /** Present on the five looks shown in the home page hero. */
  hero?: { img: ImageMetadata; alt: string; position: string };
  photos: { img: ImageMetadata; alt: string; caption: string }[];
}

export const COLORS: Look[] = [
  {
    id: 'rani',
    name: 'Rani',
    dye: '#9e0f4a',
    swatch: sRani,
    note: 'Hot pink under a trailing vine of gold.',
    hero: { img: rani, alt: 'Bride in a rani pink lehenga embroidered in gold, her groom behind her', position: '40% 35%' },
    photos: [
      { img: p5, alt: 'Couple between two wicker peacock chairs, the bride in a rani pink lehenga', caption: 'Rani pink lehenga' },
      { img: p12, alt: 'Bride in deep rani surrounded by nine bridesmaids in blush sarees', caption: 'The whole party, blush around rani' },
    ],
  },
  {
    id: 'marigold',
    name: 'Marigold',
    dye: '#a33d0c',
    swatch: sMarigold,
    note: 'Burnt orange, with a gold motif repeated from waist to hem.',
    hero: { img: marigold, alt: 'Bride smiling in a marigold orange lehenga in front of dark greenery', position: '50% 0%' },
    photos: [
      { img: p7, alt: 'Bride in a marigold lehenga and orange veil standing on a garden path', caption: 'Marigold lehenga, two dupattas' },
    ],
  },
  {
    id: 'emerald',
    name: 'Emerald',
    dye: '#0b4a3b',
    swatch: sEmerald,
    note: 'Sequins and deep green net, straight from the studio rail.',
    hero: { img: emerald, alt: 'Model in mirrorwork standing beside emerald and teal gowns on a studio rail', position: '72% 40%' },
    photos: [
      { img: rail, alt: 'Model standing among gowns on a studio rail, from rust to silver to emerald', caption: 'On the studio rail' },
    ],
  },
  {
    id: 'sindoor',
    name: 'Sindoor',
    dye: '#8a101c',
    swatch: sSindoor,
    note: 'The classic wedding red, edged in silver and mint.',
    hero: { img: sindoor, alt: 'Bride in a red lehenga holding hands with her groom in mint and gold', position: '30% 25%' },
    photos: [
      { img: p6, alt: 'Bride in red and groom in mint and gold walking hand in hand', caption: 'Red lehenga, mint dupatta' },
    ],
  },
  {
    id: 'rosewood',
    name: 'Rosewood',
    dye: '#5e3228',
    swatch: sRosewood,
    note: 'Dusky rose with a wide, densely worked border.',
    hero: { img: rosewood, alt: 'Bride holding a bouquet, her rose and copper lehenga swept wide', position: '50% 20%' },
    photos: [
      { img: p11, alt: 'Bride with a bouquet, her rose lehenga fanned out against a dark room', caption: 'Rose lehenga, full sweep' },
      { img: p8, alt: 'Couple sharing a first dance between sparkler fountains', caption: 'First dance' },
    ],
  },
  {
    id: 'champagne',
    name: 'Champagne',
    dye: '#6b4e2c',
    swatch: sChampagne,
    note: 'Pale gold net that takes its color from the light in the room.',
    photos: [
      { img: p1, alt: 'Model in a champagne lehenga leaning on a tall mirror', caption: 'Peach Bellini lehenga' },
      { img: p3, alt: 'Bride adjusting an off-shoulder champagne blouse in a mirror', caption: 'Champagne lehenga' },
    ],
  },
  {
    id: 'sage',
    name: 'Sage',
    dye: '#454d34',
    swatch: sSage,
    note: 'Soft green and blush, made for daylight ceremonies.',
    photos: [
      { img: p4, alt: 'Couple embracing in front of a geometric arch and pampas grass', caption: 'Sage and blush lehenga' },
      { img: p10, alt: 'Couple walking under a vine-covered garden arch', caption: 'Embroidered florals in the garden' },
    ],
  },
  {
    id: 'ivory',
    name: 'Ivory',
    dye: '#46505a',
    swatch: sIvory,
    note: 'Tonal beadwork, and one look saved for after dark.',
    photos: [
      { img: p9, alt: 'Bride in beaded ivory laughing beside a window with a bouquet', caption: 'Beaded ivory two-piece' },
      { img: p2, alt: 'Woman applying lipstick in a dark mirror, wearing a beaded blouse', caption: 'Olive Luxe lehenga' },
    ],
  },
];

export const HERO_LOOKS = COLORS.filter((c) => c.hero);
