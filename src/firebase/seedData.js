export const initialProducts = [
  // --- REAL CANDLES FROM LUMINOUS DREAMS (luminousdreams.in) ---
  {
    id: "candle-rose-petal",
    name: "Rose Petal Scented Candle",
    category: "candles",
    subCategory: "scented",
    price: 450,
    discountPrice: 350,
    rating: 4.9,
    reviewCount: 38,
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA98112BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779797028347_1000000677.jpg?alt=media&token=ff8bfa64-e02d-49cd-aa5e-65cf9e85a199",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted rose petal candles made to create a warm, calming, and romantic ambiance. Infused with soft floral charm and a soothing glow, these candles are perfect for cozy evenings, self-care moments, elegant décor, or thoughtful gifting. 🌹🕯️✨",
    scents: ["Rose", "White Oud", "Vanilla"],
    variants: [
      { name: "Glass Tumbler (220g)", burnTime: "50 Hours" },
      { name: "Grand Jar (400g)", burnTime: "85 Hours" }
    ],
    details: [
      "100% Pure Organic Soy Wax",
      "Lead-free natural cotton wick",
      "Real botanical rose petals embedded in wax",
      "Reusable glass vessel"
    ]
  },
  {
    id: "candle-lavender-blush",
    name: "Lavender Blush Candle",
    category: "candles",
    subCategory: "luxury",
    price: 699,
    discountPrice: 499,
    rating: 4.8,
    reviewCount: 42,
    stock: 20,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    sku: "LDA23412BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779881494602_IMG-20250917-WA0019.jpg?alt=media&token=db16946e-c81b-450e-922b-11172ad91a84",
      "https://images.unsplash.com/photo-1509937528035-ad76254b0356?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A delicate handcrafted floral candle designed with soft pastel tones and elegant glass detailing. Its gentle glow and calming charm create a cozy, dreamy ambiance perfect for self-care, relaxation, and aesthetic home décor. 🕯️💗🌿",
    scents: ["Lavender", "White Oud", "Coffee", "Rose"],
    variants: [
      { name: "Pastel Fluted Glass (250g)", burnTime: "55 Hours" }
    ],
    details: [
      "Therapeutic-grade French lavender essential oil",
      "Pastel pink & lilac wax gradient",
      "Soot-free clean burning",
      "Handcrafted in New Delhi studio"
    ]
  },
  {
    id: "candle-sunflower",
    name: "Sunflower Scented Candle",
    category: "candles",
    subCategory: "decorative",
    price: 399,
    discountPrice: 299,
    rating: 4.9,
    reviewCount: 31,
    stock: 30,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA87546BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779715027489_1000000606.jpg?alt=media&token=72a77c37-3ad1-4e18-a77e-9b50405e6159",
      "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Bring warmth and elegance to your space with the handcrafted sandalwood scented candle by Luminous Dreams. Designed in a beautiful glass container with a delicate hand-sculpted sunflower top, this candle creates a soothing and cozy ambiance for any room.",
    scents: ["Sandalwood", "Tea Rose", "Vanilla"],
    variants: [
      { name: "Sunflower Glass (200g)", burnTime: "45 Hours" }
    ],
    details: [
      "Intricately sculpted floral wax top",
      "Warm Mysore Sandalwood aroma",
      "Dripless organic soy wax",
      "Perfect for home decor and festive gifting"
    ]
  },
  {
    id: "candle-spiced-serenity",
    name: "Spiced Serenity Candle",
    category: "candles",
    subCategory: "scented",
    price: 999,
    discountPrice: 799,
    rating: 4.8,
    reviewCount: 29,
    stock: 18,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    sku: "LDA65741BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779881081395_1000000678.jpg?alt=media&token=680ca55d-f4eb-4a7e-85b2-d6940076424d",
      "https://images.unsplash.com/photo-1572726729437-3732efc7429c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A warm and cozy handcrafted candle infused with the comforting essence of cinnamon, clove, and star anise. Designed to create a soothing and luxurious ambiance, this candle brings a touch of calm, elegance, and festive warmth to any space. 🕯️🍂",
    scents: ["Spice Herbs", "Sandalwood", "Black Gold"],
    variants: [
      { name: "Heritage Amber Jar (300g)", burnTime: "65 Hours" }
    ],
    details: [
      "Infused with real whole spices (cinnamon stick & star anise)",
      "Warm festive and autumn spice notes",
      "Double crackling wooden wick",
      "Velvet touch gift box included"
    ]
  },
  {
    id: "candle-soft-blush",
    name: "Soft Blush Floral Candle",
    category: "candles",
    subCategory: "decorative",
    price: 649,
    discountPrice: 499,
    rating: 4.7,
    reviewCount: 22,
    stock: 20,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    sku: "LDA31888BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779796890747_1000000675.jpg?alt=media&token=5b5b23a8-96ed-4376-9b57-ba7fbde49d48",
      "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A soft and elegant floral candle handcrafted with delicate rose details and soothing pastel tones. Designed to bring warmth, romance, and cozy luxury to your space, it’s perfect for self-care moments, dreamy décor, and thoughtful gifting. 🕯️💕",
    scents: ["Tea Rose", "Strawberry", "Jasmine"],
    variants: [
      { name: "Blush Fluted Pillar (240g)", burnTime: "50 Hours" }
    ],
    details: [
      "Hand-sculpted pastel blush rosebuds",
      "Subtle sweet tea rose and jasmine aroma",
      "Non-toxic clean burn",
      "Protective ceramic plate recommended"
    ]
  },
  {
    id: "candle-crimson-romance",
    name: "Crimson Romance Candle",
    category: "candles",
    subCategory: "luxury",
    price: 499,
    discountPrice: 399,
    rating: 5.0,
    reviewCount: 35,
    stock: 22,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA17332BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779881774447_Elegant%20Red%20Candle%20and%20Rose%20Arrangement.png?alt=media&token=de425680-2f5e-45e2-941a-f816aeadbbe8",
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A luxurious handcrafted candle designed to capture the warmth of love and elegance. With its rich crimson glow, delicate glass jar, and romantic ambiance, this candle is perfect for cozy evenings, special moments, and adding a touch of timeless beauty to your space. 🌹✨",
    scents: ["Rose", "Tea Rose", "Vanilla", "Jasmine"],
    variants: [
      { name: "Crimson Glass (250g)", burnTime: "55 Hours" }
    ],
    details: [
      "Deep crimson red artisan wax",
      "Sensual damask rose & velvety vanilla bouquet",
      "Gold-rimmed transparent glass",
      "Includes red silk ribbon presentation"
    ]
  },
  {
    id: "candle-celestial-glow",
    name: "Celestial Glow Candle",
    category: "candles",
    subCategory: "decorative",
    price: 799,
    discountPrice: 599,
    rating: 4.8,
    reviewCount: 26,
    stock: 16,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    sku: "LDA81432BA",
    badge: "Premium Handmade",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779881275008_Starry%20Glow%20of%20Candlelight.png?alt=media&token=c258a1e4-d2d0-4796-af10-b8788844205d",
      "https://images.unsplash.com/photo-1608181114410-db2bf3518c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A dreamy handcrafted candle inspired by the beauty of a starlit night. With its elegant star-pattern design and warm soothing glow, this candle creates a magical, cozy ambiance perfect for relaxation, peaceful evenings, and aesthetic home décor. 🕯️⭐💙",
    scents: ["Ocean Breeze", "White Oud", "Coffee"],
    variants: [
      { name: "Starlit Midnight Vessel (280g)", burnTime: "60 Hours" }
    ],
    details: [
      "Star constellation translucent relief pattern",
      "Deep blue soy wax with shimmering biodegradable mica",
      "Relaxing ocean breeze and white oud accord",
      "Lead-free dual cotton wicks"
    ]
  },
  {
    id: "candle-mandala-art",
    name: "Mandala Art Scented Candle",
    category: "candles",
    subCategory: "gift",
    price: 399,
    discountPrice: 299,
    rating: 4.9,
    reviewCount: 48,
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA51947BA",
    badge: "Best Seller",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779795000633_1000000709.jpg?alt=media&token=ffb0c7c0-bf7a-4ab0-b219-888092a09f7f",
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Aesthetic floral candle crafted to fill your space with warmth, elegance, and soothing fragrance. Handcrafted in a decorated mandala ceramic vessel with rich botanical aromas. Perfect for cozy vibes and thoughtful gifting. 🕯️✨",
    scents: ["Sandalwood", "Rose", "Ocean Breeze"],
    variants: [
      { name: "Mandala Vessel (180g)", burnTime: "40 Hours" }
    ],
    details: [
      "Intricate hand-painted mandala ceramic jar",
      "Re-usable as jewelry or trinket holder after burning",
      "100% natural soy wax",
      "Popular for Diwali, housewarming & birthday gifts"
    ]
  },
  {
    id: "candle-aromatic-set",
    name: "Aromatic Soy Candle Set",
    category: "candles",
    subCategory: "gift",
    price: 1099,
    discountPrice: 799,
    rating: 4.8,
    reviewCount: 142,
    stock: 20,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA-SET-01",
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1603905961596-a84f09a77d0a?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582880429402-23c28bc5c037?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Curated set of 3 pure botanical soy candles in bespoke frosted jars. Offers a sensory journey through fresh lavender, warm Madagascar vanilla, and exotic amber notes. The quintessential gifting choice.",
    scents: ["French Lavender", "Madagascar Vanilla", "Warm Amber"],
    variants: [
      { name: "Set of 3 (3 x 120g)", burnTime: "30 Hours each" }
    ],
    details: [
      "Includes 3 distinct signature fragrances",
      "Packaged in a rigid champagne gift box with satin ribbon",
      "Complimentary personalized greeting card",
      "Burns for over 90 hours combined"
    ]
  },
  {
    id: "candle-wax-melts",
    name: "Scented Wax Melt Collection",
    category: "candles",
    subCategory: "scented",
    price: 599,
    discountPrice: 449,
    rating: 4.9,
    reviewCount: 211,
    stock: 35,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    sku: "LDA-MELT-04",
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted soy wax melt snap-bars infused with high fragrance load. Melt in ceramic oil burners or electric warmers to effortlessly scent large rooms with long-lasting fragrance.",
    scents: ["Rose & Vanilla", "Citrus Bergamot", "Royal Jasmine"],
    variants: [
      { name: "Pack of 3 Snap-Bars (150g)" }
    ],
    details: [
      "Easy break-apart snap bars",
      "Over 100+ hours of diffusion per pack",
      "Safe flame-free room fragrance option",
      "Infused with dried botanical botanicals"
    ]
  },
  {
    id: "candle-bliss-hamper",
    name: "Luxury Gift Hamper – Bliss Box",
    category: "candles",
    subCategory: "gift",
    price: 1999,
    discountPrice: 1499,
    rating: 4.7,
    reviewCount: 89,
    stock: 15,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    sku: "LDA-HAMPER-02",
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570823635306-250abb06d4b3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The ultimate gifting expression from Luminous Dreams. The Bliss Box features an artisan soy candle, botanical wax melts, ceramic burner, glass match jar with striker, and a custom gold-embossed greeting note.",
    scents: ["Amber & Rose", "White Oud"],
    variants: [
      { name: "Grand Gifting Box" }
    ],
    details: [
      "1x Hand-poured Soy Candle (250g)",
      "1x Scented Wax Melt Snap Bar",
      "1x Decorative matches in corked glass vial",
      "Heavy champagne presentation box with wax seal"
    ]
  },

  // --- HANDBAGS (LIFESTYLE ACCESSORIES) ---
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
  }
];

export const initialCoupons = [
  {
    id: "LUMINOUS10",
    code: "LUMINOUS10",
    discountPercent: 10,
    discountAmount: 0,
    type: "percentage",
    minOrderAmount: 999,
    isActive: true,
    expiresAt: "2027-12-31"
  },
  {
    id: "WELCOME500",
    code: "WELCOME500",
    discountPercent: 0,
    discountAmount: 500,
    type: "fixed",
    minOrderAmount: 2499,
    isActive: true,
    expiresAt: "2027-12-31"
  },
  {
    id: "LUXURY20",
    code: "LUXURY20",
    discountPercent: 20,
    discountAmount: 0,
    type: "percentage",
    minOrderAmount: 3999,
    isActive: true,
    expiresAt: "2027-12-31"
  }
];

export const initialCategories = [
  {
    id: "candles",
    name: "Luxury Scented Candles",
    slug: "candles",
    description: "Decorative, aromatic, gift and handcrafted soy candles infused with rare botanicals.",
    image: "https://firebasestorage.googleapis.com/v0/b/luminous-dreams.firebasestorage.app/o/products%2F1779797028347_1000000677.jpg?alt=media&token=ff8bfa64-e02d-49cd-aa5e-65cf9e85a199",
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
