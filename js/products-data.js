/* Single source of truth for NovaGear's 5 demo products */
window.NOVAGEAR_PRODUCTS = [
  {
    id: 'SKU-101',
    slug: 'aeropulse-running-shoes',
    url: 'products/aeropulse-running-shoes.html',
    name: 'AeroPulse Running Shoes',
    brand: 'NovaGear',
    category: 'Footwear',
    variant: 'Midnight Indigo / US 10',
    price: 129.00,
    compareAtPrice: 159.00,
    rating: 4.8,
    reviews: 142,
    stock: 'In Stock',
    shortDesc: 'Lightweight carbon-plate daily trainer engineered for road speed and all-day cushion.',
    longDesc: 'Built with dual-density responsive foam and a breathable knit upper, the AeroPulse Running Shoes deliver snappy toe-offs without sacrificing ankle stability. Great for testing Footwear category remarketing and product-level GA4/Meta Pixel ViewContent events.',
    specs: {
      'SKU / Content ID': 'SKU-101',
      'Category': 'Footwear',
      'Weight': '242g',
      'Drop': '8mm',
      'Colorway': 'Midnight Indigo',
      'Warranty': '2 Years'
    },
    accent: '#4f46e5',
    bgSoft: '#eef2ff'
  },
  {
    id: 'SKU-102',
    slug: 'nimbus-anc-headphones',
    url: 'products/nimbus-anc-headphones.html',
    name: 'Nimbus ANC Headphones',
    brand: 'NovaGear',
    category: 'Audio',
    variant: 'Matte Slate',
    price: 249.00,
    compareAtPrice: 299.00,
    rating: 4.9,
    reviews: 218,
    stock: 'In Stock',
    shortDesc: 'Hybrid active noise-canceling over-ear headphones with 42-hour battery and spatial audio.',
    longDesc: 'Block out studio chatter or flight hum with adaptive 6-microphone active noise cancellation. Nimbus ANC Headphones connect seamlessly over Bluetooth 5.4 with multipoint pairing and USB-C fast charge.',
    specs: {
      'SKU / Content ID': 'SKU-102',
      'Category': 'Audio',
      'Battery Life': '42 Hours (ANC On)',
      'Driver Size': '40mm Titanium',
      'Charging': 'USB-C Fast Charge',
      'Warranty': '2 Years'
    },
    accent: '#0ea5e9',
    bgSoft: '#e0f2fe'
  },
  {
    id: 'SKU-103',
    slug: 'chronofit-smart-watch',
    url: 'products/chronofit-smart-watch.html',
    name: 'ChronoFit Smart Watch',
    brand: 'NovaGear',
    category: 'Wearables',
    variant: 'Obsidian 44mm',
    price: 199.00,
    compareAtPrice: 229.00,
    rating: 4.7,
    reviews: 96,
    stock: 'In Stock',
    shortDesc: 'AMOLED GPS fitness watch featuring heart-rate zones, sleep recovery, and 10-day battery.',
    longDesc: 'Track workouts, recovery scores, and notifications on a crisp sapphire-glass AMOLED display. Waterproof to 5ATM with built-in dual-band GPS and offline route guidance.',
    specs: {
      'SKU / Content ID': 'SKU-103',
      'Category': 'Wearables',
      'Case Size': '44mm Aluminum',
      'Battery Life': '10 Days Typical',
      'Water Resistance': '5ATM',
      'Warranty': '1 Year'
    },
    accent: '#10b981',
    bgSoft: '#d1fae5'
  },
  {
    id: 'SKU-104',
    slug: 'nomad-backpack',
    url: 'products/nomad-backpack.html',
    name: 'Nomad Weatherproof Backpack',
    brand: 'NovaGear',
    category: 'Accessories',
    variant: 'Charcoal 24L',
    price: 89.00,
    compareAtPrice: 110.00,
    rating: 4.6,
    reviews: 74,
    stock: 'In Stock',
    shortDesc: 'Water-resistant 24L commuter pack with padded 16-inch laptop sleeve and luggage pass-through.',
    longDesc: 'Designed for remote workers and weekend travelers, the Nomad Backpack pairs seam-sealed recycled ripstop fabric with quick-access tech pockets and ergonomic contoured straps.',
    specs: {
      'SKU / Content ID': 'SKU-104',
      'Category': 'Accessories',
      'Capacity': '24 Liters',
      'Laptop Compartment': 'Up to 16 inches',
      'Material': 'Recycled Ripstop',
      'Warranty': '5 Years'
    },
    accent: '#f59e0b',
    bgSoft: '#fef3c7'
  },
  {
    id: 'SKU-105',
    slug: 'lumen-desk-lamp',
    url: 'products/lumen-desk-lamp.html',
    name: 'Lumen Portable Desk Lamp',
    brand: 'NovaGear',
    category: 'Accessories',
    variant: 'Warm Silver',
    price: 59.00,
    compareAtPrice: 75.00,
    rating: 4.8,
    reviews: 63,
    stock: 'Low Stock',
    shortDesc: 'Minimalist rechargeable LED desk lamp with stepless dimming and warm-to-cool color tuning.',
    longDesc: 'Elevate any workspace with glare-free CRI 95+ illumination. Touch controls adjust brightness and color temperature from 2700K cozy warm to 5500K crisp daylight.',
    specs: {
      'SKU / Content ID': 'SKU-105',
      'Category': 'Accessories',
      'Color Temp': '2700K – 5500K',
      'CRI Rating': '95+',
      'Battery': '18 Hours Wireless',
      'Warranty': '2 Years'
    },
    accent: '#8b5cf6',
    bgSoft: '#ede9fe'
  }
];

window.getProductById = function (id) {
  return window.NOVAGEAR_PRODUCTS.find(function (p) { return p.id === id; }) || null;
};

window.getProductSvg = function (product) {
  var c = product.accent || '#4f46e5';
  switch (product.id) {
    case 'SKU-101':
      return '<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="' + product.name + '">' +
        '<ellipse cx="120" cy="132" rx="84" ry="12" fill="rgba(15,23,42,0.12)"/>' +
        '<path d="M36 96C36 86 44 74 56 64L84 44C90 40 96 42 100 48L116 70C132 76 164 82 192 92C206 97 212 108 206 116C201 123 184 126 160 126H62C46 126 36 114 36 96Z" fill="' + c + '"/>' +
        '<path d="M40 108H204C204 118 192 126 160 126H62C46 126 40 118 40 108Z" fill="#ffffff"/>' +
        '<path d="M96 58L116 78M112 68L130 82M128 74L146 86" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="64" y="114" width="38" height="6" rx="3" fill="' + c + '" opacity="0.35"/>' +
        '</svg>';
    case 'SKU-102':
      return '<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="' + product.name + '">' +
        '<ellipse cx="120" cy="138" rx="60" ry="10" fill="rgba(15,23,42,0.12)"/>' +
        '<path d="M68 92V76C68 47 91 24 120 24C149 24 172 47 172 76V92" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>' +
        '<rect x="50" y="76" width="34" height="54" rx="16" fill="' + c + '"/>' +
        '<rect x="156" y="76" width="34" height="54" rx="16" fill="' + c + '"/>' +
        '<rect x="74" y="84" width="12" height="38" rx="6" fill="#0f172a"/>' +
        '<rect x="154" y="84" width="12" height="38" rx="6" fill="#0f172a"/>' +
        '<circle cx="67" cy="103" r="6" fill="rgba(255,255,255,0.4)"/>' +
        '<circle cx="173" cy="103" r="6" fill="rgba(255,255,255,0.4)"/>' +
        '</svg>';
    case 'SKU-103':
      return '<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="' + product.name + '">' +
        '<ellipse cx="120" cy="142" rx="44" ry="8" fill="rgba(15,23,42,0.12)"/>' +
        '<rect x="100" y="16" width="40" height="34" rx="8" fill="#1e293b"/>' +
        '<rect x="100" y="110" width="40" height="34" rx="8" fill="#1e293b"/>' +
        '<rect x="82" y="42" width="76" height="76" rx="20" fill="#0f172a" stroke="#334155" stroke-width="4"/>' +
        '<rect x="158" y="66" width="8" height="22" rx="4" fill="#475569"/>' +
        '<circle cx="120" cy="80" r="24" stroke="' + c + '" stroke-width="6" stroke-dasharray="106 44" stroke-linecap="round"/>' +
        '<text x="120" y="85" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">10:09</text>' +
        '</svg>';
    case 'SKU-104':
      return '<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="' + product.name + '">' +
        '<ellipse cx="120" cy="142" rx="56" ry="9" fill="rgba(15,23,42,0.12)"/>' +
        '<path d="M98 34C98 24 108 18 120 18C132 18 142 24 142 34" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="74" y="34" width="92" height="104" rx="24" fill="#1e293b"/>' +
        '<rect x="86" y="78" width="68" height="44" rx="12" fill="' + c + '"/>' +
        '<rect x="98" y="54" width="44" height="10" rx="5" fill="#475569"/>' +
        '<rect x="98" y="92" width="44" height="6" rx="3" fill="rgba(255,255,255,0.7)"/>' +
        '</svg>';
    default:
      return '<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="' + product.name + '">' +
        '<ellipse cx="120" cy="138" rx="54" ry="9" fill="rgba(15,23,42,0.12)"/>' +
        '<path d="M84 128H156" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M120 124V58" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M82 62H158L142 26H98L82 62Z" fill="' + c + '"/>' +
        '<polygon points="88,62 152,62 174,116 66,116" fill="' + c + '" opacity="0.16"/>' +
        '</svg>';
  }
};
