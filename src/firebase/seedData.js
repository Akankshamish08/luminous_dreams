export const initialProducts = [
  // --- CANDLES ---
  {
    id: "candle-amber-noir",
    name: "Amber Noir Hand-Poured Soy Candle",
    category: "candles",
    subCategory: "scented",
    price: 1899,
    discountPrice: 1599,
    rating: 4.9,
    reviewCount: 38,
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1572726729437-3732efc7429c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Immerse your space in the sultry warmth of rare dark amber, Madagascar vanilla, and smoky cedarwood. Hand-poured in small batches using 100% natural organic soy wax and lead-free cotton wicks.",
    scents: ["Dark Amber", "Vanilla Orchid", "Smoky Cedar"],
    variants: [
      { name: "Classic Jar (250g)", burnTime: "55 Hours" },
      { name: "Grand Jar (450g)", burnTime: "95 Hours" }
    ],
    details: [
      "100% Natural Soy Wax",
      "Cruelty-free & Phthalate-free fragrance oils",
      "Burn time approx 55-60 hours",
      "Frosted amber glass vessel with gold foil embossed lid"
    ]
  },
  {
    id: "candle-golden-santorini",
    name: "Golden Santorini Citrus & Fig Candle",
    category: "candles",
    subCategory: "luxury",
    price: 2499,
    discountPrice: 2199,
    rating: 4.8,
    reviewCount: 24,
    stock: 18,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sun-drenched Aegean figs mingling with crisp Mediterranean bergamot, neroli blossoms, and sea mist. Comes housed in an opulent electroplated champagne gold vessel.",
    scents: ["Aegean Fig", "Sunlit Bergamot", "Neroli"],
    variants: [
      { name: "Standard (300g)", burnTime: "65 Hours" }
    ],
    details: [
      "Coconut-soy blend with dual crackling wooden wicks",
      "High fragrance load for expansive room throw",
      "Luxury metallic champagne vessel suitable for upcycling",
      "Artisan gift box with silk ribbon"
    ]
  },
  {
    id: "candle-sculptural-pillar",
    name: "The Aura Sculptural Ribbed Candle",
    category: "candles",
    subCategory: "decorative",
    price: 1299,
    discountPrice: 999,
    rating: 4.7,
    reviewCount: 19,
    stock: 30,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1608181114410-db2bf3518c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A statement piece for any curated coffee table or mantlepiece. Handcrafted with architectural fluted contours, subtle natural fragrance, and a soothing warm flicker.",
    scents: ["Soft Cashmere", "White Linen"],
    variants: [
      { name: "Single Arch Pillar", height: "18 cm" },
      { name: "Double Arch Pair", height: "22 cm" }
    ],
    details: [
      "Architectural fluted pillar design",
      "Pure beeswax & soy wax formulation for dripless burn",
      "Unscented/Subtle delicate linen aroma",
      "Protective ceramic coaster included"
    ]
  },
  {
    id: "candle-midnight-rose",
    name: "Midnight Rose & Oud Gilded Candle",
    category: "candles",
    subCategory: "gift",
    price: 2899,
    discountPrice: 2499,
    rating: 5.0,
    reviewCount: 42,
    stock: 14,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506003094589-53954a26283f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An intoxicating union of Damascus rose, rare Cambodian oud, pink peppercorn, and aged leather. Presented in an etched porcelain container with 24k gold trimmed rim.",
    scents: ["Damascus Rose", "Rare Oud", "Velvet Plum"],
    variants: [
      { name: "Heritage Size (380g)", burnTime: "80 Hours" }
    ],
    details: [
      "Hand-trimmed pure organic cotton wick",
      "Luxury gift packaging with wax stamp seal",
      "Slow burning botanical wax",
      "Clean soot-free emission"
    ]
  },
  {
    id: "candle-lavender-botanica",
    name: "Botanical French Lavender Candle",
    category: "candles",
    subCategory: "scented",
    price: 1499,
    discountPrice: 1299,
    rating: 4.6,
    reviewCount: 15,
    stock: 22,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1509937528035-ad76254b0356?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Soothe senses after dusk. Calming French Provence lavender infused with eucalyptus, chamomile blossoms, and tonka bean.",
    scents: ["Provence Lavender", "Eucalyptus", "Tonka Bean"],
    variants: [
      { name: "Travel Tin (180g)", burnTime: "40 Hours" },
      { name: "Ceramic Tumbler (320g)", burnTime: "70 Hours" }
    ],
    details: [
      "Infused with therapeutic-grade pure essential oils",
      "Relaxation & sleep enhancement blend",
      "Eco-friendly reusable ceramic cup"
    ]
  },
  {
    id: "candle-chateau-trio",
    name: "The Gifting Trio Luxury Candle Set",
    category: "candles",
    subCategory: "gift",
    price: 3499,
    discountPrice: 2999,
    rating: 4.9,
    reviewCount: 31,
    stock: 12,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1582880429402-23c28bc5c037?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1570823635306-250abb06d4b3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The ultimate gifting experience. A curated trio of our signature scents: Amber Noir, White Fig, and Midnight Rose, enclosed in a velvet-lined champagne keepsake box.",
    scents: ["Amber Noir", "White Fig", "Midnight Rose"],
    variants: [
      { name: "3 x 120g Votive Set", burnTime: "30 Hours each" }
    ],
    details: [
      "Three distinct luxury fragrance journeys",
      "Rigid presentation box with magnetic closure",
      "Complimentary handwritten calligraphy gift note"
    ]
  },

  // --- HANDBAGS ---
  {
    id: "bag-elysian-tote",
    name: "The Elysian Italian Leather Tote",
    category: "handbags",
    subCategory: "tote",
    price: 8999,
    discountPrice: 7499,
    rating: 4.9,
    reviewCount: 54,
    stock: 15,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Epitomizing refined sophistication, The Elysian Tote is crafted from buttery top-grain pebbled leather. Features an expansive interior compartment lined with microfiber suede, magnetic clasp closure, and an interior zip organizer pouch.",
    colors: ["Warm Biscuit", "Onyx Black", "Rich Caramel"],
    variants: [
      { name: "Regular Tote (fits 14\" laptop)" },
      { name: "Grand Tote (fits 16\" laptop)" }
    ],
    details: [
      "Full-grain artisan leather with natural grain texture",
      "Brushed champagne gold hardware",
      "Dedicated padded compartment for 14-inch laptop",
      "Detachable zipper coin pouch and key tether",
      "Dimensions: 38cm W x 28cm H x 14cm D"
    ]
  },
  {
    id: "bag-seraphina-crossbody",
    name: "The Seraphina Flap Crossbody & Sling",
    category: "handbags",
    subCategory: "sling",
    price: 5499,
    discountPrice: 4699,
    rating: 4.8,
    reviewCount: 39,
    stock: 20,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A compact silhouette with maximum versatility. The Seraphina transitions effortlessly from a daytime crossbody to an evening clutch, adorned with our custom sculpted monogram twist-lock.",
    colors: ["Ivory Cream", "Muted Sage", "Toffee Brown"],
    variants: [
      { name: "One Size" }
    ],
    details: [
      "Smooth calfskin-feel vegan leather with water-repellent finish",
      "Signature turn-lock closure in antique gold finish",
      "Adjustable and detachable crossbody strap (52cm drop)",
      "Card slots and central zippered partition"
    ]
  },
  {
    id: "bag-astrid-shoulder",
    name: "The Astrid Crescent Shoulder Bag",
    category: "handbags",
    subCategory: "shoulder",
    price: 6299,
    discountPrice: 5199,
    rating: 4.7,
    reviewCount: 28,
    stock: 16,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The modern crescent silhouette defined by clean sculptural curves and minimalist lines. Rests comfortably under the shoulder with a comfortable wide strap.",
    colors: ["Champagne Cream", "Chestnut", "Midnight Noir"],
    variants: [
      { name: "Medium Crescent" }
    ],
    details: [
      "Ergonomic under-arm curve",
      "Smooth top zip with gold metal puller",
      "Interior slip pocket for smartphone and lip balm",
      "Signature debossed gold foil logo"
    ]
  },
  {
    id: "bag-claridge-clutch",
    name: "The Claridge Gilded Evening Clutch",
    category: "handbags",
    subCategory: "party",
    price: 4999,
    discountPrice: 3999,
    rating: 5.0,
    reviewCount: 22,
    stock: 10,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150902887-9679ec15d40e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Dazzle in moonlit celebrations. The Claridge is adorned with satin-finished metallic texture and an optional jewelry-grade snake chain strap for hands-free elegance.",
    colors: ["Champagne Gold", "Rose Dust", "Onyx Lustre"],
    variants: [
      { name: "Petite Minaudière" }
    ],
    details: [
      "Jewelry-grade metallic clasp closure",
      "Removable 115cm snake chain strap",
      "Soft velvet interior lining",
      "Fits iPhone Pro Max and makeup essentials"
    ]
  },
  {
    id: "bag-venice-structured-satchel",
    name: "The Venice Structured Satchel",
    category: "handbags",
    subCategory: "shoulder",
    price: 7899,
    discountPrice: 6699,
    rating: 4.8,
    reviewCount: 35,
    stock: 12,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An architectural masterpiece. Rigid base with delicate trapezoidal contours, rolled top handles, and dual tone luxury hardware.",
    colors: ["Rich Espresso", "Ivory Dune", "Bordeaux"],
    variants: [
      { name: "Classic Satchel" }
    ],
    details: [
      "Structured silhouette with metal protective feet",
      "Magnetic flap over secure zip closure",
      "Dual rolled leather top carrying handles",
      "Dust bag and authenticity certificate included"
    ]
  },
  {
    id: "bag-marlowe-slouchy-hobo",
    name: "The Marlowe Slouchy Shoulder Hobo",
    category: "handbags",
    subCategory: "shoulder",
    price: 6799,
    discountPrice: 5799,
    rating: 4.6,
    reviewCount: 17,
    stock: 18,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Effortlessly relaxed yet undeniably chic. The Marlowe captures the laid-back European spirit with its supple drape and comfortable wide strap.",
    colors: ["Cream Almond", "Deep Olive", "Saddle Tan"],
    variants: [
      { name: "Slouchy Maxi" }
    ],
    details: [
      "Ultra-soft milled vegan nappa leather",
      "Roomy main compartment with hidden magnetic snap",
      "Reinforced base with discreet metal feet",
      "Internal zippered pocket and card holder"
    ]
  }
];

export const initialCoupons = [
  {
    id: "LUMINOUS10",
    code: "LUMINOUS10",
    discountPercent: 10,
    discountAmount: 0,
    type: "percentage",
    minOrderAmount: 1999,
    isActive: true,
    expiresAt: "2027-12-31"
  },
  {
    id: "WELCOME500",
    code: "WELCOME500",
    discountPercent: 0,
    discountAmount: 500,
    type: "fixed",
    minOrderAmount: 2999,
    isActive: true,
    expiresAt: "2027-12-31"
  },
  {
    id: "LUXURY20",
    code: "LUXURY20",
    discountPercent: 20,
    discountAmount: 0,
    type: "percentage",
    minOrderAmount: 4999,
    isActive: true,
    expiresAt: "2027-12-31"
  }
];

export const initialCategories = [
  {
    id: "candles",
    name: "Luxury Scented Candles",
    slug: "candles",
    description: "Decorative, aromatic, gift and handcrafted candles infused with rare botanicals.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    subCategories: ["All Candles", "Scented Candles", "Decorative Candles", "Gift Candles", "Luxury Candles"]
  },
  {
    id: "handbags",
    name: "Artisanal Handbags",
    slug: "handbags",
    description: "Stylish handbags, tote bags, shoulder bags, sling bags and evening clutches.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    subCategories: ["All Handbags", "Tote Bags", "Shoulder Bags", "Sling Bags", "Party Handbags"]
  }
];
