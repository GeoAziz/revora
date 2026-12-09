export type CurrencyCode = 'CAD' | 'USD' | 'GBP' | 'EUR' | 'AUD' | 'JPY';
export type CountryCode = 'CA' | 'US' | 'GB' | 'EU' | 'AU' | 'JP';
export type VehicleCategory = 'Hypercar' | 'Supercar' | 'JDM' | 'Muscle' | 'Classic & Special';
export type EngineProfile = 'v12' | 'v16' | 'v8' | 'turbo6' | 'twinTurbo' | 'turbine';

export interface CurrencyConfig {
  country: string;
  countryCode: CountryCode;
  code: CurrencyCode;
  symbol: string;
  rate: number;
  zeroDecimal?: boolean;
}

export interface ProductVariant {
  id: string | null;
  image?: string;
  finish: string;
  available: boolean;
  missingMedia?: boolean;
  colorHex: string;
  paintType: string;
  stockNote?: string;
}

export interface ProductSpecs {
  scale: string;
  dimensionsMm: string;
  weightGrams: number;
  chassis: string;
  openingPanels: string[];
  driveSystem: string;
  mistCapacity: string;
  powerSource: string;
  triggerMode: string;
}

export interface Product {
  handle: string;
  title: string;
  category: VehicleCategory;
  seriesCode: string;
  featuredOrder: number;
  eta: string;
  isV12Chrome?: boolean;
  isFlagship?: boolean;
  saleCad?: number;
  regCad?: number;
  engineProfile: EngineProfile;
  engineLabel: string;
  rating: number;
  reviewCount: number;
  summary: string;
  specsText: string;
  specs: ProductSpecs;
  highlights: string[];
  ledAccentHex: string;
  variants: ProductVariant[];
}

export interface AccordionItemData {
  title: string;
  body: string;
}

export interface FaqItemData {
  q: string;
  a: string;
  topic: 'Mist & Tech' | 'Bundles & Pricing' | 'Shipping & Warranty' | 'Power & Care';
}

export interface ReviewItemData {
  id: string;
  author: string;
  location: string;
  modelHandle: string;
  modelTitle: string;
  finish: string;
  rating: number;
  date: string;
  verified: boolean;
  headline: string;
  text: string;
}

export const REV_CONFIG = {
  brandName: 'Revora',
  legalName: 'Haze',
  supportEmail: 'support@revora.com',
  baseCurrency: 'CAD' as CurrencyCode,
  unitSaleCad: 114.99,
  unitRegCad: 174.99,
  bundleDiscountRate: 0.15,
  twoCarDisplayTotalCad: 195.5,
  twoCarDisplayEachCad: 97.75,
};

export const REV_CURRENCIES: CurrencyConfig[] = [
  { country: 'Canada', countryCode: 'CA', code: 'CAD', symbol: 'CA$', rate: 1.0 },
  { country: 'United States', countryCode: 'US', code: 'USD', symbol: 'US$', rate: 0.713 },
  { country: 'United Kingdom', countryCode: 'GB', code: 'GBP', symbol: '£', rate: 0.56 },
  { country: 'European Union', countryCode: 'EU', code: 'EUR', symbol: '€', rate: 0.67 },
  { country: 'Australia', countryCode: 'AU', code: 'AUD', symbol: 'A$', rate: 1.1 },
  { country: 'Japan', countryCode: 'JP', code: 'JPY', symbol: '¥', rate: 109.0, zeroDecimal: true },
];

export const REV_PRODUCTS: Product[] = [
  {
    handle: 'muscle-coupe',
    title: 'Revora Muscle Coupe',
    saleCad: 112.19,
    regCad: 154.28,
    category: 'Muscle',
    seriesCode: 'Series 01',
    featuredOrder: 1,
    eta: 'Dec 21 – Jan 5',
    engineProfile: 'v8',
    engineLabel: 'Supercharged V8 Rumble',
    rating: 4.8,
    reviewCount: 42,
    summary:
      '1:24 die-cast alloy muscle coupe with 3 ml cool water exhaust mist, LED lights, and engine sound.',
    specsText:
      '1:24 scale · ~20.5 × 9.2 × 6 cm · 480 g · Opening doors, hood & trunk, folding mirrors, steerable front axle, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '205 × 92 × 60 mm',
      weightGrams: 480,
      chassis: 'Zinc-alloy body with matte ABS undertray & rubber tires',
      openingPanels: ['Dual Doors', 'Vented Hood', 'Rear Trunk', 'Folding Mirrors'],
      driveSystem: 'High-torque rear pull-back + steerable front axle',
      mistCapacity: '3 ml ultrasonic tank (30–45 min per fill)',
      powerSource: '3 × LR44 / AG13 replaceable cells',
      triggerMode: 'Front-wheel press & underbody 3-position switch',
    },
    highlights: [
      'Deep supercharged V8 startup & rev sequence',
      'Dual rear exhaust ports with illuminated vapor diffuser',
      'Heavy 480 g zinc-alloy chassis with folding side mirrors',
    ],
    ledAccentHex: '#f8fafc',
    variants: [
      {
        id: 'RH-MSC-BLK',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-black.jpg?v=1791968113',
        finish: 'Black',
        available: true,
        colorHex: '#1b1c20',
        paintType: 'Obsidian Gloss',
      },
      {
        id: 'RH-MSC-GRN',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-green.jpg?v=1791968140',
        finish: 'Green',
        available: true,
        colorHex: '#1e5c3a',
        paintType: 'Emerald Metallic',
      },
      {
        id: 'RH-MSC-PUR',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-purple.jpg?v=1791968231',
        finish: 'Purple',
        available: true,
        colorHex: '#592b82',
        paintType: 'Plum Metallic',
      },
    ],
  },
  {
    handle: 'autobahn-sedan',
    title: 'Revora Autobahn Sedan',
    saleCad: 105.18,
    regCad: 147.27,
    category: 'Supercar',
    seriesCode: 'Series 02',
    featuredOrder: 2,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'twinTurbo',
    engineLabel: 'Twin-Turbo Inline-6',
    rating: 4.7,
    reviewCount: 38,
    summary:
      '1:24 die-cast performance sedan with front-wheel trigger for LEDs, engine note, and exhaust mist.',
    specsText:
      '1:24 scale · ~20 × 8.5 × 6 cm · Opening doors, hood & trunk, black roof/hood stripes, steerable axle, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '200 × 85 × 60 mm',
      weightGrams: 455,
      chassis: 'Die-cast zinc alloy with carbon-look roof accents',
      openingPanels: ['Front Doors', 'Rear Doors', 'Hood', 'Trunk'],
      driveSystem: 'Pull-back rear drive + steerable front wheels',
      mistCapacity: '3 ml ultrasonic rear atomizer',
      powerSource: '3 × LR44 replaceable batteries',
      triggerMode: 'Front suspension press + door-open cabin chime',
    },
    highlights: [
      'Signature laser-style LED DRLs and full-width rear light bar',
      'Four opening doors revealing detailed sport bucket cockpit',
      'Factory-applied contrast roof and hood performance stripes',
    ],
    ledAccentHex: '#fef08a',
    variants: [
      {
        id: 'RH-AUT-BLK',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-black.jpg?v=1796500209',
        finish: 'Black',
        available: true,
        colorHex: '#1b1c20',
        paintType: 'Sapphire Black',
      },
      {
        id: 'RH-AUT-GRN',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-green.jpg?v=1796500209',
        finish: 'Green',
        available: true,
        colorHex: '#25603e',
        paintType: 'Isle Metallic Green',
      },
      {
        id: 'RH-AUT-YEL',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-yellow.jpg?v=1796500209',
        finish: 'Yellow',
        available: true,
        colorHex: '#d4a017',
        paintType: 'Track Yellow',
      },
      {
        id: 'RH-AUT-WHT',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-white.jpg?v=1796500209',
        finish: 'White',
        available: true,
        colorHex: '#e4e6eb',
        paintType: 'Alpine White',
      },
    ],
  },
  {
    handle: 'jdm-widebody',
    title: 'Revora JDM Widebody',
    saleCad: 119.20,
    regCad: 161.29,
    category: 'JDM',
    seriesCode: 'Series 03',
    featuredOrder: 3,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'turbo6',
    engineLabel: 'Turbocharged JDM + Blow-Off',
    rating: 4.9,
    reviewCount: 54,
    summary:
      '1:24 die-cast widebody with race livery, steering-wheel trigger, and 3-mode switch.',
    specsText:
      '1:24 scale · ~20.7 × 8.6 × 5.5 cm · Opening doors, hood & rear lid, 4-wheel suspension, rechargeable lithium battery.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '207 × 86 × 55 mm',
      weightGrams: 465,
      chassis: 'Widebody flared alloy shell with 4-wheel independent springs',
      openingPanels: ['Frameless Doors', 'Vented Hood', 'Rear Decklid'],
      driveSystem: '4-wheel spring suspension + pull-back rear axle',
      mistCapacity: '3 ml mist tank with crimson afterburner LED',
      powerSource: 'USB-C rechargeable lithium pack (cable included)',
      triggerMode: 'Steering-wheel horn press & 3-mode underbody switch',
    },
    highlights: [
      'Built-in USB-C rechargeable lithium cell for extended desk display',
      'Riveted widebody aero fenders with crisp motorsport livery',
      'Working 4-wheel coil suspension and rear diffuser mist jet',
    ],
    ledAccentHex: '#ef4444',
    variants: [
      {
        id: 'RH-JDM-RBK',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-model-jdm-redblack.jpg?v=1792109068',
        finish: 'Red / Black',
        available: true,
        colorHex: '#b81d2a',
        paintType: 'Crimson Carbon Two-Tone',
      },
      {
        id: 'RH-JDM-BYL',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-model-jdm-blueyellow.jpg?v=1792109068',
        finish: 'Blue / Yellow',
        available: true,
        colorHex: '#1d4ed8',
        paintType: 'Circuit Blue Livery',
      },
    ],
  },
  {
    handle: 'v12-supercar',
    title: 'Revora V12 Supercar',
    saleCad: 133.23,
    regCad: 175.32,
    category: 'Supercar',
    seriesCode: 'Series 04',
    featuredOrder: 4,
    eta: 'Dec 22 – Jan 6',
    engineProfile: 'v12',
    engineLabel: 'Naturally Aspirated V12',
    rating: 4.7,
    reviewCount: 31,
    summary:
      '1:24 gloss-finish die-cast supercar with LED lights, engine note, and rear exhaust mist.',
    specsText:
      '1:24 scale · ~22 × 8 × 6 cm · Opening doors, pull-back drive, ultrasonic cool water mist.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '220 × 80 × 60 mm',
      weightGrams: 490,
      chassis: 'Low-slung wedge alloy shell with glazed engine bay',
      openingPanels: ['Scissor Doors', 'Front Storage', 'Rear Louvers'],
      driveSystem: 'Pull-back drive + precision rubber slicks',
      mistCapacity: '3 ml cool-water vapor reservoir',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Front-wheel press & steady display light switch',
    },
    highlights: [
      '22 cm extended low-profile silhouette built for shelf prominence',
      'High-revving Italian-inspired V12 acoustic profile',
      'Dual center-exit mist nozzles backlit by warm amber LEDs',
    ],
    ledAccentHex: '#f97316',
    variants: [
      {
        id: 'RH-V12S-GRN',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-green2.jpg?v=1792368170',
        finish: 'Lime Green',
        available: true,
        colorHex: '#65a30d',
        paintType: 'Verde Gloss',
      },
      {
        id: 'RH-V12S-ORG',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-orange.jpg?v=1792367961',
        finish: 'Orange',
        available: true,
        colorHex: '#ea580c',
        paintType: 'Arancio Pearl',
      },
      {
        id: 'RH-V12S-BLK',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-black2.jpg?v=1792368189',
        finish: 'Black',
        available: false,
        colorHex: '#1b1c20',
        paintType: 'Nero Gloss',
        stockNote: 'Restocking next batch',
      },
    ],
  },
  {
    handle: 'mist-supercar',
    title: 'Revora V12 Chrome',
    saleCad: 140.25,
    regCad: 182.33,
    category: 'Hypercar',
    seriesCode: 'Flagship Edition',
    featuredOrder: 5,
    eta: 'Dec 18 – Jan 4',
    isV12Chrome: true,
    isFlagship: true,
    engineProfile: 'v12',
    engineLabel: 'High-Rev V12 Scream',
    rating: 4.9,
    reviewCount: 68,
    summary:
      'Chrome-plated 1:24 alloy flagship. Press the front wheel for lights, sound, and 3 ml exhaust mist. Doors, hood, and engine cover open.',
    specsText:
      '1:24 scale · ~21 × 9.6 × 5 cm · Butterfly doors, front hood & rear engine cover, steerable front axle, pull-back drive.',
    specs: {
      scale: '1:24 Collector Flagship',
      dimensionsMm: '210 × 96 × 50 mm',
      weightGrams: 520,
      chassis: 'Vacuum-electroplated mirror alloy body with full interior',
      openingPanels: ['Butterfly Doors', 'Front Hood', 'Rear Engine Cover'],
      driveSystem: 'Steerable front axle + rear pull-back drive',
      mistCapacity: '3 ml ultrasonic mist chamber (35–45 min runtime)',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Front-wheel push + continuous night-display switch',
    },
    highlights: [
      'Mirror-finish chameleon electroplating that shifts hue under desk light',
      'Full dihedral butterfly doors and articulated rear engine cover',
      'Precision 3 ml ultrasonic mist emitter with rear afterburner glow',
    ],
    ledAccentHex: '#c084fc',
    variants: [
      {
        id: 'RH-V12-SLV',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/713d9832220f1080de63da1dd43c2c85f430bd8aec181f566fc622a249f4cb39.jpg?v=1791927250',
        finish: 'Silver Chrome',
        available: false,
        colorHex: '#b4b8c2',
        paintType: 'Liquid Silver Electroplate',
        stockNote: 'Sold out — batch 04 incoming',
      },
      {
        id: 'RH-V12-GLD',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/bbc3cf64af8c587b4e7f85043c85af5335ec01e875ada64da614b06b7517a965.jpg?v=1791927250',
        finish: 'Gold Chrome',
        available: false,
        colorHex: '#c9a227',
        paintType: '24K Mirror Electroplate',
        stockNote: 'Sold out — batch 04 incoming',
      },
      {
        id: 'RH-V12-PUR',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/e52b35355bb29de40baf35a407da8970b53ddfe5c2d1eb2cd792e329f2ce9d01.jpg?v=1791927249',
        finish: 'Purple Chameleon',
        available: true,
        colorHex: '#6d28d9',
        paintType: 'Prismatic Chameleon',
      },
    ],
  },
  {
    handle: 'v16-hyper-gt',
    title: 'Revora V16 Hyper GT',
    saleCad: 140.25,
    regCad: 182.33,
    category: 'Hypercar',
    seriesCode: 'Series 05',
    featuredOrder: 6,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'v16',
    engineLabel: 'Quad-Turbo V16 Crescendo',
    rating: 4.8,
    reviewCount: 47,
    summary:
      '1:24 die-cast Hyper GT with front-wheel trigger, 3 ml mist tank, and opening engine cover.',
    specsText:
      '1:24 scale · ~21.5 × 9.5 × 6.5 cm · Opening doors, hood & engine cover, steerable front axle, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '215 × 95 × 65 mm',
      weightGrams: 510,
      chassis: 'Heavy-gauge two-tone zinc alloy with sculpted side C-line',
      openingPanels: ['Dual Doors', 'Front Frunk', 'Rear Engine Shroud'],
      driveSystem: 'Steerable front axle + rear pull-back drive',
      mistCapacity: '3 ml ultrasonic mist emitter',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Front-wheel press & underbody continuous light toggle',
    },
    highlights: [
      'Signature C-line sculpted body available in four collector liveries',
      'Quad-exhaust rear diffuser paired with full-width crimson LED blade',
      'Detailed V16 engine bay visible beneath lifting rear shroud',
    ],
    ledAccentHex: '#60a5fa',
    variants: [
      {
        id: 'RH-HGT-GRY',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-gray.jpg?v=1791967892',
        finish: 'Gray',
        available: true,
        colorHex: '#52525b',
        paintType: 'Titanium Satin',
      },
      {
        id: 'RH-HGT-BLK',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-black.jpg?v=1791967893',
        finish: 'Black',
        available: true,
        colorHex: '#1b1c20',
        paintType: 'Nocturne Black',
      },
      {
        id: 'RH-HGT-BLU',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-blue.jpg?v=1791967892',
        finish: 'Blue',
        available: true,
        colorHex: '#2563eb',
        paintType: 'French Racing Blue',
      },
      {
        id: 'RH-HGT-RED',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-red.jpg?v=1792368065',
        finish: 'Red',
        available: true,
        colorHex: '#dc2626',
        paintType: 'Rosso Corsa Gloss',
      },
    ],
  },
  {
    handle: 'track-hypercar',
    title: 'Revora Track Hypercar',
    saleCad: 126.21,
    regCad: 168.30,
    category: 'Hypercar',
    seriesCode: 'Series 06',
    featuredOrder: 7,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'v12',
    engineLabel: 'Track-Spec V12 + Downshift',
    rating: 4.8,
    reviewCount: 29,
    summary:
      '1:24 die-cast track hypercar with butterfly doors, front-wheel trigger, and 3 ml exhaust mist.',
    specsText:
      '1:24 scale · ~20 × 9.5 × 5.5 cm · Butterfly doors, hood & engine cover, steerable front axle, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '200 × 95 × 55 mm',
      weightGrams: 475,
      chassis: 'Aero-sculpted alloy monocoque with swan-neck rear wing',
      openingPanels: ['Butterfly Doors', 'Front Clamshell', 'Rear Engine Cover'],
      driveSystem: 'Steerable front axle + rear pull-back drive',
      mistCapacity: '3 ml ultrasonic mist chamber',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Front-wheel press & underbody LED/mist selector',
    },
    highlights: [
      'Aggressive swan-neck rear wing and exposed carbon-texture splitter',
      'Full butterfly door geometry with recessed cockpit harness details',
      'Available in iridescent Purple Chameleon and new Track Orange',
    ],
    ledAccentHex: '#a855f7',
    variants: [
      {
        id: 'RH-TRK-PUR',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-track-purple.jpg?v=1791967896',
        finish: 'Purple Chameleon',
        available: true,
        colorHex: '#7c3aed',
        paintType: 'Iridescent Violet',
      },
      {
        id: 'RH-TRK-WHT',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-track-white.jpg?v=1791977937',
        finish: 'White',
        available: false,
        colorHex: '#e4e6eb',
        paintType: 'Glacier White',
        stockNote: 'Sold out',
      },
      {
        id: 'RH-TRK-ORG',
        finish: 'Orange',
        available: true,
        missingMedia: true,
        colorHex: '#f97316',
        paintType: 'Papaya Track Orange',
      },
    ],
  },
  {
    handle: 'night-tank',
    title: 'Revora Night Tank',
    saleCad: 119.20,
    regCad: 161.29,
    category: 'Classic & Special',
    seriesCode: 'Tactical Edition',
    featuredOrder: 8,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'turbine',
    engineLabel: 'Jet Turbine Afterburner',
    rating: 4.9,
    reviewCount: 44,
    summary:
      '1:24 armored die-cast car with rear jet mist, blue glow, and cockpit control-panel lighting.',
    specsText:
      '1:24 scale · ~19.5 × 11.5 × 6.5 cm · Opening cockpit roof, lifting steering wheel, rear-wheel suspension.',
    specs: {
      scale: '1:24 Armored Special',
      dimensionsMm: '195 × 115 × 65 mm',
      weightGrams: 545,
      chassis: 'Faceted stealth-matte die-cast armor with oversized rear treads',
      openingPanels: ['Sliding Cockpit Canopy', 'Lifting Steering Column'],
      driveSystem: 'Heavy rear-wheel coil suspension + pull-back drive',
      mistCapacity: '3 ml rear jet nozzle with electric-blue LED backlit mist',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Roof canopy trigger & chassis stealth switch',
    },
    highlights: [
      'Heaviest model in the Revora lineup at 545 g of faceted armor alloy',
      'Rear thruster nozzle emits blue-illuminated cool-water jet mist',
      'Backlit instrument console glows inside the sliding armored cockpit',
    ],
    ledAccentHex: '#38bdf8',
    variants: [
      {
        id: 'RH-NTK-BLK',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-nighttank-front_6633b2f3-3e32-41c5-bd11-381785fc1223.jpg?v=1792460038',
        finish: 'Black',
        available: true,
        colorHex: '#18181b',
        paintType: 'Stealth Matte Armor',
      },
    ],
  },
  {
    handle: '80s-wedge',
    title: 'Revora 80s Wedge',
    saleCad: 98.16,
    regCad: 140.25,
    category: 'Classic & Special',
    seriesCode: 'Heritage 88',
    featuredOrder: 9,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'v12',
    engineLabel: 'Carbureted Retro V12',
    rating: 4.8,
    reviewCount: 36,
    summary:
      '1:24 retro wedge with pop-up headlights, scissor doors, rear wing, and 3 ml exhaust mist.',
    specsText:
      '1:24 scale · ~19 × 9.5 × 4.8 cm · 370 g · Pop-up headlights, scissor doors, opening hood/engine cover.',
    specs: {
      scale: '1:24 Heritage Scale',
      dimensionsMm: '190 × 95 × 48 mm',
      weightGrams: 370,
      chassis: 'Sharp-creased retro alloy body with phone-dial wheels',
      openingPanels: ['Pop-Up Headlights', 'Scissor Doors', 'Front Hood', 'Rear Engine Lid'],
      driveSystem: 'Rear pull-back + tactile headlight flip lever',
      mistCapacity: '3 ml quad-tip exhaust mist emitter',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Underbody headlight lever + front-wheel sound trigger',
    },
    highlights: [
      'Functional mechanical pop-up headlights with warm retro halogen LEDs',
      'True vertical scissor doors and signature 1980s rear pedestal wing',
      'Compact 48 mm stance sculpted from bedroom-poster supercar geometry',
    ],
    ledAccentHex: '#fde047',
    variants: [
      {
        id: 'RH-WDG-WHT',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-white.jpg?v=1791968336',
        finish: 'White',
        available: true,
        colorHex: '#e4e6eb',
        paintType: 'Bianco Poster White',
      },
      {
        id: 'RH-WDG-YEL',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-yellow.jpg?v=1791968454',
        finish: 'Yellow',
        available: true,
        colorHex: '#eab308',
        paintType: 'Giallo Fly Yellow',
      },
      {
        id: 'RH-WDG-RED',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-red.jpg?v=1791968781',
        finish: 'Red',
        available: true,
        colorHex: '#dc2626',
        paintType: 'Rosso Heritage Red',
      },
    ],
  },
  {
    handle: 'street-legend',
    title: 'Revora Street Legend',
    saleCad: 105.18,
    regCad: 147.27,
    category: 'JDM',
    seriesCode: 'Midnight Spec',
    featuredOrder: 10,
    eta: 'Dec 21 – Jan 5',
    engineProfile: 'turbo6',
    engineLabel: 'Twin-Turbo RB Straight-6',
    rating: 4.9,
    reviewCount: 51,
    summary:
      '1:24 die-cast street icon with steering-wheel trigger, underbody switch, and exhaust mist.',
    specsText:
      '1:24 scale · ~21.1 × 7.9 × 6.2 cm · Opening doors, hood & boot, steerable front wheels, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '211 × 79 × 62 mm',
      weightGrams: 460,
      chassis: 'Die-cast coupe body with quad circular rear LEDs',
      openingPanels: ['Dual Doors', 'Hood w/ Twin-Turbo Bay', 'Rear Boot'],
      driveSystem: 'Steerable front wheels + pull-back rear axle',
      mistCapacity: '3 ml single-cannon rear exhaust atomizer',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Steering-wheel press & 3-mode underbody switch',
    },
    highlights: [
      'Iconic quad round taillight LEDs paired with underglow chassis accent',
      'Detailed twin-turbo straight-six bay visible under the opening hood',
      'Available in Silver / Blue street stripe and Midnight Purple pearl',
    ],
    ledAccentHex: '#3b82f6',
    variants: [
      {
        id: 'RH-STL-SBL',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/street-legend-silver-blue.jpg?v=1795930696',
        finish: 'Silver / Blue',
        available: true,
        colorHex: '#3b82f6',
        paintType: 'Metallic Silver w/ Cobalt Stripes',
      },
      {
        id: 'RH-STL-MPU',
        image: 'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/street-legend-midnight-purple.jpg?v=1795930696',
        finish: 'Midnight Purple',
        available: true,
        colorHex: '#4c1d95',
        paintType: 'Deep Midnight Pearl',
      },
    ],
  },
  {
    handle: 'drift-coupe',
    title: 'Revora Drift Coupe',
    saleCad: 98.16,
    regCad: 140.25,
    category: 'JDM',
    seriesCode: 'Touge Spec',
    featuredOrder: 11,
    eta: 'Dec 18 – Jan 4',
    engineProfile: 'turbo6',
    engineLabel: 'High-Rev Touge Four / Turbo',
    rating: 4.8,
    reviewCount: 33,
    summary:
      '1:24 two-tone drift coupe with carbon-look hood, detailed engine bay, and exhaust mist.',
    specsText:
      '1:24 scale · ~20.5 cm long · Opening doors, hood & rear hatch, pull-back drive.',
    specs: {
      scale: '1:24 Collector Scale',
      dimensionsMm: '205 × 82 × 58 mm',
      weightGrams: 440,
      chassis: 'Classic two-tone alloy hatch with carbon-weave hood finish',
      openingPanels: ['Dual Doors', 'Carbon-Look Hood', 'Rear Liftback Hatch'],
      driveSystem: 'High-grip rear pull-back + steerable front wheels',
      mistCapacity: '3 ml side-angled drift exhaust mist nozzle',
      powerSource: '3 × LR44 replaceable cells',
      triggerMode: 'Front-wheel press & underbody display switch',
    },
    highlights: [
      'Two-tone mountain-pass styling with textured carbon-look hood',
      'Full opening rear liftback hatch and detailed strut-bar engine bay',
      'Angled titanium-look exhaust tip emits steady cool-water vapor',
    ],
    ledAccentHex: '#f8fafc',
    variants: [
      {
        id: 'RH-DRC-WBK',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/drift-coupe-3-white-black_9f6f57eb-cfee-4c83-9698-ae5980138226.webp?v=1795929554',
        finish: 'White / Black',
        available: true,
        colorHex: '#d4d4d8',
        paintType: 'Panda Two-Tone',
      },
      {
        id: 'RH-DRC-BRD',
        image:
          'https://cdn.shopify.com/s/files/1/0856/2055/5941/files/drift-coupe-4-black-red_41516137-d007-47c1-b60d-7891e16a5d7b.webp?v=1795929554',
        finish: 'Black / Red',
        available: true,
        colorHex: '#991b1b',
        paintType: 'Crimson Touge Two-Tone',
      },
    ],
  },
];

export const REV_ACCORDIONS: AccordionItemData[] = [
  {
    title: "What's in the box",
    body: '1:24 die-cast model car, precision 10 ml water filler dropper bottle, microfiber wipe cloth, and quick-start collector guide.',
  },
  {
    title: 'Specs & Materials',
    body: 'Electroplated or gloss-baked zinc-alloy metal body, LED headlights and taillights, authentic engine audio chip, ultrasonic cool-water mist atomizer, steerable front wheels, and pull-back drive.',
  },
  {
    title: 'How the mist works',
    body: 'A micro ultrasonic piezoelectric disc vibrates plain tap water into cool, dry micro-vapor—zero heat, zero smoke, zero odor. A 3 ml fill delivers 30–45 minutes of continuous exhaust mist.',
  },
  {
    title: 'Water and care',
    body: 'Use clean tap or filtered water only—never oils, fragrances, or vape liquids. Empty the reservoir if storing long-term and keep the underbody battery bay dry.',
  },
  {
    title: 'Shipping & delivery',
    body: 'Free tracked shipping worldwide. 3–7 business days processing; 7–14 business days US/CA; 10–20 business days international in double-walled foam collector packaging.',
  },
  {
    title: 'Returns & guarantee',
    body: '30-day damage guarantee: if your model arrives with transit damage or a hardware defect, send photo proof to support@revora.com for a free replacement or full refund—no return shipping required.',
  },
  {
    title: 'Safety',
    body: 'Precision adult collector display model, not suitable for children under 8. Contains small detachable components and button-cell or lithium batteries.',
  },
];

export const REV_FAQS: FaqItemData[] = [
  {
    topic: 'Mist & Tech',
    q: 'Is the exhaust mist real smoke or heat?',
    a: 'No. Every Revora model uses a cold ultrasonic water atomizer with plain tap water. There is no heating element, odor, or residue—making it completely safe for desks, shelves, and PC setups.',
  },
  {
    topic: 'Bundles & Pricing',
    q: 'How does the 2-car 15% discount work?',
    a: 'Add any 2 or more models or finishes to your cart and 15% off applies automatically—bringing two models to CA$195.50 (CA$97.75 each). No coupon code required.',
  },
  {
    topic: 'Bundles & Pricing',
    q: 'Can I mix different models and finishes for the bundle?',
    a: 'Yes. Any combination of 2+ models or colorways qualifies for the automatic 15% bundle discount, and the discount scales to 3, 4, or more cars.',
  },
  {
    topic: 'Shipping & Warranty',
    q: 'How long does tracked shipping take?',
    a: 'Orders process in 3–7 business days. Tracked delivery takes 7–14 business days in the US & Canada and 10–20 business days internationally.',
  },
  {
    topic: 'Shipping & Warranty',
    q: 'What if my model arrives damaged?',
    a: 'Every order is backed by our 30-day damage guarantee. Email support@revora.com with a photo of the issue for an immediate free replacement or full refund—no return required.',
  },
  {
    topic: 'Power & Care',
    q: 'Are batteries included or rechargeable?',
    a: 'The JDM Widebody features a built-in USB-C rechargeable lithium pack. All other models use standard replaceable LR44 / AG13 button cells for long shelf standby life.',
  },
  {
    topic: 'Mist & Tech',
    q: 'How long does one water fill last?',
    a: 'Each 3 ml reservoir runs for approximately 30 to 45 minutes of mist output. Refilling takes under 10 seconds with the included dropper bottle.',
  },
  {
    topic: 'Power & Care',
    q: 'Can I keep the LEDs on without engine sound?',
    a: 'Yes. The 3-position underbody switch lets you choose Off, Display Mode (steady headlights/taillights without audio), or Interactive Mode (lights + sound + mist trigger).',
  },
];

export const REV_REVIEWS: ReviewItemData[] = [
  {
    id: 'rev-1',
    author: 'Dani M.',
    location: 'Toronto, CA',
    modelHandle: 'mist-supercar',
    modelTitle: 'Revora V12 Chrome',
    finish: 'Purple Chameleon',
    rating: 5,
    date: 'Sep 26, 2026',
    verified: true,
    headline: 'Centerpiece of my desk setup',
    text: 'Looks unreal on my desk setup. The chameleon paint shifts under my monitor lightbar and the mist + LEDs at night are clean.',
  },
  {
    id: 'rev-2',
    author: 'Crystal Dow',
    location: 'Austin, US',
    modelHandle: 'muscle-coupe',
    modelTitle: 'Revora Muscle Coupe',
    finish: 'Black',
    rating: 5,
    date: 'Jun 8, 2026',
    verified: true,
    headline: 'Serious die-cast weight',
    text: 'Bought two for my partner—heavy die-cast feel, folding mirrors, and the water mist works straight out of the box.',
  },
  {
    id: 'rev-3',
    author: 'Kb',
    location: 'London, UK',
    modelHandle: 'jdm-widebody',
    modelTitle: 'Revora JDM Widebody',
    finish: 'Red / Black',
    rating: 5,
    date: 'Jul 21, 2026',
    verified: true,
    headline: 'Worth grabbing the 2-car bundle',
    text: 'Fast tracked shipping and solid foam packaging. USB-C charging on the Widebody is super convenient—already eyeing the Street Legend.',
  },
  {
    id: 'rev-4',
    author: 'Marcus Chen',
    location: 'Vancouver, CA',
    modelHandle: 'night-tank',
    modelTitle: 'Revora Night Tank',
    finish: 'Black',
    rating: 5,
    date: 'Oct 12, 2026',
    verified: true,
    headline: 'Blue jet mist hits different',
    text: 'Over half a kilo of matte metal. Sliding the canopy open and seeing the lit console with blue mist shooting out the back never gets old.',
  },
  {
    id: 'rev-5',
    author: 'Elena Rostova',
    location: 'Berlin, EU',
    modelHandle: '80s-wedge',
    modelTitle: 'Revora 80s Wedge',
    finish: 'White',
    rating: 5,
    date: 'Nov 3, 2026',
    verified: true,
    headline: 'Working pop-up headlights!',
    text: 'The little lever underneath flips the pop-up lights cleanly and the scissor doors hold their position firmly. Pure 80s nostalgia.',
  },
  {
    id: 'rev-6',
    author: 'Devon Brooks',
    location: 'Melbourne, AU',
    modelHandle: 'v16-hyper-gt',
    modelTitle: 'Revora V16 Hyper GT',
    finish: 'Blue',
    rating: 4,
    date: 'Oct 29, 2026',
    verified: true,
    headline: 'Sharp finish and crisp LED blade',
    text: 'Paint depth on the Racing Blue is immaculate. Took 12 days to Australia with live tracking the whole way.',
  },
];
