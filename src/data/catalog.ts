import type { CurrencyCode, HouseProfile, Product } from '../types/store';

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/hero_menswear_atelier_1796630028609.jpg';

export const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
};

export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  const { symbol, rate } = CURRENCY_CONFIG[currency];
  const converted = Math.round(amountUsd * rate);
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export const FREE_COURIER_THRESHOLD_USD = 2500;
export const STANDARD_INSURED_COURIER_USD = 85;

export const PRODUCTS: Product[] = [
  {
    id: 'loro-piana-vicuna-overcoat',
    sku: 'SM-LP-401',
    brand: 'Loro Piana',
    name: 'Storm System Double-Breasted Cashmere Overcoat',
    category: 'Outerwear',
    priceUsd: 7850,
    origin: 'Quarona, Italy',
    availability: 'In Stock',
    image: '/src/assets/images/product_cashmere_overcoat_1796630028161.jpg',
    imageFocus: 'top',
    shortMaterial: '100% Baby Cashmere · Horn Buttons',
    description:
      'Cut in Quarona from double-faced virgin cashmere treated with Loro Piana Storm System wind-and-rain protection. Finished with hand-basted peak lapels, sculpted roped shoulders, and horn closures.',
    sizes: ['IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54'],
    sizeGuideLabel: 'Italian Tailored Sizing',
    specs: [
      { label: 'Composition', value: '100% Double-Faced Cashmere (680g)' },
      { label: 'Origin', value: 'Woven & Tailored in Piedmont, Italy' },
      { label: 'Construction', value: 'Full floating horsehair canvas' },
      { label: 'Hardware', value: 'Natural dark buffalo horn' },
    ],
  },
  {
    id: 'tom-ford-shelton-tuxedo',
    sku: 'SM-TF-208',
    brand: 'Tom Ford',
    name: 'Shelton Silk-Lapel Barathea Evening Jacket',
    category: 'Tailoring',
    priceUsd: 5490,
    origin: 'Milan, Italy',
    availability: 'In Stock',
    image: '/src/assets/images/product_tuxedo_jacket_1796630028775.jpg',
    imageFocus: 'center',
    shortMaterial: 'Super 150s Barathea Wool · Duchess Satin',
    description:
      'Architectural evening tailoring featuring Tom Ford’s signature strong shoulder line, hand-rolled grosgrain and silk satin peak lapels, silk-covered buttons, and hand-finished milanese buttonholes.',
    sizes: ['IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54'],
    sizeGuideLabel: 'Drop 7R Silhouette',
    specs: [
      { label: 'Composition', value: '100% Super 150s Barathea Wool' },
      { label: 'Lapel Trim', value: '100% Como Duchess Silk Satin' },
      { label: 'Origin', value: 'Crafted in Italy' },
      { label: 'Lining', value: 'Signature tonal Bemberg cupro' },
    ],
  },
  {
    id: 'brunello-cucinelli-suede-blouson',
    sku: 'SM-BC-314',
    brand: 'Brunello Cucinelli',
    name: 'Solomeo Unlined Lambskin Suede Blouson',
    category: 'Outerwear',
    priceUsd: 6200,
    origin: 'Solomeo, Italy',
    availability: 'Limited Allocation',
    image: '/src/assets/images/product_suede_bomber_1796630028871.jpg',
    imageFocus: 'center',
    shortMaterial: 'Full-Grain Lamb Suede · Cashmere Rib',
    description:
      'Supple, velvet-napped Umbrian lambskin suede engineered to drape like knitwear. Paired with double-ply cashmere rib-knit cuffs and collar, finished with carved horn buttons.',
    sizes: ['S (46)', 'M (48)', 'L (50)', 'XL (52)', 'XXL (54)'],
    sizeGuideLabel: 'Relaxed Italian Fit',
    specs: [
      { label: 'Composition', value: '100% Drum-Dyed Lambskin Suede' },
      { label: 'Knit Trim', value: '100% 4-Ply Cashmere Ribbing' },
      { label: 'Origin', value: 'Solomeo, Umbria, Italy' },
      { label: 'Care', value: 'Specialist leather atelier service' },
    ],
  },
  {
    id: 'john-lobb-city-ii-oxford',
    sku: 'SM-JL-112',
    brand: 'John Lobb',
    name: 'City II Museum Calfskin Cap-Toe Oxford',
    category: 'Footwear',
    priceUsd: 1980,
    origin: 'Northampton, England',
    availability: 'In Stock',
    image: '/src/assets/images/product_oxford_shoes_1796630030149.jpg',
    imageFocus: 'center',
    shortMaterial: 'Hand-Burnished Museum Calf · Goodyear Welted',
    description:
      'Constructed on the iconic 7000 last over 190 hand-executed operations in Northampton. Features mottled cognac museum calfskin, closed-channel oak-bark leather soles, and lasted cedar trees.',
    sizes: ['UK 7', 'UK 8', 'UK 8.5', 'UK 9', 'UK 10', 'UK 11'],
    sizeGuideLabel: '7000 Last · E Standard Width',
    specs: [
      { label: 'Upper', value: 'Hand-Antiqued French Museum Calfskin' },
      { label: 'Sole', value: 'Single Oak-Bark Tanned Leather, Goodyear Welt' },
      { label: 'Origin', value: 'Northampton, United Kingdom' },
      { label: 'Included', value: 'Lasted aromatic cedar shoe trees' },
    ],
  },
  {
    id: 'atelier-geneve-calibre-240',
    sku: 'SM-AG-901',
    brand: 'Atelier Genève',
    name: 'Calibre 240 Ultra-Thin 18k Rose Gold Dress Watch',
    category: 'Horology',
    priceUsd: 28400,
    origin: 'Geneva, Switzerland',
    availability: 'Limited Allocation',
    image: '/src/assets/images/product_chronograph_watch_1796630030608.jpg',
    imageFocus: 'center',
    shortMaterial: '18k 5N Rose Gold · Micro-Rotor Automatic',
    description:
      'An understated 38.5mm dress reference housing a 2.53mm solid-gold micro-rotor movement finished with Geneva stripes and hand-beveled bridges. Fitted with a slate vertical-brushed dial and hand-stitched alligator strap.',
    sizes: ['38.5 mm'],
    sizeGuideLabel: 'Includes Regular & Long Alligator Straps',
    specs: [
      { label: 'Case Material', value: '18k 5N Rose Gold, 6.8mm Profile' },
      { label: 'Movement', value: 'In-House Calibre 240 Micro-Rotor, 48h Reserve' },
      { label: 'Strap', value: 'Matte Espresso Mississippiensis Alligator' },
      { label: 'Origin', value: 'Geneva, Switzerland (Hallmark Certified)' },
    ],
  },
  {
    id: 'brioni-palazzo-ensemble',
    sku: 'SM-BR-515',
    brand: 'Brioni',
    name: 'Palazzo Charcoal Cashmere Coat & Ivory Flannel Ensemble',
    category: 'Tailoring',
    priceUsd: 9400,
    origin: 'Penne, Italy',
    availability: 'In Stock',
    image: '/src/assets/images/hero_menswear_atelier_1796630028609.jpg',
    imageFocus: 'top',
    shortMaterial: 'Double-Breasted Cashmere · Virgin Wool Flannel',
    description:
      'Assembled by Brioni’s master tailors in Penne, pairing a supple anthracite cashmere polo overcoat with pleated chalk-ivory worsted flannel trousers for effortless Roman silhouette.',
    sizes: ['IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54'],
    sizeGuideLabel: 'Roman Atelier Cut',
    specs: [
      { label: 'Overcoat', value: '100% Brushed Anthracite Cashmere' },
      { label: 'Trousers', value: '100% Super 160s Chalk Worsted Flannel' },
      { label: 'Origin', value: 'Hand-tailored in Penne, Abruzzo' },
      { label: 'Service', value: 'Complimentary bespoke trouser hemming' },
    ],
  },
];

export const HERITAGE_HOUSES: HouseProfile[] = [
  {
    name: 'Loro Piana',
    city: 'Quarona',
    founded: 'Est. 1924',
    specialty: 'Rare vicuña, baby cashmere & storm-treated weaves',
  },
  {
    name: 'Brioni',
    city: 'Rome & Penne',
    founded: 'Est. 1945',
    specialty: 'Hand-basted Roman tailoring & architectural drape',
  },
  {
    name: 'Brunello Cucinelli',
    city: 'Solomeo',
    founded: 'Est. 1978',
    specialty: 'Umbrian suede & noble-fiber casual elegance',
  },
  {
    name: 'Tom Ford',
    city: 'Milan',
    founded: 'Est. 2005',
    specialty: 'Sculpted eveningwear & satin peak-lapel suiting',
  },
  {
    name: 'John Lobb',
    city: 'Northampton',
    founded: 'Est. 1866',
    specialty: 'Bench-made Goodyear welted museum calfskin footwear',
  },
  {
    name: 'Atelier Genève',
    city: 'Geneva',
    founded: 'By Appointment',
    specialty: 'Ultra-thin micro-rotor mechanical dress horology',
  },
];
