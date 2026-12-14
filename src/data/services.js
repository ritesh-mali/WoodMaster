import { IMAGES } from './images';

export const SERVICES = [
  {
    id: 'modular-kitchen',
    slug: 'modular-kitchen',
    title: 'Modular Kitchen',
    shortDesc:
      'Ergonomic L, U, and Island kitchens built with BWR marine ply, soft-close Hettich channels, and scratch-resistant acrylic or PU finishes.',
    fullDesc:
      'Designed specifically for Indian cooking workflows—heavy spice pull-outs, tall pantry units, moisture-proof sink cabinets, and German soft-close hardware. Every millimeter is measured on-site in Ravet & PCMC before factory-precision finishing.',
    image: IMAGES.services.kitchen,
    gallery: [IMAGES.gallery.kitchen1, IMAGES.gallery.kitchen2, IMAGES.gallery.kitchen3, IMAGES.gallery.kitchen4],
    iconName: 'ChefHat',
    badge: 'Most Popular',
    timeline: '25–30 Days',
    warranty: '10-Year Hardware & Ply Warranty',
    priceRange: 'Starts ₹1,45,000',
    features: [
      'Century / Greenply BWR 710 Marine Grade Plywood',
      'Hettich / Blum Soft-Close Tandem & Corner Carousels',
      'High-Gloss Acrylic, Matte PU & Natural Veneer Shutters',
      'Under-Cabinet Warm LED Profile & Chimney Ducting',
    ],
  },
  {
    id: 'wooden-furniture',
    slug: 'wooden-furniture',
    title: 'Wooden Furniture',
    shortDesc:
      'Heirloom-grade solid teak, sheesham & walnut consoles, TV units, wardrobes, mandirs, and study workstations.',
    fullDesc:
      'Crafted in our local workshop by master carpenters using seasoned Burma teak, Indian sheesham, and high-density engineered boards. Built with classic mortise-and-tenon joinery and hand-rubbed satin melamine or PU polish.',
    image: IMAGES.services.furniture,
    gallery: [IMAGES.gallery.livingWood1, IMAGES.gallery.livingWood2, IMAGES.gallery.furniture2],
    iconName: 'Armchair',
    badge: 'Signature Craft',
    timeline: '14–21 Days',
    warranty: '7-Year Structural Warranty',
    priceRange: 'Starts ₹18,500',
    features: [
      'Kiln-Seasoned Solid Teak & Sheesham Timber',
      'Bespoke TV Panels, Shoe Cabinets & Vastu Mandirs',
      'Termite & Borer Treated Undercoat Protection',
      'Hand-Sanded Satin Matte & Natural Oil Finishes',
    ],
  },
  {
    id: 'sofa-set',
    slug: 'sofa-set',
    title: 'Sofa Set',
    shortDesc:
      'L-shaped sectionals, Chesterfield loungers & wooden-arm 3+2 sets upholstered in spill-proof linen, velvet, or leatherette.',
    fullDesc:
      'Engineered for long family gatherings and effortless posture support. We pair seasoned hardwood inner frames with 40-density Sleepwell/Feather-foam cushioning and washable suede, linen, or plush velvet upholstery.',
    image: IMAGES.services.sofa,
    gallery: [IMAGES.gallery.sofa1, IMAGES.gallery.sofa2, IMAGES.gallery.sofa3],
    iconName: 'Sofa',
    badge: 'Custom Fabric',
    timeline: '12–16 Days',
    warranty: '5-Year Frame & Cushion Warranty',
    priceRange: 'Starts ₹38,000',
    features: [
      '40D High-Resilience Foam + Zigzag Spring Suspension',
      '120+ Stain-Resistant Suede, Linen & Velvet Swatches',
      'Solid Teak Exposed Legs or Brass Accent Base',
      'Custom L-Shape, Sofa-Cum-Bed & Recliner Modules',
    ],
  },
  {
    id: 'bedroom-set',
    slug: 'bedroom-set',
    title: 'Bedroom Set',
    shortDesc:
      'Hydraulic storage beds, floor-to-ceiling sliding wardrobes, dressing units, and cushioned fluted headboards.',
    fullDesc:
      'Maximize storage without sacrificing calm aesthetics. Our bedroom packages harmonize hydraulic king/queen beds, loft-integrated sliding wardrobes, and floating nightstands into one serene palette.',
    image: IMAGES.services.bedroom,
    gallery: [IMAGES.gallery.bedroom1, IMAGES.gallery.bedroom2, IMAGES.gallery.villa1],
    iconName: 'BedDouble',
    badge: 'Space Saver',
    timeline: '18–24 Days',
    warranty: '8-Year Structural & Lift Warranty',
    priceRange: 'Starts ₹85,000',
    features: [
      'Heavy-Duty Gas-Lift Hydraulic Under-Bed Storage',
      'Soft-Close Sliding & Hinged Full-Height Wardrobes',
      'Acoustic Fluted Wood & Tufted Velvet Headboards',
      'Integrated Dresser Mirrors with Warm Sensor LEDs',
    ],
  },
  {
    id: 'dining-table',
    slug: 'dining-table',
    title: 'Dining Table',
    shortDesc:
      '4, 6 & 8-seater solid teak, marble-top & live-edge dining sets with upholstered ergonomic chairs and benches.',
    fullDesc:
      'The centerpiece of every Indian home. Choose from chamfered solid teak planks, Italian statuario marble tops over sculpted wood bases, or compact extendable tables crafted for urban Pune apartments.',
    image: IMAGES.services.dining,
    gallery: [IMAGES.gallery.dining1, IMAGES.gallery.dining2, IMAGES.gallery.penthouse1],
    iconName: 'UtensilsCrossed',
    badge: 'Solid Timber',
    timeline: '15–20 Days',
    warranty: '7-Year Joinery Warranty',
    priceRange: 'Starts ₹36,000',
    features: [
      '4-Seater, 6-Seater & 8-Seater Bespoke Proportions',
      'Heat & Stain-Resistant Matte PU Top Coat',
      'Sculpted Lumbar-Support Dining Chairs & Benches',
      'Optional Onyx / Italian Marble Inlay Countertops',
    ],
  },
  {
    id: 'customized-work',
    slug: 'customized-work',
    title: 'Customized Work',
    shortDesc:
      'Floor-to-ceiling partitions, library walls, bar counters, home offices, and space-optimizing nook carpentry.',
    fullDesc:
      'Have an awkward pillar, under-stair void, or work-from-home corner? We design and build tailored wood-and-metal architectural pieces—CNC jaali dividers, foldable desks, hidden bar cabinets, and wall paneling.',
    image: IMAGES.services.custom,
    gallery: [IMAGES.gallery.custom1, IMAGES.gallery.heroLiving, IMAGES.gallery.penthouse1],
    iconName: 'Ruler',
    badge: 'Bespoke Fit',
    timeline: '10–18 Days',
    warranty: '5-Year Craftsmanship Warranty',
    priceRange: 'Custom Quote',
    features: [
      'Precision Laser Site Measurement & 3D Mockups',
      'Fluted Louvers, CNC Jaali & Cane Webbing Partitions',
      'Ergonomic WFH Desks, Bookshelves & Display Niches',
      'Seamless Matching to Existing Home Wood Tones',
    ],
  },
  {
    id: 'pop-false-ceiling',
    slug: 'pop-false-ceiling',
    title: 'POP (False Ceiling)',
    shortDesc:
      'Saint-Gobain gypsum & POP cove ceilings with concealed warm LED strips, magnetic track lights, and wooden rafters.',
    fullDesc:
      'Elevate room acoustics, hide AC copper piping/wiring, and sculpt soft ambient illumination. Executed cleanly by Wasim Saifi’s specialist POP & electrical team using galvanized GI framing and moisture-resistant boards.',
    image: IMAGES.services.pop,
    gallery: [IMAGES.gallery.popCeiling1, IMAGES.gallery.heroLiving, IMAGES.gallery.villa1],
    iconName: 'LampCeiling',
    badge: 'LED Integrated',
    timeline: '7–12 Days',
    warranty: '5-Year Anti-Sagging Warranty',
    priceRange: 'Starts ₹95 / sq.ft',
    features: [
      'Saint-Gobain Gyproc & Pure Bikaneri POP Finish',
      '0.5mm Heavy GI Channel Grid & Anti-Crack Mesh Tape',
      'Warm 3000K Cove Strips, Spotlights & Profile Lighting',
      'Teak Veneer Ceiling Rafters & Fan Reinforcement',
    ],
  },
  {
    id: 'painting-work',
    slug: 'painting-work',
    title: 'Painting Work',
    shortDesc:
      'Birla putty leveling, Royale luxury emulsions, Italian stucco textures, and PU wood & metal coatings.',
    fullDesc:
      'Pin-drop smooth walls before a single drop of paint hits the roller. We perform 2-coat putty, machine sanding, primer sealing, and washable Asian Paints Royale or textured feature finishes with zero mess.',
    image: IMAGES.services.painting,
    gallery: [IMAGES.gallery.painting1, IMAGES.gallery.livingWood2, IMAGES.gallery.bedroom2],
    iconName: 'PaintRoller',
    badge: 'Zero Mess',
    timeline: '6–12 Days',
    warranty: '4-Year Finish Warranty',
    priceRange: 'Starts ₹24 / sq.ft',
    features: [
      'Birla White Putty + Dust-Free Mechanical Sanding',
      'Asian Paints Royale, Velvet Touch & Stucco Textures',
      'Damp-Proof Balcony & Exterior WeatherCoat Solutions',
      'Full Furniture & Floor Masking During Execution',
    ],
  },
  {
    id: 'civil-work',
    slug: 'civil-work',
    title: 'Civil Work',
    shortDesc:
      'Wall alterations, granite kitchen platforms, Italian vitrified tiling, bathroom remodeling & waterproofing.',
    fullDesc:
      'True turnkey peace of mind—you don’t need a separate civil contractor. Our skilled masons and plumbers handle demolition, brick/AAC masonry, waterproofing, stone platforms, and laser-leveled flooring seamlessly.',
    image: IMAGES.services.civil,
    gallery: [IMAGES.gallery.civil1, IMAGES.gallery.kitchen4, IMAGES.gallery.villa1],
    iconName: 'Hammer',
    badge: 'Turnkey Ready',
    timeline: '10–25 Days',
    warranty: '5-Year Waterproofing & Tile Bond',
    priceRange: 'Site Inspection Quote',
    features: [
      'AAC Block / Brick Partitions & Structural Alterations',
      'Granite & Quartz Kitchen Platforms + Dado Tiling',
      'Dr. Fixit / Fosroc Bathroom & Balcony Waterproofing',
      'Epoxy-Grouted Large-Format Vitrified Floor Laying',
    ],
  },
];
