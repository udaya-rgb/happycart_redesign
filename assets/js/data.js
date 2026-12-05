// =========================================================================
// A. PRODUCT CATALOG (Exact 6 Products from Reference + Corrected Spelling)
// =========================================================================
const PRODUCTS = [
  {
    id: 'earbuds-anc',
    title: 'Wireless Earbuds',
    subtitle: 'ANC, 40H Battery',
    category: 'Audio & Wearables',
    price: 3499,
    mrp: 5999,
    discount: 42,
    rating: 4.8,
    reviews: '12,480',
    highlights: ['Active Noise Cancellation up to 45dB', '40-Hour Total Playtime with Fast Charge', 'Dual-Device Bluetooth 5.4 Multipoint'],
    image: 'assets/images/products/earbuds-anc.jpg'
  },
  {
    id: 'smartwatch-bt',
    title: 'Smartwatch',
    subtitle: 'BT Calling, Health Tracking',
    category: 'Audio & Wearables',
    price: 2799,
    mrp: 4499,
    discount: 38,
    rating: 4.6,
    reviews: '9,310',
    highlights: ['1.96" Always-On AMOLED Display', 'Crystal-Clear Single-Chip BT Calling', '24/7 SpO2, Heart Rate & 100+ Sports Modes'],
    image: 'assets/images/products/smartwatch-bt.jpg'
  },
  {
    id: 'laptop-14-i5',
    title: 'Laptop (14", i5, 16GB)',
    subtitle: 'Performance Laptop',
    category: 'Computing',
    price: 54990,
    mrp: 78990,
    discount: 30,
    rating: 4.7,
    reviews: '4,820',
    highlights: ['14" Full HD+ Anti-Glare IPS Display', '13th Gen Core i5 · 16GB LPDDR5 · 512GB NVMe SSD', 'Featherlight 1.38kg Aluminum Chassis'],
    image: 'assets/images/products/laptop-14-i5.jpg'
  },
  {
    id: 'mirrorless-camera',
    title: 'Mirrorless Camera',
    subtitle: '4K Recording',
    category: 'Cameras',
    price: 59990,
    mrp: 83990,
    discount: 28,
    rating: 4.9,
    reviews: '2,190',
    highlights: ['24.2MP APS-C Exmor CMOS Sensor', '4K 60fps 10-Bit Cinematic Video Recording', 'Real-Time Eye Autofocus & Vari-Angle LCD'],
    image: 'assets/images/products/mirrorless-camera.jpg'
  },
  {
    id: 'gaming-headset',
    title: 'Gaming Headset',
    subtitle: '7.1 Surround Sound',
    category: 'Gaming',
    price: 1649,
    mrp: 2999,
    discount: 45,
    rating: 4.5,
    reviews: '15,640',
    highlights: ['Virtual 7.1 Spatial Surround Drivers', 'Dynamic RGB Breathing Earcup Rings', 'Detachable Noise-Isolating Boom Mic'],
    image: 'assets/images/products/gaming-headset.jpg'
  },
  {
    id: 'portable-speaker-20w',
    title: 'Portable Speaker (20W)',
    subtitle: 'Deep Bass, Bluetooth 5.3',
    category: 'Audio & Wearables',
    price: 5999,
    mrp: 9999,
    discount: 40,
    rating: 4.8,
    reviews: '8,940',
    highlights: ['20W Racetrack Driver + Dual Bass Radiators', 'IP67 Waterproof & Dustproof Rugged Fabric', 'Bluetooth 5.3 with PartyBoost Stereo Pairing'],
    image: 'assets/images/products/portable-speaker-20w.jpg'
  }
];

// Additional Products for Tech Wishes & Beauty/Home Care Rows
const EXTRA_PRODUCTS = [
  {
    id: 'gan-charger-65w',
    title: '65W GaN III Fast Charger',
    subtitle: '3-Port USB-C PD + PPS',
    category: 'Power & Tech',
    section: 'tech',
    price: 1999,
    mrp: 3499,
    discount: 43,
    rating: 4.8,
    reviews: '6,410',
    highlights: ['Charges MacBook, iPhone & Earbuds simultaneously', 'GaN III Cool-Tech thermal protection', 'Foldable Indian pins'],
    image: 'assets/images/products/gan-charger-65w.jpg'
  },
  {
    id: 'powerbank-20k',
    title: '20,000mAh MagSafe Power Bank',
    subtitle: '22.5W Wireless + Wired PD',
    category: 'Power & Tech',
    section: 'tech',
    price: 2499,
    mrp: 4299,
    discount: 42,
    rating: 4.7,
    reviews: '8,120',
    highlights: ['Strong N52 Magnetic Snap Alignment', 'Digital LED Battery Percentage Display', 'Airline-Safe Li-Polymer Cells'],
    image: 'assets/images/products/powerbank-20k.jpg'
  },
  {
    id: 'nvme-ssd-1tb',
    title: '1TB Portable NVMe SSD',
    subtitle: '1050MB/s USB 3.2 Gen 2',
    category: 'Computing',
    section: 'tech',
    price: 6999,
    mrp: 11999,
    discount: 42,
    rating: 4.9,
    reviews: '3,950',
    highlights: ['Blazing 1050MB/s Read & Write Speeds', 'Shock-Resistant Anodized Aluminum Body', 'Includes USB-C to C & USB-A Cables'],
    image: 'assets/images/products/nvme-ssd-1tb.jpg'
  },
  {
    id: 'usb-c-hub-7in1',
    title: '7-in-1 Aluminum USB-C Hub',
    subtitle: '4K HDMI, 100W PD, SD/TF',
    category: 'Computing',
    section: 'tech',
    price: 1799,
    mrp: 3299,
    discount: 45,
    rating: 4.6,
    reviews: '5,290',
    highlights: ['4K @ 60Hz Ultra-HD HDMI Output', '100W Pass-Through Power Delivery', '3x USB 3.0 High-Speed Ports'],
    image: 'assets/images/products/usb-c-hub-7in1.jpg'
  },
  {
    id: 'smart-cam-360',
    title: '360° AI Home Security Cam',
    subtitle: '2K QHD, Night Vision, Two-Way Audio',
    category: 'Smart Home',
    section: 'tech',
    price: 1899,
    mrp: 3499,
    discount: 46,
    rating: 4.7,
    reviews: '11,040',
    highlights: ['360° Pan & 114° Vertical Tilt Coverage', 'AI Human Motion Detection Alerts', 'Supports up to 256GB microSD + Cloud'],
    image: 'assets/images/products/smart-cam-360.jpg'
  },
  {
    id: 'surge-protector',
    title: 'Smart Wi-Fi Surge Power Strip',
    subtitle: '4 AC Sockets + 4 USB Ports',
    category: 'Power & Tech',
    section: 'tech',
    price: 1299,
    mrp: 2199,
    discount: 41,
    rating: 4.6,
    reviews: '4,680',
    highlights: ['App & Voice Control (Alexa & Google Home)', '1500J Surge & Overload Protection', 'Individual Socket Scheduling'],
    image: 'assets/images/products/surge-protector.jpg'
  },
  {
    id: 'air-fryer-45l',
    title: 'Digital Air Fryer (4.5L)',
    subtitle: '8 Presets, 90% Less Oil',
    category: 'Home & Kitchen',
    section: 'lifestyle',
    price: 4499,
    mrp: 7999,
    discount: 44,
    rating: 4.8,
    reviews: '7,820',
    highlights: ['360° Rapid Air Crisp Convection', 'Touch LED Digital Control Panel', 'Dishwasher-Safe Non-Stick Basket'],
    image: 'assets/images/products/air-fryer-45l.jpg'
  },
  {
    id: 'vitamin-c-serum',
    title: '15% Vitamin C Glow Serum',
    subtitle: 'Dermatologist Tested · 30ml',
    category: 'Beauty',
    section: 'lifestyle',
    price: 499,
    mrp: 899,
    discount: 44,
    rating: 4.7,
    reviews: '14,210',
    highlights: ['Pure L-Ascorbic Acid + Ferulic Acid', 'Brightens Dark Spots & Boosts Collagen', 'Fragrance-Free & Non-Comedogenic'],
    image: 'assets/images/products/vitamin-c-serum.jpg'
  },
  {
    id: 'espresso-maker',
    title: 'Barista Espresso Coffee Maker',
    subtitle: '15-Bar Pressure + Milk Frother',
    category: 'Home & Kitchen',
    section: 'lifestyle',
    price: 7499,
    mrp: 12999,
    discount: 42,
    rating: 4.8,
    reviews: '3,110',
    highlights: ['15-Bar Italian Pump for Rich Crema', '360° Swivel Steam Wand for Cappuccinos', '1.5L Removable Transparent Water Tank'],
    image: 'assets/images/products/espresso-maker.jpg'
  },
  {
    id: 'air-purifier-hepa',
    title: 'True HEPA H13 Air Purifier',
    subtitle: 'Covers 450 sq.ft · PM2.5 Sensor',
    category: 'Home & Kitchen',
    section: 'lifestyle',
    price: 6499,
    mrp: 10999,
    discount: 41,
    rating: 4.7,
    reviews: '5,490',
    highlights: ['Captures 99.97% Allergens, Dust & Smoke', 'Whisper-Quiet 22dB Sleep Mode', 'Real-Time Air Quality Color Ring'],
    image: 'assets/images/products/air-purifier-hepa.jpg'
  },
  {
    id: 'electric-toothbrush',
    title: 'Sonic Pro Electric Toothbrush',
    subtitle: '5 Brushing Modes · 60-Day Battery',
    category: 'Beauty',
    section: 'lifestyle',
    price: 1499,
    mrp: 2999,
    discount: 50,
    rating: 4.8,
    reviews: '9,870',
    highlights: ['42,000 Micro-Brushes Per Minute', 'Smart 2-Minute QuadPacer Timer', 'Includes 4 DuPont Replacement Heads'],
    image: 'assets/images/products/electric-toothbrush.jpg'
  },
  {
    id: 'aroma-diffuser',
    title: 'Ultrasonic Aroma Diffuser',
    subtitle: '7 Ambient LED Colors · Auto Shut-Off',
    category: 'Home & Kitchen',
    section: 'lifestyle',
    price: 1199,
    mrp: 2299,
    discount: 48,
    rating: 4.6,
    reviews: '4,320',
    highlights: ['Whisper-Quiet Ultrasonic Cool Mist', '7 Soothing Mood Lighting Presets', 'BPA-Free 400ml Capacity'],
    image: 'assets/images/products/aroma-diffuser.jpg'
  },
  {
    id: 'electric-kettle-18l',
    title: 'Electric Kettle 1.8L',
    subtitle: 'Stainless Steel · Auto Shut-Off',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 1299,
    mrp: 2499,
    discount: 48,
    rating: 4.7,
    reviews: '11,240',
    highlights: ['1500W rapid-boil concealed element', 'Cordless 360° swivel base', 'Cool-touch handle and auto shut-off'],
    image: 'assets/images/products/electric-kettle.svg'
  },
  {
    id: 'mixer-grinder-750w',
    title: 'Mixer Grinder 750W',
    subtitle: '3 Jars · Copper Motor',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 3499,
    mrp: 5999,
    discount: 42,
    rating: 4.8,
    reviews: '9,870',
    highlights: ['750W copper-wound motor', 'Three stainless steel jars', 'Overload protection with 5-year warranty'],
    image: 'assets/images/products/mixer-grinder.svg'
  },
  {
    id: 'nonstick-cookware-set',
    title: 'Non-Stick Cookware Set',
    subtitle: '5 Pieces · Induction Ready',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 2199,
    mrp: 3999,
    discount: 45,
    rating: 4.6,
    reviews: '7,430',
    highlights: ['Five-piece induction-ready set', 'PFOA-free triple-layer coating', 'Even-heat forged aluminium base'],
    image: 'assets/images/products/cookware-set.svg'
  },
  {
    id: 'kitchen-storage-set',
    title: 'Airtight Kitchen Storage Set',
    subtitle: '6 Containers · BPA-Free',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 899,
    mrp: 1799,
    discount: 50,
    rating: 4.5,
    reviews: '12,110',
    highlights: ['Six stackable airtight containers', 'BPA-free food-grade plastic', 'Easy-lock silicone seals'],
    image: 'assets/images/products/storage-containers.svg'
  },
  {
    id: 'fresh-flower-bouquet',
    title: 'Fresh Chrysanthemum Bouquet',
    subtitle: 'Hand-Tied · 100 g',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 499,
    mrp: 899,
    discount: 44,
    rating: 4.7,
    reviews: '6,320',
    highlights: ['Fresh yellow chrysanthemums', 'Hand-tied with kraft wrap', 'Same-day delivery in select cities'],
    image: 'assets/images/products/flower-bouquet.svg'
  },
  {
    id: 'garbage-bags-30',
    title: 'Heavy-Duty Garbage Bags',
    subtitle: 'Medium · 30 Bags · Drawstring',
    category: 'Home Improvement',
    section: 'bestseller',
    price: 349,
    mrp: 699,
    discount: 50,
    rating: 4.6,
    reviews: '15,880',
    highlights: ['Tear-resistant oxo-biodegradable film', 'Secure drawstring closure', 'Leak-proof star-seal base'],
    image: 'assets/images/products/garbage-bags.svg'
  },
  {
    id: 'scrub-sponge-pack',
    title: 'Scrub Sponge Pads (6 Pack)',
    subtitle: 'Dual-Sided · Heavy Duty',
    category: 'Home Improvement',
    section: 'bestseller',
    price: 249,
    mrp: 499,
    discount: 50,
    rating: 4.7,
    reviews: '22,340',
    highlights: ['Six dual-sided scrub sponges', 'Non-scratch cleaning surface', 'Rinse-clean antimicrobial foam'],
    image: 'assets/images/products/scrub-sponges.svg'
  },
  {
    id: 'adhesive-wall-hooks',
    title: 'Adhesive Wall Hooks (12 Pack)',
    subtitle: 'Waterproof · No Drilling',
    category: 'Home Improvement',
    section: 'bestseller',
    price: 399,
    mrp: 799,
    discount: 50,
    rating: 4.5,
    reviews: '18,760',
    highlights: ['Twelve damage-free adhesive hooks', 'Holds up to 4 kg per hook', 'Waterproof and rust-resistant'],
    image: 'assets/images/products/wall-hooks.svg'
  },
  {
    id: 'lint-roller',
    title: 'Reusable Lint Roller',
    subtitle: 'Extra Sticky · 60 Sheets',
    category: 'Home Improvement',
    section: 'bestseller',
    price: 299,
    mrp: 599,
    discount: 50,
    rating: 4.6,
    reviews: '9,450',
    highlights: ['Extra-sticky 60-sheet refill', 'Ergonomic easy-peel handle', 'Perfect for clothes, sofas and cars'],
    image: 'assets/images/products/lint-roller.svg'
  },
  {
    id: 'spike-guard-extension',
    title: 'Spike Guard Extension Board',
    subtitle: '4 Sockets · Surge Protection',
    category: 'Home Improvement',
    section: 'bestseller',
    price: 799,
    mrp: 1499,
    discount: 47,
    rating: 4.7,
    reviews: '13,200',
    highlights: ['Four universal sockets with master switch', '1500J surge and overload protection', 'Heavy-duty 2-metre power cord'],
    image: 'assets/images/products/spike-guard.svg'
  },
  {
    id: 'iphone-17-pro-shop',
    title: 'iPhone 17 Pro (256GB)',
    subtitle: 'A19 Pro · Titanium Blue',
    category: 'Computing',
    section: 'bestseller',
    price: 134900,
    mrp: 144900,
    discount: 7,
    rating: 4.9,
    reviews: '8,760',
    highlights: ['A19 Pro chip with 6-core GPU', '48MP Pro camera system', 'Titanium frame with Ceramic Shield'],
    image: 'assets/images/hero/hero-iphone.jpg'
  },
  {
    id: 'macbook-pro-m4',
    title: 'MacBook Pro M4 14"',
    subtitle: '16GB · 512GB SSD',
    category: 'Computing',
    section: 'bestseller',
    price: 149900,
    mrp: 169900,
    discount: 12,
    rating: 4.9,
    reviews: '5,430',
    highlights: ['Apple M4 chip with 10-core CPU', 'Liquid Retina XDR display', 'Up to 22 hours of battery life'],
    image: 'assets/images/hero/hero-macbook.jpg'
  },
  {
    id: 'sony-studio-headphones',
    title: 'Sony Studio Headphones',
    subtitle: 'Wireless ANC · 40H Battery',
    category: 'Audio & Wearables',
    section: 'bestseller',
    price: 24990,
    mrp: 34990,
    discount: 29,
    rating: 4.8,
    reviews: '10,980',
    highlights: ['Industry-leading noise cancellation', '40-hour battery with quick charge', 'Hi-Res Audio and multipoint pairing'],
    image: 'assets/images/hero/hero-headphones.jpg'
  },
  {
    id: 'pro-kitchen-mixer',
    title: 'Pro Kitchen Stand Mixer',
    subtitle: '5.5L Bowl · 10 Speeds',
    category: 'Home & Kitchen',
    section: 'bestseller',
    price: 8999,
    mrp: 14999,
    discount: 40,
    rating: 4.8,
    reviews: '4,210',
    highlights: ['Powerful 1000W mixing motor', '5.5L stainless steel bowl', 'Ten speeds with dough hook and whisk'],
    image: 'assets/images/hero/hero-kitchen.jpg'
  }
];

const ALL_CATALOG = [...PRODUCTS, ...EXTRA_PRODUCTS];

const FASHION_COLLECTIONS = [
  { name: 'Puma, Adidas & More', offer: 'From ₹99', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M12 42C12 34 22 30 30 30L42 22L52 34V44H12V42Z" fill="#0b57d0"/><path d="M12 44H52V48H12V44Z" fill="#ffffff" stroke="#0b57d0" stroke-width="1.5"/></svg>` },
  { name: 'Peter England, Allen Solly', offer: 'Min. 10% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M20 14L10 22L16 28L20 25V50H44V25L48 28L54 22L44 14L32 20L20 14Z" fill="#1e3a8a"/></svg>` },
  { name: 'Fashion Accessories', offer: 'Min. 30% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><rect x="16" y="24" width="32" height="24" rx="6" fill="#0ea5e9"/><path d="M24 24V18C24 14 40 14 40 18V24" stroke="#0f172a" stroke-width="3"/></svg>` },
  { name: 'Groversons & Beauty', offer: 'Min. 10% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><rect x="22" y="22" width="20" height="30" rx="5" fill="#ec4899"/><rect x="26" y="14" width="12" height="8" rx="2" fill="#0f172a"/></svg>` },
  { name: 'Running & Walking Shoes', offer: 'From ₹100', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M10 40L26 26L38 32L54 36V44H10V40Z" fill="#2563eb"/><circle cx="24" cy="36" r="2" fill="#ffffff"/><circle cx="32" cy="36" r="2" fill="#ffffff"/></svg>` },
  { name: 'Everyday Fashion', offer: 'Min. 30% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M22 14H42L46 50H18L22 14Z" fill="#3b82f6"/><path d="M22 24H42" stroke="#ffffff" stroke-width="2"/></svg>` }
];

const SPORTS_COLLECTIONS = [
  { name: 'Fitness Essentials', offer: 'From ₹99', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><rect x="12" y="22" width="8" height="20" rx="3" fill="#0f172a"/><rect x="44" y="22" width="8" height="20" rx="3" fill="#0f172a"/><rect x="20" y="29" width="24" height="6" fill="#0b57d0"/></svg>` },
  { name: 'Sports Shoes & Sandals', offer: 'Min. 10% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M12 42C16 30 34 26 52 38V44H12V42Z" fill="#059669"/></svg>` },
  { name: 'Gym & Activewear', offer: 'Min. 30% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M20 14H44L40 48H24L20 14Z" fill="#0284c7"/></svg>` },
  { name: 'Health & Wellness', offer: 'Min. 10% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><rect x="18" y="18" width="28" height="28" rx="8" fill="#ef4444"/><path d="M32 24V40M24 32H40" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>` },
  { name: 'Running & Walking', offer: 'From ₹100', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="18" stroke="#0b57d0" stroke-width="4"/><path d="M32 22V32L38 36" stroke="#0b57d0" stroke-width="3" stroke-linecap="round"/></svg>` },
  { name: 'Outdoor & Adventure', offer: 'Min. 30% Off', svg: `<svg width="68" height="68" viewBox="0 0 64 64" fill="none"><path d="M12 46L32 16L52 46H12Z" fill="#1d4ed8"/><path d="M26 46L32 34L38 46H26Z" fill="#93c5fd"/></svg>` }
];

const FEATURED_BRANDS = [
  { name: 'Apple', mono: '', logo: 'assets/images/brands/apple.svg', offer: 'Up to ₹10,000 Off' },
  { name: 'Sony', mono: 'SN', logo: 'assets/images/brands/sony.png', offer: 'Up to 35% Off' },
  { name: 'Samsung', mono: 'SM', logo: 'assets/images/brands/samsung.png', offer: 'Up to 40% Off' },
  { name: 'Puma', mono: 'PM', logo: 'assets/images/brands/puma.svg', offer: 'Min. 50% Off' },
  { name: 'JBL', mono: 'JBL', logo: 'assets/images/brands/jbl.svg', offer: 'Up to 45% Off' },
  { name: 'Bosch', mono: 'BS', logo: 'assets/images/brands/bosch.svg', offer: 'Up to 30% Off' },
  { name: 'Havells', mono: 'HV', logo: 'assets/images/brands/havells.svg', offer: 'Up to 40% Off' },
  { name: 'Logitech', mono: 'LG', logo: 'assets/images/brands/logitech.png', offer: 'Up to 35% Off' }
];

const BRAND_BANNER_OFFERS = [
  {
    name: 'Apple',
    logo: 'assets/images/brands/apple.svg',
    title: 'MacBook Pro M4',
    blurb: 'Mind-blowing speed',
    offer: 'Up to ₹15,000 Off',
    image: 'assets/images/hero/hero-macbook.jpg',
    theme: 'apple',
    filter: 'Computing'
  },
  {
    name: 'Sony',
    logo: 'assets/images/brands/sony.png',
    title: 'Studio ANC Audio',
    blurb: 'Silence the world',
    offer: 'Up to 35% Off',
    image: 'assets/images/hero/hero-headphones.jpg',
    theme: 'sony',
    filter: 'Audio & Wearables'
  },
  {
    name: 'JBL',
    logo: 'assets/images/brands/jbl.svg',
    title: 'Portable Party Sound',
    blurb: 'Deep bass, all day',
    offer: 'Min. 45% Off',
    image: 'assets/images/products/portable-speaker-20w.jpg',
    theme: 'jbl',
    filter: 'Audio & Wearables'
  },
  {
    name: 'Havells',
    logo: 'assets/images/brands/havells.svg',
    title: 'Smart Home Essentials',
    blurb: 'Cleaner, smarter living',
    offer: 'Up to 40% Off',
    image: 'assets/images/products/air-purifier-hepa.jpg',
    theme: 'havells',
    filter: 'Home & Kitchen'
  }
];

const DISCOVERY_QUADS = [
  {
    title: 'More Items to Consider',
    cta: 'See all recommendations →',
    items: ['earbuds-anc', 'gan-charger-65w', 'smartwatch-bt', 'powerbank-20k']
  },
  {
    title: 'Keep Shopping For',
    cta: 'Continue shopping →',
    items: ['laptop-14-i5', 'nvme-ssd-1tb', 'usb-c-hub-7in1', 'gaming-headset']
  },
  {
    title: 'New Collection Near You',
    cta: 'Explore Chennai store →',
    items: ['air-fryer-45l', 'espresso-maker', 'air-purifier-hepa', 'aroma-diffuser']
  },
  {
    title: 'Electronics for Home & Office',
    cta: 'Shop Smart Office →',
    items: ['mirrorless-camera', 'portable-speaker-20w', 'smart-cam-360', 'surge-protector']
  }
];

const COUPONS_DATA = [
  { tag: 'Electronics Special', title: 'Flat ₹500 Instant Off', desc: 'Valid on orders above ₹2,999', code: 'HAPPY500', discount: 500 },
  { tag: 'HDFC & ICICI Cards', title: '10% Bank Cashback', desc: 'Up to ₹1,500 on Credit/Debit EMI', code: 'BANK10', discount: 350 },
  { tag: 'New User Welcome', title: 'Extra ₹100 Off First Order', desc: 'Applicable across all categories', code: 'FIRST100', discount: 100 },
  { tag: 'Audio & Gaming Fest', title: 'Flat ₹250 Off Audio', desc: 'On Earbuds, Headsets & Speakers', code: 'SOUND250', discount: 250 }
];

const HOT_TAGS = [
  'iPhone 17 Pro', 'Wireless Earbuds', '65W GaN Charger', 'AMOLED Smartwatch',
  '4K Mirrorless Camera', 'Gaming Headset 7.1', '20W Bluetooth Speaker',
  'Digital Air Fryer', '1TB NVMe SSD', 'MagSafe Power Bank', 'HEPA Air Purifier', 'Running Shoes'
];


const HERO_SPECIAL_ITEMS = {
  iphone17pro: {
    id: 'iphone-17-pro',
    title: 'iPhone 17 Pro (256GB, Titanium Blue)',
    subtitle: 'A19 Pro Chip · Pro Camera System',
    category: 'Computing',
    price: 134900,
    mrp: 144900,
    discount: 7,
    image: 'assets/images/hero/hero-iphone.jpg'
  }
};

// =========================================================================
// B. 11 CATEGORY STRIP ITEMS (Exact Match to Screenshot)
// =========================================================================
const CATEGORIES = [
  { name: 'Mobiles', filter: 'Computing', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="14" y="6" width="20" height="36" rx="4" fill="#0f172a"/><rect x="16" y="9" width="16" height="30" rx="2" fill="#2563eb"/><circle cx="24" cy="12" r="1.2" fill="#0f172a"/></svg>` },
  { name: 'Laptops', filter: 'Computing', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="10" y="10" width="28" height="20" rx="3" fill="#0f172a"/><rect x="13" y="13" width="22" height="14" fill="#38bdf8"/><path d="M6 30H42L39 34H9L6 30Z" fill="#64748b"/></svg>` },
  { name: 'Electronics', filter: 'Audio & Wearables', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><path d="M12 26C12 16 36 16 36 26" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><rect x="9" y="24" width="7" height="14" rx="3.5" fill="#0b57d0"/><rect x="32" y="24" width="7" height="14" rx="3.5" fill="#0b57d0"/></svg>` },
  { name: 'Fashion', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><path d="M16 10L8 16L13 22L17 19V38H31V19L35 22L40 16L32 10C30 13 18 13 16 10Z" fill="#2563eb"/></svg>` },
  { name: 'Home & Kitchen', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="12" y="18" width="24" height="18" rx="4" fill="#64748b"/><path d="M10 18H38" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><rect x="20" y="13" width="8" height="3" rx="1.5" fill="#0f172a"/></svg>` },
  { name: 'Appliances', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="12" y="8" width="24" height="32" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><circle cx="24" cy="26" r="8" fill="#1e3a8a" stroke="#ffffff" stroke-width="2"/></svg>` },
  { name: 'Beauty', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="14" y="16" width="9" height="22" rx="2" fill="#38bdf8"/><rect x="16" y="11" width="5" height="5" fill="#0284c7"/><rect x="26" y="20" width="8" height="18" rx="2" fill="#93c5fd"/><rect x="28" y="15" width="4" height="5" fill="#1d4ed8"/></svg>` },
  { name: 'Toys & Games', filter: 'Gaming', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="8" y="16" width="32" height="18" rx="9" fill="#1e293b"/><circle cx="16" cy="25" r="3" fill="#38bdf8"/><circle cx="31" cy="23" r="2" fill="#f43f5e"/><circle cx="35" cy="27" r="2" fill="#10b981"/></svg>` },
  { name: 'Books', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="10" y="12" width="28" height="7" rx="2" fill="#2563eb"/><rect x="12" y="20" width="26" height="7" rx="2" fill="#f59e0b"/><rect x="10" y="28" width="28" height="7" rx="2" fill="#0ea5e9"/></svg>` },
  { name: 'Sports', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="14" fill="#ea580c"/><path d="M10 24H38M24 10V38" stroke="#7c2d12" stroke-width="2"/></svg>` },
  { name: 'More', filter: 'all', svg: `<svg width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="13" y="13" width="9" height="9" rx="2" stroke="#0b57d0" stroke-width="2.4"/><rect x="26" y="13" width="9" height="9" rx="2" stroke="#0b57d0" stroke-width="2.4"/><rect x="13" y="26" width="9" height="9" rx="2" stroke="#0b57d0" stroke-width="2.4"/><rect x="26" y="26" width="9" height="9" rx="2" stroke="#0b57d0" stroke-width="2.4"/></svg>` }
];

const CATEGORY_MENU = {
  Mobiles: {
    icon: 'mobile',
    subs: [
      { label: 'Mobiles', filter: 'Computing', icon: 'mobile' },
      { label: 'Tablets', filter: 'Computing', icon: 'mobile-off' },
      { label: 'Smart Wearables', filter: 'Audio & Wearables', icon: 'watch' },
      { label: 'Audio Devices', filter: 'Audio & Wearables', icon: 'headphone' },
      { label: 'Mobile Gadgets', filter: 'Power & Tech', icon: 'package' },
      { label: 'Chargers & Power Banks', filter: 'Power & Tech', icon: 'battery' },
      { label: 'Cables & Adapters', filter: 'Power & Tech', icon: 'plug' },
      { label: 'Gaming Accessories', filter: 'Gaming', icon: 'video-game' }
    ]
  },
  Laptops: {
    icon: 'laptop',
    subs: [
      { label: 'Laptops', filter: 'Computing', icon: 'laptop' },
      { label: 'Ultrabooks', filter: 'Computing', icon: 'laptop' },
      { label: 'Gaming Laptops', filter: 'Gaming', icon: 'video-game' },
      { label: 'Monitors', filter: 'Computing', icon: 'desktop' },
      { label: 'Keyboards & Mice', filter: 'Computing', icon: 'keyboard' },
      { label: 'Computer Accessories', filter: 'Computing', icon: 'mouse' },
      { label: 'Printers', filter: 'Computing', icon: 'printer' },
      { label: 'Storage & Drives', filter: 'Computing', icon: 'disk' }
    ]
  },
  Electronics: {
    icon: 'headphone',
    subs: [
      { label: 'Audio Devices', filter: 'Audio & Wearables', icon: 'headphone' },
      { label: 'Headphones', filter: 'Audio & Wearables', icon: 'headphone' },
      { label: 'Earbuds', filter: 'Audio & Wearables', icon: 'headphone' },
      { label: 'Speakers', filter: 'Audio & Wearables', icon: 'speaker' },
      { label: 'Smartwatches', filter: 'Audio & Wearables', icon: 'watch' },
      { label: 'Cameras', filter: 'Cameras', icon: 'camera' },
      { label: 'TV & Entertainment', filter: 'Audio & Wearables', icon: 'television' },
      { label: 'Cables & Adapters', filter: 'Power & Tech', icon: 'plug' }
    ]
  },
  Fashion: {
    icon: 'dress',
    subs: [
      { label: "Men's Clothing", filter: 'all', icon: 'tshirt' },
      { label: "Women's Clothing", filter: 'all', icon: 'dress' },
      { label: 'Footwear', filter: 'all', icon: 'running-shoe' },
      { label: 'Watches', filter: 'all', icon: 'watch' },
      { label: 'Bags & Luggage', filter: 'all', icon: 'handbag' },
      { label: 'Eyewear', filter: 'all', icon: 'glasses' },
      { label: 'Jewellery', filter: 'all', icon: 'gem' },
      { label: 'Ethnic Wear', filter: 'all', icon: 'dress' }
    ]
  },
  'Home & Kitchen': {
    icon: 'cooking',
    subs: [
      { label: 'Kitchen Appliances', filter: 'Home & Kitchen', icon: 'cooking' },
      { label: 'Cookware', filter: 'Home & Kitchen', icon: 'knife' },
      { label: 'Home Decor', filter: 'Home & Kitchen', icon: 'house' },
      { label: 'Furniture', filter: 'Home & Kitchen', icon: 'chair' },
      { label: 'Bedding', filter: 'Home & Kitchen', icon: 'bed' },
      { label: 'Storage', filter: 'Home & Kitchen', icon: 'package' },
      { label: 'Cleaning', filter: 'Home & Kitchen', icon: 'broom' },
      { label: 'Small Appliances', filter: 'Home & Kitchen', icon: 'plug' }
    ]
  },
  Appliances: {
    icon: 'plug',
    subs: [
      { label: 'Air Coolers & Fans', filter: 'all', icon: 'fan' },
      { label: 'Washing & Laundry', filter: 'all', icon: 'bucket' },
      { label: 'Kitchen Appliances', filter: 'all', icon: 'cooking' },
      { label: 'Water Heaters', filter: 'all', icon: 'fire' },
      { label: 'Vacuum & Cleaning', filter: 'all', icon: 'broom' },
      { label: 'Lighting', filter: 'all', icon: 'bulb' },
      { label: 'Home Entertainment', filter: 'all', icon: 'television' },
      { label: 'Electricals', filter: 'all', icon: 'plug' }
    ]
  },
  Beauty: {
    icon: 'lipstick',
    subs: [
      { label: 'Skincare', filter: 'Beauty', icon: 'lotion' },
      { label: 'Haircare', filter: 'Beauty', icon: 'shower' },
      { label: 'Makeup', filter: 'Beauty', icon: 'lipstick' },
      { label: 'Fragrances', filter: 'Beauty', icon: 'perfume' },
      { label: 'Personal Care', filter: 'Beauty', icon: 'toothbrush' },
      { label: 'Grooming', filter: 'Beauty', icon: 'scissors' },
      { label: 'Bath & Body', filter: 'Beauty', icon: 'bathtub' },
      { label: 'Wellness', filter: 'Beauty', icon: 'green-apple' }
    ]
  },
  'Toys & Games': {
    icon: 'teddy',
    subs: [
      { label: 'Gaming Consoles', filter: 'Gaming', icon: 'video-game' },
      { label: 'Video Games', filter: 'Gaming', icon: 'joystick' },
      { label: 'Action Figures', filter: 'all', icon: 'teddy' },
      { label: 'Board Games', filter: 'Gaming', icon: 'game-die' },
      { label: 'Learning Toys', filter: 'all', icon: 'puzzle' },
      { label: 'Outdoor Toys', filter: 'all', icon: 'bicycle' },
      { label: 'Puzzles', filter: 'all', icon: 'puzzle' },
      { label: 'Collectibles', filter: 'all', icon: 'package' }
    ]
  },
  Books: {
    icon: 'books',
    subs: [
      { label: 'Fiction', filter: 'all', icon: 'blue-book' },
      { label: 'Non-Fiction', filter: 'all', icon: 'closed-book' },
      { label: 'Academic', filter: 'all', icon: 'books' },
      { label: "Children's Books", filter: 'all', icon: 'books' },
      { label: 'Comics', filter: 'all', icon: 'bookmark' },
      { label: 'Self-Help', filter: 'all', icon: 'books' },
      { label: 'Business', filter: 'all', icon: 'blue-book' },
      { label: 'Exam Prep', filter: 'all', icon: 'pencil' }
    ]
  },
  Sports: {
    icon: 'soccer',
    subs: [
      { label: 'Fitness Equipment', filter: 'all', icon: 'sports-medal' },
      { label: 'Cricket', filter: 'all', icon: 'cricket' },
      { label: 'Football', filter: 'all', icon: 'football' },
      { label: 'Cycling', filter: 'all', icon: 'bicycle' },
      { label: 'Running', filter: 'all', icon: 'running-shoe' },
      { label: 'Yoga', filter: 'all', icon: 'lotus' },
      { label: 'Outdoor & Camping', filter: 'all', icon: 'tent' },
      { label: 'Sportswear', filter: 'all', icon: 'running-shirt' }
    ]
  },
  More: {
    icon: 'cart',
    subs: [
      { label: 'Grocery', filter: 'Home & Kitchen', icon: 'pot' },
      { label: 'Pet Supplies', filter: 'all', icon: 'dog' },
      { label: 'Automotive', filter: 'all', icon: 'automobile' },
      { label: 'Baby Care', filter: 'all', icon: 'baby-bottle' },
      { label: 'Office Supplies', filter: 'all', icon: 'pencil' },
      { label: 'Health Devices', filter: 'all', icon: 'stethoscope' },
      { label: 'Musical Instruments', filter: 'all', icon: 'guitar' },
      { label: 'Garden & Outdoor', filter: 'all', icon: 'garden' }
    ]
  }
};

const BESTSELLER_COLLECTIONS = [
  {
    id: 'home-kitchen',
    title: 'Home & Kitchen',
    description: 'Everyday upgrades our shoppers keep coming back for.',
    icon: 'cooking',
    filter: 'Home & Kitchen',
    items: ['electric-kettle-18l', 'mixer-grinder-750w', 'air-fryer-45l', 'espresso-maker', 'nonstick-cookware-set', 'kitchen-storage-set', 'fresh-flower-bouquet', 'pro-kitchen-mixer']
  },
  {
    id: 'home-improvement',
    title: 'Home Improvement',
    description: 'Clever fixes and hard-working essentials for every room.',
    icon: 'broom',
    filter: 'Home Improvement',
    items: ['garbage-bags-30', 'scrub-sponge-pack', 'adhesive-wall-hooks', 'lint-roller', 'spike-guard-extension', 'surge-protector']
  },
  {
    id: 'audio-wearables',
    title: 'Audio & Wearables',
    description: 'Sound and smart wearables ranked by real customer love.',
    icon: 'headphone',
    filter: 'Audio & Wearables',
    items: ['earbuds-anc', 'portable-speaker-20w', 'smartwatch-bt', 'gaming-headset', 'sony-studio-headphones']
  },
  {
    id: 'computing-power',
    title: 'Computing & Power',
    description: 'Laptops, storage and charging gear that keeps you moving.',
    icon: 'laptop',
    filter: 'Computing',
    items: ['macbook-pro-m4', 'laptop-14-i5', 'iphone-17-pro-shop', 'nvme-ssd-1tb', 'usb-c-hub-7in1', 'gan-charger-65w', 'powerbank-20k']
  },
  {
    id: 'beauty-smart-home',
    title: 'Beauty & Smart Living',
    description: 'Self-care and smart-home favourites with standout ratings.',
    icon: 'lipstick',
    filter: 'Beauty',
    items: ['vitamin-c-serum', 'electric-toothbrush', 'smart-cam-360', 'mirrorless-camera', 'aroma-diffuser', 'air-purifier-hepa']
  }
];

const BESTSELLER_NEW_IDS = [
  'electric-kettle-18l',
  'mixer-grinder-750w',
  'nonstick-cookware-set',
  'kitchen-storage-set',
  'fresh-flower-bouquet',
  'garbage-bags-30',
  'scrub-sponge-pack',
  'adhesive-wall-hooks',
  'lint-roller',
  'spike-guard-extension',
  'iphone-17-pro-shop',
  'macbook-pro-m4',
  'sony-studio-headphones',
  'pro-kitchen-mixer'
];

const SHOP_DEPARTMENTS = [
  { label: 'Any Department', filter: 'all', icon: 'cart' },
  { label: 'Home & Kitchen', filter: 'Home & Kitchen', icon: 'cooking' },
  { label: 'Home Improvement', filter: 'Home Improvement', icon: 'broom' },
  { label: 'Audio & Wearables', filter: 'Audio & Wearables', icon: 'headphone' },
  { label: 'Computing', filter: 'Computing', icon: 'laptop' },
  { label: 'Cameras', filter: 'Cameras', icon: 'camera' },
  { label: 'Gaming', filter: 'Gaming', icon: 'joystick' },
  { label: 'Power & Tech', filter: 'Power & Tech', icon: 'plug' },
  { label: 'Smart Home', filter: 'Smart Home', icon: 'house' },
  { label: 'Beauty', filter: 'Beauty', icon: 'lipstick' }
];

const SHOP_PRICE_FILTERS = [
  { label: 'Under ₹500', id: 'under-500', min: 0, max: 500 },
  { label: '₹500 – ₹2,000', id: '500-2000', min: 500, max: 2000 },
  { label: '₹2,000 – ₹10,000', id: '2000-10000', min: 2000, max: 10000 },
  { label: 'Above ₹10,000', id: 'above-10000', min: 10000, max: Infinity }
];

const SHOP_RATING_FILTERS = [
  { label: '4★ & up', value: 4 },
  { label: '3★ & up', value: 3 }
];

const SHOP_DISCOUNT_FILTERS = [
  { label: '50% or more', value: 50 },
  { label: '40% or more', value: 40 },
  { label: '25% or more', value: 25 }
];

const CATEGORY_SHORT_LABELS = {
  'Home & Kitchen': 'Kitchen',
  'Home Improvement': 'Home Fix',
  'Audio & Wearables': 'Audio',
  'Power & Tech': 'Power',
  'Smart Home': 'Smart Home',
  'Computing': 'Computing',
  'Cameras': 'Cameras',
  'Gaming': 'Gaming',
  'Beauty': 'Beauty'
};

const CATEGORY_SWATCHES = {
  'Audio & Wearables': ['#0f172a', '#94a3b8', '#2563eb'],
  'Computing': ['#cbd5e1', '#334155', '#0b57d0'],
  'Cameras': ['#1e293b', '#cbd5e1', '#64748b'],
  'Gaming': ['#0f172a', '#ef4444', '#3b82f6'],
  'Power & Tech': ['#f8fafc', '#334155', '#0ea5e9'],
  'Smart Home': ['#f1f5f9', '#0f172a', '#22c55e'],
  'Home & Kitchen': ['#f8fafc', '#0f172a', '#f59e0b'],
  'Home Improvement': ['#0f172a', '#22c55e', '#f59e0b'],
  'Beauty': ['#fdf2f8', '#ec4899', '#fbbf24']
};

const PRODUCT_SWATCHES = {
  'electric-kettle-18l': ['#f8fafc', '#0f172a', '#3b82f6'],
  'mixer-grinder-750w': ['#f8fafc', '#1e293b', '#0b57d0'],
  'air-fryer-45l': ['#0f172a', '#f1f5f9', '#3b82f6'],
  'espresso-maker': ['#cbd5e1', '#0f172a', '#b45309'],
  'nonstick-cookware-set': ['#0f172a', '#dc2626', '#64748b'],
  'fresh-flower-bouquet': ['#f59e0b', '#fbbf24', '#ec4899'],
  'garbage-bags-30': ['#0f172a', '#334155', '#3b82f6'],
  'scrub-sponge-pack': ['#22c55e', '#f59e0b', '#0ea5e9'],
  'adhesive-wall-hooks': ['#f8fafc', '#bfdbfe', '#0f172a'],
  'lint-roller': ['#3b82f6', '#fbbf24', '#0f172a'],
  'spike-guard-extension': ['#f8fafc', '#0f172a', '#ef4444'],
  'iphone-17-pro-shop': ['#93c5fd', '#cbd5e1', '#0f172a'],
  'macbook-pro-m4': ['#cbd5e1', '#0f172a', '#64748b'],
  'sony-studio-headphones': ['#0f172a', '#cbd5e1', '#3b82f6'],
  'pro-kitchen-mixer': ['#f8fafc', '#0f172a', '#f59e0b'],
  'earbuds-anc': ['#f8fafc', '#0f172a', '#3b82f6'],
  'smartwatch-bt': ['#0f172a', '#cbd5e1', '#ef4444'],
  'portable-speaker-20w': ['#0f172a', '#ef4444', '#3b82f6'],
  'vitamin-c-serum': ['#fdf2f8', '#f9a8d4', '#f59e0b'],
  'electric-toothbrush': ['#f8fafc', '#ec4899', '#3b82f6']
};

// =========================================================================
// PRODUCT DETAIL OVERRIDES — curated copy for the full product page.
// Products missing here get rich, category-aware details generated in
// product.js so every catalogue item has a complete PDP.
// =========================================================================
const PRODUCT_DETAILS = {
  'earbuds-anc': {
    brand: 'HappyCart Audio',
    model: 'HC Buds Pro ANC',
    badge: 'Best Seller',
    description: 'Silence the commute, not your playlist. The HC Buds Pro pair 12mm dynamic drivers with adaptive noise cancellation up to 45dB, so music stays pure even in the loudest places. A pocket-sized case delivers 40 hours of total playtime with fast USB-C charging.',
    specs: {
      'Form Factor': 'In-ear, true wireless',
      'Driver': '12mm dynamic drivers',
      'Noise Cancellation': 'Adaptive ANC up to 45dB',
      'Battery Life': '8 hrs buds + 32 hrs case (40 hrs total)',
      'Fast Charging': '10 mins = 3 hrs playback',
      'Connectivity': 'Bluetooth 5.4, dual-device multipoint',
      'Water Resistance': 'IPX5 sweat resistant',
      'Microphones': '6-mic clear-call array',
      'Compatibility': 'iOS, Android, Windows, macOS'
    },
    variants: ['Midnight Black', 'Cloud White', 'Cobalt Blue'],
    warranty: '1 Year Manufacturer Warranty',
    boxContents: ['Wireless Earbuds', 'Charging Case', 'USB-C Cable', '3 Ear Tips (S/M/L)', 'Quick Start Guide'],
    seller: { name: 'HappyCart Retail', rating: 4.6, orders: '48k+' }
  },
  'smartwatch-bt': {
    brand: 'HappyCart Wear',
    model: 'HC Watch Ultra BT',
    badge: 'Trending',
    description: 'A 1.96" always-on AMOLED display keeps every stat glanceable, while single-chip BT calling keeps you connected without your phone. Track 100+ sports modes, SpO2, heart rate and sleep, then let the 24/7 health engine turn data into daily insights.',
    specs: {
      'Display': '1.96" AMOLED, always-on, 600 nits',
      'Calling': 'Single-chip Bluetooth calling',
      'Health Tracking': 'SpO2, heart rate, sleep, stress',
      'Sports Modes': '100+ with auto detection',
      'Battery Life': 'Up to 7 days typical use',
      'Water Resistance': 'IP68 splash and dust proof',
      'Connectivity': 'Bluetooth 5.3',
      'Compatibility': 'Android 8+ and iOS 12+'
    },
    variants: ['Obsidian Black', 'Arctic Silver', 'Crimson Red'],
    warranty: '1 Year Manufacturer Warranty',
    boxContents: ['Smartwatch', 'Magnetic Charger', 'Extra Strap', 'User Manual'],
    seller: { name: 'HappyCart Wear', rating: 4.5, orders: '31k+' }
  },
  'laptop-14-i5': {
    brand: 'HappyCart Computing',
    model: 'Aero 14 i5',
    badge: 'Creator Pick',
    description: 'A featherlight 1.38kg aluminium chassis with a 14" Full HD+ anti-glare IPS display, built for spreadsheets, code and creative work alike. 13th Gen Core i5, 16GB LPDDR5 and a 512GB NVMe SSD keep everything instant.',
    specs: {
      'Processor': '13th Gen Intel Core i5',
      'Memory': '16GB LPDDR5',
      'Storage': '512GB NVMe SSD',
      'Display': '14" Full HD+ anti-glare IPS',
      'Graphics': 'Intel Iris Xe',
      'Battery Life': 'Up to 12 hours',
      'Weight': '1.38 kg',
      'Operating System': 'Windows 11 Home',
      'Ports': '2x USB-C, 2x USB-A, HDMI, 3.5mm'
    },
    variants: ['Space Grey', 'Moon Silver'],
    warranty: '1 Year Onsite Warranty',
    boxContents: ['Laptop', '65W USB-C Adapter', 'Power Cable', 'Quick Start Guide'],
    seller: { name: 'HappyCart Computing', rating: 4.7, orders: '9k+' }
  },
  'mirrorless-camera': {
    brand: 'HappyCart Imaging',
    model: 'HC Alpha 24C',
    badge: 'Pro Pick',
    description: 'A 24.2MP APS-C Exmor sensor and 4K 60fps 10-bit recording make the HC Alpha 24C a cinematic all-rounder. Real-time Eye AF and a vari-angle LCD keep portraits and vlogs sharp from any angle.',
    specs: {
      'Sensor': '24.2MP APS-C Exmor CMOS',
      'Video': '4K 60fps 10-bit recording',
      'Autofocus': 'Real-time Eye and subject AF',
      'Lens Mount': 'HC E-mount',
      'ISO Range': '100 – 51,200',
      'Stabilisation': '5-axis in-body image stabilisation',
      'Display': '3" vari-angle touch LCD',
      'Connectivity': 'Wi-Fi and Bluetooth',
      'Weight': '506 g with battery'
    },
    variants: ['Black', 'Graphite'],
    warranty: '2 Year Manufacturer Warranty',
    boxContents: ['Camera Body', 'Battery', 'USB-C Cable', 'Strap', 'Body Cap', 'User Manual'],
    seller: { name: 'HappyCart Imaging', rating: 4.8, orders: '3k+' }
  },
  'gaming-headset': {
    brand: 'HappyCart Gaming',
    model: 'HC Strike 7.1',
    badge: 'Gamer Favourite',
    description: 'Virtual 7.1 spatial audio puts every footstep exactly where it should be. Dynamic RGB earcup rings and a detachable noise-isolating boom mic make the Strike 7.1 ready for marathon sessions on PC, console and mobile.',
    specs: {
      'Audio': 'Virtual 7.1 spatial surround',
      'Drivers': '50mm neodymium',
      'Microphone': 'Detachable noise-isolating boom mic',
      'Lighting': 'Dynamic RGB breathing rings',
      'Connectivity': 'USB and 3.5mm',
      'Compatibility': 'PC, PS5, Xbox, Switch, mobile',
      'Weight': '298 g',
      'Cable': '2.2m braided'
    },
    variants: ['Carbon Black', 'Neon Blue'],
    warranty: '1 Year Manufacturer Warranty',
    boxContents: ['Gaming Headset', 'Detachable Mic', 'USB Adapter', '3.5mm Cable', 'Guide'],
    seller: { name: 'HappyCart Gaming', rating: 4.5, orders: '22k+' }
  },
  'portable-speaker-20w': {
    brand: 'HappyCart Audio',
    model: 'HC Boom 20W',
    badge: 'Party Ready',
    description: 'A 20W racetrack driver with dual bass radiators delivers room-filling sound in a rugged, IP67 body. Bluetooth 5.3 and PartyBoost stereo pairing let you build a bigger wall of sound anywhere.',
    specs: {
      'Output': '20W RMS',
      'Drivers': 'Racetrack driver + dual bass radiators',
      'Waterproof Rating': 'IP67 dust and waterproof',
      'Battery Life': 'Up to 16 hours',
      'Connectivity': 'Bluetooth 5.3, PartyBoost pairing',
      'Charging': 'USB-C fast charge',
      'Weight': '590 g',
      'Material': 'Rugged woven fabric'
    },
    variants: ['Charcoal Black', 'Cobalt Blue', 'Sunset Orange'],
    warranty: '1 Year Manufacturer Warranty',
    boxContents: ['Speaker', 'USB-C Cable', 'Carry Strap', 'Quick Start Guide'],
    seller: { name: 'HappyCart Audio', rating: 4.7, orders: '18k+' }
  },
  'iphone-17-pro-shop': {
    brand: 'Apple',
    model: 'iPhone 17 Pro · 256GB',
    badge: 'New Launch',
    description: 'The iPhone 17 Pro pairs the A19 Pro chip with a 48MP Pro camera system and a lightweight titanium frame. Ceramic Shield, pro-grade video and all-day battery make it the most capable iPhone yet.',
    specs: {
      'Display': '6.3" Super Retina XDR ProMotion',
      'Processor': 'A19 Pro chip, 6-core GPU',
      'Storage': '256GB',
      'Rear Camera': '48MP Pro camera system',
      'Front Camera': '24MP TrueDepth',
      'Battery': 'Up to 27 hours video playback',
      'Build': 'Titanium frame with Ceramic Shield',
      'Connectivity': '5G, Wi-Fi 7, USB-C',
      'Water Resistance': 'IP68'
    },
    variants: ['Titanium Blue', 'Titanium Black', 'Titanium White'],
    warranty: '1 Year Apple Warranty',
    boxContents: ['iPhone 17 Pro', 'USB-C Cable', 'Documentation'],
    seller: { name: 'HappyCart Retail', rating: 4.8, orders: '64k+' }
  },
  'macbook-pro-m4': {
    brand: 'Apple',
    model: 'MacBook Pro 14" M4',
    badge: 'Creator Flagship',
    description: 'Apple M4 brings desktop-class power to a 14" Liquid Retina XDR display. With 16GB unified memory, a 512GB SSD and up to 22 hours of battery life, it is built for creators who move fast.',
    specs: {
      'Chip': 'Apple M4, 10-core CPU',
      'Memory': '16GB unified memory',
      'Storage': '512GB SSD',
      'Display': '14.2" Liquid Retina XDR',
      'Graphics': '10-core GPU',
      'Battery Life': 'Up to 22 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '1.55 kg',
      'Operating System': 'macOS'
    },
    variants: ['Space Black', 'Silver'],
    warranty: '1 Year Apple Warranty',
    boxContents: ['MacBook Pro', '70W USB-C Adapter', 'USB-C to MagSafe 3 Cable'],
    seller: { name: 'HappyCart Retail', rating: 4.9, orders: '12k+' }
  },
  'sony-studio-headphones': {
    brand: 'Sony',
    model: 'WH-Studio ANC',
    badge: 'Audiophile Choice',
    description: 'Industry-leading noise cancellation meets Hi-Res Audio in a headphone built for long listening. Forty hours of battery, quick charge and multipoint pairing keep the world on mute and the music on.',
    specs: {
      'Type': 'Over-ear, wireless',
      'Noise Cancellation': 'Industry-leading ANC',
      'Battery Life': 'Up to 40 hours',
      'Quick Charge': '10 mins = 5 hours',
      'Audio': 'Hi-Res Audio certified',
      'Connectivity': 'Bluetooth 5.2 multipoint',
      'Codecs': 'LDAC, AAC, SBC',
      'Weight': '254 g'
    },
    variants: ['Midnight Black', 'Platinum Silver'],
    warranty: '1 Year Sony Warranty',
    boxContents: ['Headphones', 'Carry Case', 'USB-C Cable', '3.5mm Cable', 'Manual'],
    seller: { name: 'Sony Official Store', rating: 4.8, orders: '27k+' }
  },
  'air-fryer-45l': {
    brand: 'HappyCart Kitchen',
    model: 'HC Crisp 4.5L',
    badge: 'Kitchen Star',
    description: 'Crisp fries, roast veggies and reheat leftovers with up to 90% less oil. The 4.5L basket, 8 one-touch presets and a dishwasher-safe non-stick tray make everyday cooking effortless.',
    specs: {
      'Capacity': '4.5 litres',
      'Power': '1500W',
      'Presets': '8 one-touch programs',
      'Temperature Range': '80°C – 200°C',
      'Timer': '60-minute auto shut-off',
      'Basket': 'Dishwasher-safe non-stick',
      'Material': 'BPA-free food-grade plastic',
      'Dimensions': '32 x 27 x 33 cm'
    },
    variants: ['Matte Black', 'Cloud White'],
    warranty: '2 Year Manufacturer Warranty',
    boxContents: ['Air Fryer', 'Non-stick Basket', 'Crisper Rack', 'Recipe Guide'],
    seller: { name: 'HappyCart Kitchen', rating: 4.8, orders: '35k+' }
  },
  'espresso-maker': {
    brand: 'HappyCart Kitchen',
    model: 'HC Barista 15',
    badge: 'Cafe at Home',
    description: 'A 15-bar Italian pump pulls rich crema from your favourite beans, while the 360° steam wand textures milk for cappuccinos and lattes. The 1.5L removable tank makes refills and cleaning simple.',
    specs: {
      'Pressure': '15-bar Italian pump',
      'Milk Frother': '360° swivel steam wand',
      'Water Tank': '1.5L removable',
      'Portafilter': '54mm pressurised',
      'Cup Warmer': 'Top-plate warmer',
      'Power': '1350W',
      'Material': 'Brushed stainless steel',
      'Dimensions': '31 x 24 x 30 cm'
    },
    variants: ['Stainless Steel', 'Matte Black'],
    warranty: '2 Year Manufacturer Warranty',
    boxContents: ['Espresso Maker', 'Portafilter', 'Single & Double Baskets', 'Tamper', 'Measuring Scoop'],
    seller: { name: 'HappyCart Kitchen', rating: 4.7, orders: '8k+' }
  },
  'air-purifier-hepa': {
    brand: 'HappyCart Home',
    model: 'HC PureAir H13',
    badge: 'Breathe Easy',
    description: 'True HEPA H13 filtration captures 99.97% of allergens, dust and smoke across 450 sq.ft. A real-time PM2.5 sensor colour ring and whisper-quiet 22dB sleep mode keep your air clean, quietly.',
    specs: {
      'Filtration': 'True HEPA H13 + activated carbon',
      'Coverage': 'Up to 450 sq.ft (42 m²)',
      'Particle Removal': '99.97% at 0.3 microns',
      'CADR': '360 m³/h',
      'Noise Level': '22dB sleep mode',
      'Sensor': 'Real-time PM2.5 laser sensor',
      'Filter Life': 'Up to 12 months',
      'Power': '45W'
    },
    variants: ['Cloud White', 'Graphite'],
    warranty: '2 Year Manufacturer Warranty',
    boxContents: ['Air Purifier', 'HEPA Filter', 'Power Cable', 'User Manual'],
    seller: { name: 'HappyCart Home', rating: 4.7, orders: '6k+' }
  },
  'vitamin-c-serum': {
    brand: 'HappyCart Beauty',
    model: 'Glow 15% Vitamin C',
    badge: 'Glow Edit',
    description: 'A stabilised 15% L-Ascorbic Acid serum with ferulic acid brightens dark spots, boosts collagen and defends against free radicals. Fragrance-free, non-comedogenic and dermatologist tested for daily glow.',
    specs: {
      'Volume': '30 ml',
      'Key Ingredient': '15% L-Ascorbic Acid',
      'Supporting Actives': 'Ferulic Acid, Vitamin E',
      'Skin Type': 'All skin types',
      'Texture': 'Lightweight, fast-absorbing',
      'Usage': '3–4 drops every morning',
      'Free From': 'Fragrance, parabens, sulphates',
      'Shelf Life': '12 months after opening'
    },
    variants: ['30ml', '50ml'],
    warranty: 'Dermatologist Tested',
    boxContents: ['Vitamin C Serum', 'Dropper', 'Usage Guide'],
    seller: { name: 'HappyCart Beauty', rating: 4.7, orders: '42k+' }
  },
  'electric-toothbrush': {
    brand: 'HappyCart Care',
    model: 'Sonic Pro 42K',
    badge: 'Daily Essential',
    description: '42,000 micro-brushes per minute power through plaque while the QuadPacer timer guides a full two-minute clean. Five modes and a 60-day battery make healthy habits effortless.',
    specs: {
      'Brush Speed': '42,000 strokes/min',
      'Modes': '5 brushing modes',
      'Timer': 'Smart 2-minute QuadPacer',
      'Battery Life': 'Up to 60 days',
      'Charging': 'USB-C fast charge',
      'Water Resistance': 'IPX7',
      'Heads Included': '4 DuPont replacement heads',
      'Material': 'BPA-free ABS'
    },
    variants: ['Cloud White', 'Blush Pink', 'Sky Blue'],
    warranty: '1 Year Manufacturer Warranty',
    boxContents: ['Electric Toothbrush', '4 Brush Heads', 'USB-C Charger', 'Travel Case'],
    seller: { name: 'HappyCart Care', rating: 4.8, orders: '28k+' }
  }
};

