import { Category, Product, Banner, Coupon, Review } from '@/types';

export const DEFAULT_FRAGRANCES = [
  'Rose',
  'Lavender',
  'Ocean Breeze',
  'Sandal',
  'Jasmine',
] as const;

export const DEFAULT_FRAGRANCE_AVAILABILITY: Record<string, boolean> = {
  Rose: true,
  Lavender: true,
  'Ocean Breeze': true,
  Sandal: true,
  Jasmine: true,
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Floral Candles',
    slug: 'floral-candles',
    description: 'Delicately handcrafted sculpted floral candles inspired by blossoming gardens.',
    imageUrl: '/images/floral/peony-set3-pastel-pink.webp',
    sortOrder: 1,
    isFeatured: true,
  },
  {
    id: 'cat-2',
    name: 'Glass Jar Candles',
    slug: 'glass-jar-candles',
    description: 'Premium amber & frosted glass jars with clean-burning pure soy wax and wooden wicks.',
    imageUrl: '/images/tulip-bouquet-jar-candle.jpg',
    sortOrder: 2,
    isFeatured: true,
  },
  {
    id: 'cat-3',
    name: 'Concrete Jar Candles',
    slug: 'concrete-jar-candles',
    description: 'Modern architectural concrete vessels hand-cast in earthy pastel tones.',
    imageUrl: '/images/concrete-tray-lotus-clean.webp',
    sortOrder: 3,
    isFeatured: true,
  },
  {
    id: 'cat-4',
    name: 'Urli Candles',
    slug: 'urli-candles',
    description: 'Traditional metal & brass urlis filled with slow-burning aromatic wax for festivities.',
    imageUrl: '/images/urli/lotus-4-5-pink-sage.webp',
    sortOrder: 4,
    isFeatured: true,
  },
  {
    id: 'cat-5',
    name: 'Wax Sachets',
    slug: 'wax-sachets',
    description: 'Aromatic botanical soy wax tablets infused with pure essential oils and dried blossoms for wardrobes, drawers, and linen spaces.',
    imageUrl: '/images/sachets/blossom-sachet-pink.webp',
    sortOrder: 5,
    isFeatured: true,
  },
  {
    id: 'cat-6',
    name: 'Terracotta Candles',
    slug: 'terracotta-candles',
    description: 'Earthy earthen clay pots and hand-painted diyas infused with natural essential oils.',
    imageUrl: '/placeholders/terracotta-bowl-pink-daisy-candle.svg',
    sortOrder: 6,
    isFeatured: true,
  },
  {
    id: 'cat-7',
    name: 'Festival Candles',
    slug: 'festival-candles',
    description: 'Radiant festive collection designed for Diwali, weddings, housewarmings, and celebrations.',
    imageUrl: '/placeholders/yellow-sunflower-with-heart-candle.svg',
    sortOrder: 7,
    isFeatured: true,
    isComingSoon: true,
  },
  {
    id: 'cat-8',
    name: 'Home Decor',
    slug: 'home-decor',
    description: 'Handcrafted concrete vessels, trays, and artisanal candle accessories.',
    imageUrl: '/images/couple-decor-wax-candle-ivory.webp',
    sortOrder: 8,
    isFeatured: true,
    subcategories: [
      { id: 'sub-concrete', name: 'Concrete Jar Candles', slug: 'concrete-jar-candles' },
    ],
  },
  {
    id: 'cat-9',
    name: 'Gift Hampers',
    slug: 'gift-hampers',
    description: 'Curated luxury gift hampers packed in keepsake boxes with personalized greeting cards.',
    imageUrl: '/images/hampers/vase-peony-pink.webp',
    sortOrder: 9,
    isFeatured: true,
  },
  {
    id: 'cat-10',
    name: 'Empty Jars / DIY',
    slug: 'empty-jars-diy',
    description: 'Premium glass and concrete vessels for DIY candle hobbyists and refill enthusiasts.',
    imageUrl: '/placeholders/transparent-glass-jar-with-decorative-candle.svg',
    sortOrder: 10,
    isFeatured: false,
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": "prod-ruh-01",
    "title": "Concrete Tray with Lotus & Ribbed Jar Candle",
    "name": "Concrete Tray with Lotus & Ribbed Jar Candle",
    "slug": "white-concrete-tray-and-ribbed-vase-with-peony-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Tray with Lotus & Ribbed Jar Candle features an elegant hand-cast concrete oval tray pairing a sculpted lotus blossom candle with an artisanal fluted ribbed jar candle topped with real botanical dried rose petals. Hand-poured using 100% pure organic botanical soy wax infused with delicate natural essential oils and lead-free cotton wicks.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 549,
    "salePrice": 549,
    "baseMrp": 549,
    "price": 549,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-01-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-white-concrete-tray-and-ribbed-vase-with-peony-candle-1",
        "url": "/images/concrete-tray-lotus-clean.webp",
        "altText": "Concrete Tray with Lotus & Ribbed Jar Candle - Handcrafted Botanical Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-white-concrete-tray-and-ribbed-vase-with-peony-candle-std",
        "sku": "RUH-01-CON-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/images/concrete-tray-lotus-clean.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 17,
    "sortOrder": 1,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-02",
    "title": "Pink Tulip Bouquet Decorative Candle With Green Base",
    "name": "Pink Tulip Bouquet Decorative Candle With Green Base",
    "slug": "pink-tulip-bouquet-decorative-candle-with-green-base",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Pink Tulip Bouquet Decorative Candle With Green Base is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-02-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-1",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-2",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Lit Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-3",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Crimson Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-4",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Ivory White",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-5",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-6",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Pink Tulip Bouquet Decorative Candle With Green Base - Yellow",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-red.webp",
      "/images/floral/tulip-bouquet-white.webp",
      "/images/floral/tulip-bouquet-blue.webp",
      "/images/floral/tulip-bouquet-peach-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-pnk",
        "sku": "RUH-02-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-pnkl",
        "sku": "RUH-02-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-red",
        "sku": "RUH-02-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-wht",
        "sku": "RUH-02-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-blu",
        "sku": "RUH-02-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      },
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-pch",
        "sku": "RUH-02-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 2,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-04",
    "title": "Yellow Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "name": "Yellow Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "slug": "yellow-concrete-tray-and-ribbed-vase-with-lotus-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Yellow Concrete Tray And Ribbed Vase With Lotus Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 549,
    "salePrice": 549,
    "baseMrp": 549,
    "price": 549,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-04-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-yellow-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-1",
        "url": "/images/concrete-bowl-yellow-clean.webp",
        "altText": "Yellow Concrete Tray And Ribbed Vase With Lotus Jar Candle - Top View",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-yellow-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-2",
        "url": "/images/concrete-bowl-yellow-side.webp",
        "altText": "Yellow Concrete Bowl Floral Candle - Side Profile",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/concrete-bowl-yellow-side.webp"
    ],
    "variants": [
      {
        "id": "var-yellow-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-std",
        "sku": "RUH-04-CON-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/images/concrete-bowl-yellow-clean.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 4,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-05",
    "title": "Concrete Tray And Ribbed Vase With Peony Candle",
    "name": "Concrete Tray And Ribbed Vase With Peony Candle",
    "slug": "concrete-tray-and-ribbed-vase-with-peony-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Tray And Ribbed Vase With Peony Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-05-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-tray-and-ribbed-vase-with-peony-candle-1",
        "url": "/images/concrete-tray-lotus-clean.webp",
        "altText": "Concrete Tray with Lotus & Ribbed Jar Candle - Handcrafted Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-tray-and-ribbed-vase-with-peony-candle-std",
        "sku": "RUH-05-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-tray-lotus-clean.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 5,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-07",
    "title": "Pink Tulip Candle In Glass",
    "name": "Pink Tulip Candle In Glass",
    "slug": "pink-tulip-candle-in-glass",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Pink Tulip Candle In Glass is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-07-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-pink-tulip-candle-in-glass-1",
        "url": "/images/tulip-bouquet-jar-candle.jpg",
        "altText": "Pink Tulip Candle In Glass - Handcrafted Tulip Bouquet Jar Candle",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-pink-tulip-candle-in-glass-2",
        "url": "/images/red-tulip-candle-in-glass.jpg",
        "altText": "Tulip Bouquet Candle - Red Blossom Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-pink-tulip-candle-in-glass-3",
        "url": "/images/yellow-tulip-candle-in-glass.jpg",
        "altText": "Tulip Bouquet Candle - Yellow Blossom Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/red-tulip-candle-in-glass.jpg",
      "/images/yellow-tulip-candle-in-glass.jpg"
    ],
    "variants": [
      {
        "id": "var-pink-tulip-candle-in-glass-std",
        "sku": "RUH-07-GLA-STD",
        "name": "Standard Edition",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/tulip-bouquet-jar-candle.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 23,
    "sortOrder": 7,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-08",
    "title": "Yellow Tulip Bouquet Decorative Candle With Green Base",
    "name": "Yellow Tulip Bouquet Decorative Candle With Green Base",
    "slug": "yellow-tulip-bouquet-decorative-candle-with-green-base",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Yellow Tulip Bouquet Decorative Candle With Green Base is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-08-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-1",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Yellow",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-2",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-3",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Lit Pink",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-4",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Crimson Red",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-5",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Ivory White",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-yellow-tulip-bouquet-decorative-candle-with-green-base-6",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Sky Blue",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink.webp",
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-red.webp",
      "/images/floral/tulip-bouquet-white.webp",
      "/images/floral/tulip-bouquet-blue.webp"
    ],
    "variants": [
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-pch",
        "sku": "RUH-08-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      },
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-pnk",
        "sku": "RUH-08-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-pnkl",
        "sku": "RUH-08-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-red",
        "sku": "RUH-08-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-wht",
        "sku": "RUH-08-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-blu",
        "sku": "RUH-08-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 8,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-09",
    "title": "Yellow Tulip Candle In Glass",
    "name": "Yellow Tulip Candle In Glass",
    "slug": "yellow-tulip-candle-in-glass",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Yellow Tulip Candle In Glass is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-09-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-yellow-tulip-candle-in-glass-1",
        "url": "/images/yellow-tulip-candle-in-glass.jpg",
        "altText": "Yellow Tulip Candle In Glass - Handcrafted Yellow Tulip Bouquet Jar Candle",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-yellow-tulip-candle-in-glass-2",
        "url": "/images/tulip-bouquet-jar-candle.jpg",
        "altText": "Tulip Bouquet Candle - Pink Blossom Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-yellow-tulip-candle-in-glass-3",
        "url": "/images/red-tulip-candle-in-glass.jpg",
        "altText": "Tulip Bouquet Candle - Red Blossom Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/tulip-bouquet-jar-candle.jpg",
      "/images/red-tulip-candle-in-glass.jpg"
    ],
    "variants": [
      {
        "id": "var-yellow-tulip-candle-in-glass-std",
        "sku": "RUH-09-GLA-STD",
        "name": "Standard Edition",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/yellow-tulip-candle-in-glass.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 25,
    "sortOrder": 9,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-10",
    "title": "3.5In Metal Urli Candle With Lotus And Mogra Flower",
    "name": "3.5In Metal Urli Candle With Lotus And Mogra Flower",
    "slug": "3-5in-metal-urli-candle-with-lotus-and-mogra-flower",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the 3.5In Metal Urli Candle With Lotus And Mogra Flower is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-10-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-1",
        "url": "/images/peacock-urli-candle-teal.jpg",
        "altText": "Metal Urli Candle With Lotus And Mogra Flower - Peacock Urli (7in)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-2",
        "url": "/images/peacock-urli-candle-yellow.jpg",
        "altText": "Peacock Urli Candle - Sunflower Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-3",
        "url": "/images/peacock-urli-candle-pink.jpg",
        "altText": "Peacock Urli Candle - Pink Floral Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/peacock-urli-candle-yellow.jpg",
      "/images/peacock-urli-candle-pink.jpg"
    ],
    "variants": [
      {
        "id": "var-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-single",
        "sku": "RUH-10-URL-1",
        "name": "Single (3.5 Inch)",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-teal.jpg"
      },
      {
        "id": "var-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-set2",
        "sku": "RUH-10-URL-2",
        "name": "Set of 2 (3.5 Inch)",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-teal.jpg"
      },
      {
        "id": "var-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-set3",
        "sku": "RUH-10-URL-3",
        "name": "Set of 3 (3.5 Inch)",
        "price": 649,
        "mrp": 649,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-teal.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 26,
    "sortOrder": 10,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-15",
    "title": "Peony Candle (Set of 3)",
    "name": "Peony Candle (Set of 3)",
    "slug": "peony-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Peony Candle (Set of 3) features three exquisitely sculpted botanical soy wax peony blossoms in delicate pastel hues (soft rose pink, French lilac mauve, and creamy ivory white). Hand-poured using 100% pure organic botanical soy wax infused with delicate natural essential oils and lead-free cotton wicks that cast a soothing, romantic radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-15-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-peony-candle-set-of-3-1",
        "url": "/images/floral/peony-set3-pastel-pink.webp",
        "altText": "Peony Candle (Set of 3) - Pastel Pink (Set of 3)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-peony-candle-set-of-3-2",
        "url": "/images/floral/peony-set3-red.webp",
        "altText": "Peony Candle (Set of 3) - Crimson Red (Set of 3)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-peony-candle-set-of-3-3",
        "url": "/images/floral/peony-set3-purple.webp",
        "altText": "Peony Candle (Set of 3) - Lavender Purple (Set of 3)",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-peony-candle-set-of-3-4",
        "url": "/images/floral/peony-set3-amber-lilac-rose.webp",
        "altText": "Peony Candle (Set of 3) - Amber, Lilac & Rose Trio",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-peony-candle-set-of-3-5",
        "url": "/images/floral/peony-set3-teal-yellow-purple.webp",
        "altText": "Peony Candle (Set of 3) - Teal, Gold & Magenta Trio",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-peony-candle-set-of-3-extra-1",
        "url": "/images/floral/peony-set3-grid.webp",
        "altText": "Peony Candle (Set of 3) - All Color Editions",
        "isPrimary": false,
        "sortOrder": 7
      }
    ],
    "gallery": [
      "/images/floral/peony-set3-red.webp",
      "/images/floral/peony-set3-purple.webp",
      "/images/floral/peony-set3-amber-lilac-rose.webp",
      "/images/floral/peony-set3-teal-yellow-purple.webp",
      "/images/floral/peony-set3-grid.webp"
    ],
    "variants": [
      {
        "id": "var-peony-candle-set-of-3-pnk",
        "sku": "RUH-15-FLO-PNK",
        "name": "Pastel Pink (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-pastel-pink.webp"
      },
      {
        "id": "var-peony-candle-set-of-3-red",
        "sku": "RUH-15-FLO-RED",
        "name": "Crimson Red (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-red.webp"
      },
      {
        "id": "var-peony-candle-set-of-3-prp",
        "sku": "RUH-15-FLO-PRP",
        "name": "Lavender Purple (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-purple.webp"
      },
      {
        "id": "var-peony-candle-set-of-3-amb",
        "sku": "RUH-15-FLO-AMB",
        "name": "Amber, Lilac & Rose Trio",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-amber-lilac-rose.webp"
      },
      {
        "id": "var-peony-candle-set-of-3-tel",
        "sku": "RUH-15-FLO-TEL",
        "name": "Teal, Gold & Magenta Trio",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-teal-yellow-purple.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 15,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-17",
    "title": "Red Tulip Bouquet Decorative Candle",
    "name": "Red Tulip Bouquet Decorative Candle",
    "slug": "red-tulip-bouquet-decorative-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Red Tulip Bouquet Decorative Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-17-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-red-tulip-bouquet-decorative-candle-1",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Crimson Red",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-red-tulip-bouquet-decorative-candle-2",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-red-tulip-bouquet-decorative-candle-3",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Lit Pink",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-red-tulip-bouquet-decorative-candle-4",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Ivory White",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-red-tulip-bouquet-decorative-candle-5",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-red-tulip-bouquet-decorative-candle-6",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Red Tulip Bouquet Decorative Candle - Yellow",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink.webp",
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-white.webp",
      "/images/floral/tulip-bouquet-blue.webp",
      "/images/floral/tulip-bouquet-peach-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-red-tulip-bouquet-decorative-candle-red",
        "sku": "RUH-17-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-red-tulip-bouquet-decorative-candle-pnk",
        "sku": "RUH-17-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-red-tulip-bouquet-decorative-candle-pnkl",
        "sku": "RUH-17-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-red-tulip-bouquet-decorative-candle-wht",
        "sku": "RUH-17-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-red-tulip-bouquet-decorative-candle-blu",
        "sku": "RUH-17-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      },
      {
        "id": "var-red-tulip-bouquet-decorative-candle-pch",
        "sku": "RUH-17-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 17,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-18",
    "title": "3.5In Metal Urli Withred Daisy Candle",
    "name": "3.5In Metal Urli Withred Daisy Candle",
    "slug": "3-5in-metal-urli-withred-daisy-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the 3.5In Metal Urli Withred Daisy Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-18-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5in-metal-urli-withred-daisy-candle-1",
        "url": "/images/peacock-urli-candle-pink.jpg",
        "altText": "3.5In Metal Urli Withred Daisy Candle - Peacock Urli (7in)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-3-5in-metal-urli-withred-daisy-candle-2",
        "url": "/images/peacock-urli-candle-yellow.jpg",
        "altText": "Peacock Urli Candle - Golden Sunflower",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/peacock-urli-candle-yellow.jpg"
    ],
    "variants": [
      {
        "id": "var-3-5in-metal-urli-withred-daisy-candle-single",
        "sku": "RUH-18-URL-1",
        "name": "Single (3.5 Inch)",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-pink.jpg"
      },
      {
        "id": "var-3-5in-metal-urli-withred-daisy-candle-set2",
        "sku": "RUH-18-URL-2",
        "name": "Set of 2 (3.5 Inch)",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-pink.jpg"
      },
      {
        "id": "var-3-5in-metal-urli-withred-daisy-candle-set3",
        "sku": "RUH-18-URL-3",
        "name": "Set of 3 (3.5 Inch)",
        "price": 649,
        "mrp": 649,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-pink.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 22,
    "sortOrder": 18,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-19",
    "title": "Metal Round Urli Candle",
    "name": "Metal Round Urli Candle",
    "slug": "metal-round-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Metal Round Urli Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-19-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-metal-round-urli-candle-1",
        "url": "/images/peacock-urli-candle-yellow.jpg",
        "altText": "Metal Round Urli Candle - Peacock Urli (7in) Golden Sunflower Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-metal-round-urli-candle-2",
        "url": "/images/peacock-urli-candle-pink.jpg",
        "altText": "Peacock Urli Candle - Pink Floral Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-metal-round-urli-candle-3",
        "url": "/images/peacock-urli-candle-teal.jpg",
        "altText": "Peacock Urli Candle - Lotus Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/peacock-urli-candle-pink.jpg",
      "/images/peacock-urli-candle-teal.jpg"
    ],
    "variants": [
      {
        "id": "var-metal-round-urli-candle-std",
        "sku": "RUH-19-URL-STD",
        "name": "Standard Edition",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-yellow.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 23,
    "sortOrder": 19,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-22",
    "title": "Red Tulip Candle In Glass",
    "name": "Red Tulip Candle In Glass",
    "slug": "red-tulip-candle-in-glass",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Red Tulip Candle In Glass is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-22-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-red-tulip-candle-in-glass-1",
        "url": "/images/red-tulip-candle-in-glass.jpg",
        "altText": "Red Tulip Candle In Glass - Handcrafted Red Tulip Bouquet Jar Candle",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-red-tulip-candle-in-glass-2",
        "url": "/images/tulip-bouquet-jar-candle.jpg",
        "altText": "Tulip Bouquet Candle - Pink Blossom Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-red-tulip-candle-in-glass-3",
        "url": "/images/yellow-tulip-candle-in-glass.jpg",
        "altText": "Tulip Bouquet Candle - Yellow Blossom Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/tulip-bouquet-jar-candle.jpg",
      "/images/yellow-tulip-candle-in-glass.jpg"
    ],
    "variants": [
      {
        "id": "var-red-tulip-candle-in-glass-std",
        "sku": "RUH-22-GLA-STD",
        "name": "Standard Edition",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/red-tulip-candle-in-glass.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 26,
    "sortOrder": 22,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-24",
    "title": "Plumeria Concrete Jar Candle",
    "name": "Plumeria Concrete Jar Candle",
    "slug": "plumeria-concrete-jar-candle-24",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Plumeria Concrete Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-24-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-plumeria-concrete-jar-1",
        "url": "/images/concrete/plumeria-jar-yellow.webp",
        "altText": "Plumeria Concrete Jar Candle - Butter Yellow Plumeria",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-plumeria-concrete-jar-2",
        "url": "/images/concrete/plumeria-jar-coral.webp",
        "altText": "Plumeria Concrete Jar Candle - Coral Peach Plumeria",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-plumeria-concrete-jar-3",
        "url": "/images/concrete/plumeria-jar-pink.webp",
        "altText": "Plumeria Concrete Jar Candle - Hot Pink Plumeria",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-plumeria-concrete-jar-4",
        "url": "/images/concrete/plumeria-jar-ivory.webp",
        "altText": "Plumeria Concrete Jar Candle - Ivory White Plumeria",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/concrete/plumeria-jar-coral.webp",
      "/images/concrete/plumeria-jar-pink.webp",
      "/images/concrete/plumeria-jar-ivory.webp"
    ],
    "variants": [
      {
        "id": "var-plumeria-concrete-jar-ylw",
        "sku": "RUH-24-CON-YLW",
        "name": "Butter Yellow Plumeria",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/plumeria-jar-yellow.webp"
      },
      {
        "id": "var-plumeria-concrete-jar-crl",
        "sku": "RUH-24-CON-CRL",
        "name": "Coral Peach Plumeria",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/plumeria-jar-coral.webp"
      },
      {
        "id": "var-plumeria-concrete-jar-pnk",
        "sku": "RUH-24-CON-PNK",
        "name": "Hot Pink Plumeria",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/plumeria-jar-pink.webp"
      },
      {
        "id": "var-plumeria-concrete-jar-ivr",
        "sku": "RUH-24-CON-IVR",
        "name": "Ivory White Plumeria",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/plumeria-jar-ivory.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "sortOrder": 24,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-26",
    "title": "Lakshmi Ji Charan Paduka Candle",
    "name": "Lakshmi Ji Charan Paduka Candle",
    "slug": "lakshmi-ji-charan-paduka-candle",
    "subtitle": "Festival Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Lakshmi Ji Charan Paduka Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 549,
    "salePrice": 549,
    "baseMrp": 549,
    "price": 549,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-26-FES",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Festival Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-7",
    "categoryName": "Festival Candles",
    "categorySlug": "festival-candles",
    "images": [
      {
        "id": "img-lakshmi-ji-charan-paduka-candle-1",
        "url": "/placeholders/lakshmi-ji-charan-paduka-candle.svg",
        "altText": "Lakshmi Ji Charan Paduka Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-lakshmi-ji-charan-paduka-candle-std",
        "sku": "RUH-26-FES-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/placeholders/lakshmi-ji-charan-paduka-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 26,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-30",
    "title": "Valentines Day Candle Making Mold Silicone Wax Casting Mould …",
    "name": "Valentines Day Candle Making Mold Silicone Wax Casting Mould …",
    "slug": "valentines-day-candle-making-mold-silicone-wax-casting-mould",
    "subtitle": "Festival Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Valentines Day Candle Making Mold Silicone Wax Casting Mould … is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-30-FES",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Festival Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-7",
    "categoryName": "Festival Candles",
    "categorySlug": "festival-candles",
    "images": [
      {
        "id": "img-valentines-day-candle-making-mold-silicone-wax-casting-mould-1",
        "url": "/placeholders/valentines-day-candle-making-mold-silicone-wax-casting-mould.svg",
        "altText": "Valentines Day Candle Making Mold Silicone Wax Casting Mould … - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-valentines-day-candle-making-mold-silicone-wax-casting-mould-std",
        "sku": "RUH-30-FES-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/placeholders/valentines-day-candle-making-mold-silicone-wax-casting-mould.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 22,
    "sortOrder": 30,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-31",
    "title": "Daisy Concrete Jar Candle",
    "name": "Daisy Concrete Jar Candle",
    "slug": "daisy-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Daisy Concrete Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-31-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-daisy-concrete-jar-candle-1",
        "url": "/images/concrete-jar-pink-daisy-trio.webp",
        "altText": "Daisy Concrete Jar Candle - Fluted Ribbed Concrete Jar with Pink Daisies",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-daisy-concrete-jar-candle-std",
        "sku": "RUH-31-CON-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-pink-daisy-trio.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 23,
    "sortOrder": 31,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-32",
    "title": "Scented Peony Flower Candle For Home Decor (pink/white)",
    "name": "Scented Peony Flower Candle For Home Decor (pink/white)",
    "slug": "scented-peony-flower-candle-for-home-decor-pink-white",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Scented Peony Flower Candle For Home Decor (pink/white) is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-32-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-scented-peony-flower-candle-for-home-decor-pink-white-1",
        "url": "/images/floral/peony-set3-amber-lilac-rose.webp",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Amber, Lilac & Rose",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-scented-peony-flower-candle-for-home-decor-pink-white-2",
        "url": "/images/floral/peony-set3-pastel-pink.webp",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Pastel Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-scented-peony-flower-candle-for-home-decor-pink-white-3",
        "url": "/images/floral/peony-set3-red.webp",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Crimson Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-scented-peony-flower-candle-for-home-decor-pink-white-4",
        "url": "/images/floral/peony-set3-purple.webp",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-scented-peony-flower-candle-for-home-decor-pink-white-5",
        "url": "/images/floral/peony-set3-burgundy-coral-rose.webp",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Burgundy & Coral",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/floral/peony-set3-pastel-pink.webp",
      "/images/floral/peony-set3-red.webp",
      "/images/floral/peony-set3-purple.webp",
      "/images/floral/peony-set3-burgundy-coral-rose.webp"
    ],
    "variants": [
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-amb",
        "sku": "RUH-32-FLO-AMB",
        "name": "Amber, Lilac & Rose",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-amber-lilac-rose.webp"
      },
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-pnk",
        "sku": "RUH-32-FLO-PNK",
        "name": "Pastel Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-pastel-pink.webp"
      },
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-red",
        "sku": "RUH-32-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-red.webp"
      },
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-prp",
        "sku": "RUH-32-FLO-PRP",
        "name": "Lavender Purple",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-purple.webp"
      },
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-brg",
        "sku": "RUH-32-FLO-BRG",
        "name": "Burgundy & Coral",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/peony-set3-burgundy-coral-rose.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 32,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-35",
    "title": "Transparent Glass Jar With Decorative Candle",
    "name": "Transparent Glass Jar With Decorative Candle",
    "slug": "transparent-glass-jar-with-decorative-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Transparent Glass Jar With Decorative Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-35-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-transparent-glass-jar-with-decorative-candle-1",
        "url": "/images/transparent-glass-jar-decorative-candle.webp",
        "altText": "Transparent Glass Jar With Decorative Candle - Lavender Layered Soy Wax & Sculpted Flower",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-transparent-glass-jar-with-decorative-candle-std",
        "sku": "RUH-35-GLA-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/transparent-glass-jar-decorative-candle.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 27,
    "sortOrder": 35,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-36",
    "title": "Christmas Tree Decorative Candle Festive Home Decor Christmas …",
    "name": "Christmas Tree Decorative Candle Festive Home Decor Christmas …",
    "slug": "christmas-tree-decorative-candle-festive-home-decor-christmas",
    "subtitle": "Festival Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Christmas Tree Decorative Candle Festive Home Decor Christmas … is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-36-FES",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Festival Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-7",
    "categoryName": "Festival Candles",
    "categorySlug": "festival-candles",
    "images": [
      {
        "id": "img-christmas-tree-decorative-candle-festive-home-decor-christmas-1",
        "url": "/placeholders/christmas-tree-decorative-candle-festive-home-decor-christmas.svg",
        "altText": "Christmas Tree Decorative Candle Festive Home Decor Christmas … - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-christmas-tree-decorative-candle-festive-home-decor-christmas-std",
        "sku": "RUH-36-FES-STD",
        "name": "Standard Edition",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/placeholders/christmas-tree-decorative-candle-festive-home-decor-christmas.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "sortOrder": 36,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-38",
    "title": "Concrete Jar With Pink Plumeria Candle",
    "name": "Concrete Jar With Pink Plumeria Candle",
    "slug": "concrete-jar-with-pink-plumeria-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Jar With Pink Plumeria Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-38-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-jar-with-pink-plumeria-candle-1",
        "url": "/images/concrete-bowl-pink-clean.webp",
        "altText": "Concrete Jar With Pink Plumeria Candle - Concrete Bowl Top View",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-concrete-jar-with-pink-plumeria-candle-2",
        "url": "/images/concrete-bowl-pink-side.webp",
        "altText": "Concrete Jar With Pink Plumeria Candle - Side Bowl View",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/concrete-bowl-pink-side.webp"
    ],
    "variants": [
      {
        "id": "var-concrete-jar-with-pink-plumeria-candle-std",
        "sku": "RUH-38-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-bowl-pink-clean.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 38,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-39",
    "title": "Concrete Jar With Pink Rose Candle",
    "name": "Concrete Jar With Pink Rose Candle",
    "slug": "concrete-jar-with-pink-rose-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Jar With Pink Rose Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-39-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-jar-with-pink-rose-candle-1",
        "url": "/images/concrete-jar-pink-daisy.webp",
        "altText": "Concrete Jar With Pink Rose Candle - Fluted White Concrete Jar",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-jar-with-pink-rose-candle-std",
        "sku": "RUH-39-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-pink-daisy.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 39,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-40",
    "title": "7 Inch Peacock Urli",
    "name": "7 Inch Peacock Urli",
    "slug": "7-inch-peacock-urli",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the 7 Inch Peacock Urli is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-40-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "7.0 x 7.0 x 2.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-6-5in-metal-urli-candle-1",
        "url": "/images/peacock-urli-candle-yellow.jpg",
        "altText": "7 Inch Peacock Urli - Golden Sunflower Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-6-5in-metal-urli-candle-2",
        "url": "/images/peacock-urli-candle-teal.jpg",
        "altText": "Peacock Urli Candle - Lotus Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-6-5in-metal-urli-candle-3",
        "url": "/images/peacock-urli-candle-pink.jpg",
        "altText": "Peacock Urli Candle - Pink Floral Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/peacock-urli-candle-teal.jpg",
      "/images/peacock-urli-candle-pink.jpg"
    ],
    "variants": [
      {
        "id": "var-7-inch-peacock-urli-yellow",
        "sku": "RUH-40-URL-YLW",
        "name": "Golden Sunflower",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-yellow.jpg"
      },
      {
        "id": "var-7-inch-peacock-urli-teal",
        "sku": "RUH-40-URL-TEL",
        "name": "Teal Lotus",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-teal.jpg"
      },
      {
        "id": "var-7-inch-peacock-urli-pink",
        "sku": "RUH-40-URL-PNK",
        "name": "Pink Daisy",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-pink.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 40,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-43",
    "title": "Santa Claus Candle",
    "name": "Santa Claus Candle",
    "slug": "santa-claus-candle",
    "subtitle": "Festival Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Santa Claus Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 0,
    "salePrice": 0,
    "baseMrp": 0,
    "price": 0,
    "isPricePending": true,
    "isFlaggedForReview": false,
    "sku": "RUH-43-FES",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Festival Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-7",
    "categoryName": "Festival Candles",
    "categorySlug": "festival-candles",
    "images": [
      {
        "id": "img-santa-claus-candle-1",
        "url": "/placeholders/santa-claus-candle.svg",
        "altText": "Santa Claus Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-santa-claus-candle-std",
        "sku": "RUH-43-FES-STD",
        "name": "Standard Edition",
        "price": 0,
        "mrp": 0,
        "stock": 25,
        "imageUrl": "/placeholders/santa-claus-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 23,
    "sortOrder": 43,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-44",
    "title": "Daisy In Ribbed White Jar",
    "name": "Daisy In Ribbed White Jar",
    "slug": "daisy-in-ribbed-white-jar",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Daisy In Ribbed White Jar is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-44-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-daisy-in-ribbed-white-jar-1",
        "url": "/images/concrete-jar-pink-daisy-trio.webp",
        "altText": "Daisy In Ribbed White Jar - Fluted White Concrete Jar with Pink Daisies",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-daisy-in-ribbed-white-jar-std",
        "sku": "RUH-44-CON-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-pink-daisy-trio.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 44,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-50",
    "title": "Concrete Jar With Lavender Rose Candle",
    "name": "Concrete Jar With Lavender Rose Candle",
    "slug": "concrete-jar-with-lavender-rose-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Jar With Lavender Rose Candle is hand-poured in a fluted white concrete vessel using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-50-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles",
      "Lavender"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-jar-with-lavender-rose-candle-1",
        "url": "/images/concrete-jar-lavender-daisy.webp",
        "altText": "Concrete Jar With Lavender Rose Candle - Fluted White Concrete Jar",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-jar-with-lavender-rose-candle-std",
        "sku": "RUH-50-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-lavender-daisy.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 14,
    "sortOrder": 50,
    "createdAt": "2026-12-01T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-51",
    "title": "Concrete Jar With Blue Rose Candle",
    "name": "Concrete Jar With Blue Rose Candle",
    "slug": "concrete-jar-with-blue-rose-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Jar With Blue Rose Candle is hand-poured in a fluted white concrete vessel using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-51-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles",
      "Blue"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-jar-with-blue-rose-candle-1",
        "url": "/images/concrete-jar-blue-daisy.webp",
        "altText": "Concrete Jar With Blue Rose Candle - Fluted White Concrete Jar",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-jar-with-blue-rose-candle-std",
        "sku": "RUH-51-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-blue-daisy.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "sortOrder": 51,
    "createdAt": "2026-12-01T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-52",
    "title": "Tulip Bouquet Candle - Pink",
    "name": "Tulip Bouquet Candle - Pink",
    "slug": "tulip-bouquet-candle-pink",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Tulip Bouquet Candle - Pink is hand-poured using 100% pure botanical soy wax with sculpted pink tulip blooms on a fresh green stem base. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe coaster before lighting. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-52-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Pink"
    ],
    "weightInGrams": 250,
    "dimensions": "3.0 x 3.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-tulip-bouquet-candle-pink-1",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Tulip Bouquet Candle - Pink - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-pink-2",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Tulip Bouquet Candle - Pink - Lit Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-tulip-bouquet-candle-pink-3",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Tulip Bouquet Candle - Pink - Crimson Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-tulip-bouquet-candle-pink-4",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Tulip Bouquet Candle - Pink - Ivory White",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-tulip-bouquet-candle-pink-5",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Tulip Bouquet Candle - Pink - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-tulip-bouquet-candle-pink-6",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Tulip Bouquet Candle - Pink - Yellow",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-red.webp",
      "/images/floral/tulip-bouquet-white.webp",
      "/images/floral/tulip-bouquet-blue.webp",
      "/images/floral/tulip-bouquet-peach-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-pink-pnk",
        "sku": "RUH-52-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-pink-pnkl",
        "sku": "RUH-52-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-pink-red",
        "sku": "RUH-52-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-pink-wht",
        "sku": "RUH-52-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-pink-blu",
        "sku": "RUH-52-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-pink-pch",
        "sku": "RUH-52-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 52,
    "createdAt": "2026-12-02T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-53",
    "title": "Tulip Bouquet Candle - Red",
    "name": "Tulip Bouquet Candle - Red",
    "slug": "tulip-bouquet-candle-red",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Tulip Bouquet Candle - Red is hand-poured using 100% pure botanical soy wax with sculpted crimson red tulip blooms on a fresh green stem base. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe coaster before lighting. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-53-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Red"
    ],
    "weightInGrams": 250,
    "dimensions": "3.0 x 3.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-tulip-bouquet-candle-red-1",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Tulip Bouquet Candle - Red - Crimson Red",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-red-2",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Tulip Bouquet Candle - Red - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-tulip-bouquet-candle-red-3",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Tulip Bouquet Candle - Red - Lit Pink",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-tulip-bouquet-candle-red-4",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Tulip Bouquet Candle - Red - Ivory White",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-tulip-bouquet-candle-red-5",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Tulip Bouquet Candle - Red - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-tulip-bouquet-candle-red-6",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Tulip Bouquet Candle - Red - Yellow",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink.webp",
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-white.webp",
      "/images/floral/tulip-bouquet-blue.webp",
      "/images/floral/tulip-bouquet-peach-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-red-red",
        "sku": "RUH-53-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-red-pnk",
        "sku": "RUH-53-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-red-pnkl",
        "sku": "RUH-53-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-red-wht",
        "sku": "RUH-53-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-red-blu",
        "sku": "RUH-53-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-red-pch",
        "sku": "RUH-53-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 53,
    "createdAt": "2026-12-02T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-54",
    "title": "Tulip Bouquet Candle - White",
    "name": "Tulip Bouquet Candle - White",
    "slug": "tulip-bouquet-candle-white",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Tulip Bouquet Candle - White is hand-poured using 100% pure botanical soy wax with sculpted ivory white tulip blooms on a fresh green stem base. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe coaster before lighting. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-54-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "White"
    ],
    "weightInGrams": 250,
    "dimensions": "3.0 x 3.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-tulip-bouquet-candle-white-1",
        "url": "/images/floral/tulip-bouquet-white.webp",
        "altText": "Tulip Bouquet Candle - White - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-white-2",
        "url": "/images/floral/tulip-bouquet-pink.webp",
        "altText": "Tulip Bouquet Candle - White - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-tulip-bouquet-candle-white-3",
        "url": "/images/floral/tulip-bouquet-pink-lit.webp",
        "altText": "Tulip Bouquet Candle - White - Lit Pink",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-tulip-bouquet-candle-white-4",
        "url": "/images/floral/tulip-bouquet-red.webp",
        "altText": "Tulip Bouquet Candle - White - Crimson Red",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-tulip-bouquet-candle-white-5",
        "url": "/images/floral/tulip-bouquet-blue.webp",
        "altText": "Tulip Bouquet Candle - White - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-tulip-bouquet-candle-white-6",
        "url": "/images/floral/tulip-bouquet-peach-yellow.webp",
        "altText": "Tulip Bouquet Candle - White - Yellow",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/tulip-bouquet-pink.webp",
      "/images/floral/tulip-bouquet-pink-lit.webp",
      "/images/floral/tulip-bouquet-red.webp",
      "/images/floral/tulip-bouquet-blue.webp",
      "/images/floral/tulip-bouquet-peach-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-white-wht",
        "sku": "RUH-54-FLO-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-white.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-white-pnk",
        "sku": "RUH-54-FLO-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-white-pnkl",
        "sku": "RUH-54-FLO-PNKL",
        "name": "Lit Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-pink-lit.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-white-red",
        "sku": "RUH-54-FLO-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-red.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-white-blu",
        "sku": "RUH-54-FLO-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-blue.webp"
      },
      {
        "id": "var-tulip-bouquet-candle-white-pch",
        "sku": "RUH-54-FLO-PCH",
        "name": "Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/tulip-bouquet-peach-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 54,
    "createdAt": "2026-12-02T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-56",
    "title": "Daisy Jar Candle",
    "name": "Daisy Jar Candle",
    "slug": "daisy-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Daisy Jar Candle is hand-poured in a clear glass votive jar with sunny yellow soy wax topped by a sculpted white-and-yellow daisy bloom. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-56-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles",
      "Daisy"
    ],
    "weightInGrams": 300,
    "dimensions": "3.0 x 3.0 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-daisy-jar-candle-1",
        "url": "/images/daisy-jar-candle.webp",
        "altText": "Daisy Jar Candle - Clear Glass Jar with Yellow Soy Wax & White Daisy Flower",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-daisy-jar-candle-std",
        "sku": "RUH-56-GLA-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/daisy-jar-candle.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 56,
    "createdAt": "2026-12-02T16:35:00.000Z"
  },
  {
    "id": "prod-ruh-57",
    "title": "Heart Shape Jar Candle",
    "name": "Heart Shape Jar Candle",
    "slug": "heart-shape-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Heart Shape Jar Candle is hand-poured in a clear glass votive jar with crimson wax hearts suspended at the base beneath a smooth creamy white soy wax layer. Features a clean-burning lead-free cotton wick that casts a warm, romantic radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-57-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles",
      "Heart"
    ],
    "weightInGrams": 300,
    "dimensions": "3.0 x 3.0 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-heart-shape-jar-candle-1",
        "url": "/images/heart-shape-jar-candle.webp",
        "altText": "Heart Shape Jar Candle - Clear Glass Jar with Red Hearts & Creamy Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-heart-shape-jar-candle-std",
        "sku": "RUH-57-GLA-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/heart-shape-jar-candle.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 57,
    "createdAt": "2026-12-02T16:45:00.000Z"
  },
  {
    "id": "prod-ruh-58",
    "title": "Daisy Flower Concrete Jar Candle",
    "name": "Daisy Flower Concrete Jar Candle",
    "slug": "daisy-flower-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Daisy Flower Concrete Jar Candle is hand-poured in a fluted white concrete vessel topped with a sculpted daisy blossom in pastel pink, lavender, or sky blue wax. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-58-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Concrete Jar Candles",
      "Daisy"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 2.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-daisy-flower-concrete-jar-1",
        "url": "/images/concrete/daisy-jar-yellow-center.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Yellow Center & White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-flower-concrete-jar-2",
        "url": "/images/concrete/daisy-jar-sunflower.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Bright Sunflower Yellow",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-flower-concrete-jar-3",
        "url": "/images/concrete/daisy-jar-pink-center.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Pink Center & White",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-flower-concrete-jar-4",
        "url": "/images/concrete/daisy-jar-coral-center.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Coral Peach Center",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-daisy-flower-concrete-jar-5",
        "url": "/images/concrete/daisy-jar-butter-center.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Butter Yellow Center",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-daisy-flower-concrete-jar-6",
        "url": "/images/concrete/daisy-jar-blush-pink.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Soft Blush Pink Daisy",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/concrete/daisy-jar-sunflower.webp",
      "/images/concrete/daisy-jar-pink-center.webp",
      "/images/concrete/daisy-jar-coral-center.webp",
      "/images/concrete/daisy-jar-butter-center.webp",
      "/images/concrete/daisy-jar-blush-pink.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-flower-concrete-jar-ylw",
        "sku": "RUH-58-CON-YLW",
        "name": "Yellow Center & White",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-yellow-center.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-sun",
        "sku": "RUH-58-CON-SUN",
        "name": "Bright Sunflower Yellow",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-sunflower.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-pnk",
        "sku": "RUH-58-CON-PNK",
        "name": "Pink Center & White",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-pink-center.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-crl",
        "sku": "RUH-58-CON-CRL",
        "name": "Coral Peach Center",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-coral-center.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-btr",
        "sku": "RUH-58-CON-BTR",
        "name": "Butter Yellow Center",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-butter-center.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-bls",
        "sku": "RUH-58-CON-BLS",
        "name": "Soft Blush Pink Daisy",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/daisy-jar-blush-pink.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 58,
    "createdAt": "2026-12-02T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-60",
    "title": "Velvet Rose Glow Scented Candles",
    "name": "Velvet Rose Glow Scented Candles",
    "slug": "velvet-rose-glow-scented-candles",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Velvet Rose Glow Scented Candles (Set of 2) pair rich crimson wax with a creamy ivory soy top accented by a sculpted red rose motif and delicate gold shimmer. Features clean-burning lead-free cotton wicks.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-60-GLA",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Glass Jar Candles",
      "Velvet Rose"
    ],
    "weightInGrams": 450,
    "dimensions": "3.0 x 3.0 x 3.2 inches (each)",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-velvet-rose-glow-scented-candles-1",
        "url": "/images/velvet-rose-glow-scented-candles.webp",
        "altText": "Velvet Rose Glow Scented Candles - Layered Crimson & Ivory Glass Jars",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-velvet-rose-glow-scented-candles-std",
        "sku": "RUH-60-GLA-STD",
        "name": "Set of 2",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/velvet-rose-glow-scented-candles.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 60,
    "createdAt": "2026-12-02T17:30:00.000Z"
  },
  {
    "id": "prod-ruh-62",
    "title": "Couple Decor Wax Candle",
    "name": "Couple Decor Wax Candle",
    "slug": "couple-decor-wax-candle",
    "subtitle": "Home Decor · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Couple Decor Wax Candle is a minimalist sculptural embracing couple figure hand-poured using 100% pure soy wax. Available in Ivory White, Blush Pink, Sage Green, and Terracotta color finishes with a clean-burning lead-free cotton wick.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe marble or ceramic tray before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-62-DEC",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Home Decor",
      "Couple Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.0 x 2.5 x 5.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-8",
    "categoryName": "Home Decor",
    "categorySlug": "home-decor",
    "images": [
      {
        "id": "img-couple-decor-wax-candle-1",
        "url": "/images/couple-decor-wax-candle-ivory.webp",
        "altText": "Couple Decor Wax Candle - Ivory White Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-couple-decor-wax-candle-2",
        "url": "/images/couple-decor-wax-candle-pink.webp",
        "altText": "Couple Decor Wax Candle - Blush Pink Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-couple-decor-wax-candle-3",
        "url": "/images/couple-decor-wax-candle-sage.webp",
        "altText": "Couple Decor Wax Candle - Sage Green Edition",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-couple-decor-wax-candle-4",
        "url": "/images/couple-decor-wax-candle-terracotta.webp",
        "altText": "Couple Decor Wax Candle - Terracotta Edition",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-couple-decor-wax-candle-5",
        "url": "/images/floral/couple-lit.webp",
        "altText": "Couple Decor Wax Candle - Lit Ambient View",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-couple-decor-wax-candle-floral-1",
        "url": "/images/floral/couple-pink.webp",
        "altText": "Couple Decor Wax Candle - Blush Pink Silk",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-couple-decor-wax-candle-floral-2",
        "url": "/images/floral/couple-red.webp",
        "altText": "Couple Decor Wax Candle - Deep Red Silk",
        "isPrimary": false,
        "sortOrder": 7
      },
      {
        "id": "img-couple-decor-wax-candle-8",
        "url": "/images/floral/couple-red-lit.webp",
        "altText": "Couple Decor Wax Candle - Lit Deep Red",
        "isPrimary": false,
        "sortOrder": 8
      }
    ],
    "gallery": [
      "/images/couple-decor-wax-candle-pink.webp",
      "/images/couple-decor-wax-candle-sage.webp",
      "/images/couple-decor-wax-candle-terracotta.webp",
      "/images/floral/couple-lit.webp",
      "/images/floral/couple-pink.webp",
      "/images/floral/couple-red.webp",
      "/images/floral/couple-red-lit.webp"
    ],
    "variants": [
      {
        "id": "var-couple-decor-wax-candle-ivory",
        "sku": "RUH-62-DEC-IVR",
        "name": "Ivory White",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/couple-decor-wax-candle-ivory.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-pink",
        "sku": "RUH-62-DEC-PNK",
        "name": "Blush Pink",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/couple-decor-wax-candle-pink.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-sage",
        "sku": "RUH-62-DEC-SAG",
        "name": "Sage Green",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/couple-decor-wax-candle-sage.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-terracotta",
        "sku": "RUH-62-DEC-TER",
        "name": "Terracotta",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/couple-decor-wax-candle-terracotta.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-pnks",
        "sku": "RUH-62-DEC-PNKS",
        "name": "Blush Pink Silk",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/floral/couple-pink.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-reds",
        "sku": "RUH-62-DEC-REDS",
        "name": "Deep Red Silk",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/floral/couple-red.webp"
      },
      {
        "id": "var-couple-decor-wax-candle-redl",
        "sku": "RUH-62-DEC-REDL",
        "name": "Lit Deep Red",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/floral/couple-red-lit.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 23,
    "sortOrder": 62,
    "createdAt": "2026-12-02T18:05:00.000Z"
  },
  {
    "id": "prod-ruh-63",
    "title": "Bubble Big Candle",
    "name": "Bubble Big Candle",
    "slug": "bubble-big-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Hand-poured in small batches using 100% pure soy wax, the Bubble Big Candle features a sculptural 3×3×3 bubble cube silhouette that elevates coffee tables, bookshelves, and bedside vignettes. Available in Ivory White and Crimson Red.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-63-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Bubble Candle",
      "Sculptural"
    ],
    "weightInGrams": 220,
    "dimensions": "2.5 x 2.5 x 2.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-bubble-big-candle-1",
        "url": "/images/floral/bubble-big-ivory.webp",
        "altText": "Bubble Big Candle - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-bubble-big-candle-2",
        "url": "/images/floral/bubble-big-red.webp",
        "altText": "Bubble Big Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/floral/bubble-big-red.webp"
    ],
    "variants": [
      {
        "id": "var-bubble-big-candle-ivr",
        "sku": "RUH-63-FLO-IVR",
        "name": "Ivory White",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/bubble-big-ivory.webp"
      },
      {
        "id": "var-bubble-big-candle-red",
        "sku": "RUH-63-FLO-RED",
        "name": "Crimson Red",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/bubble-big-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 63,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-64",
    "title": "Daisy Floating Candles (Set of 6)",
    "name": "Daisy Floating Candles (Set of 6)",
    "slug": "daisy-floating-candles-set-of-6",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Delicate hand-poured soy wax daisy blossoms crafted to float effortlessly in water bowls, glass centerpieces, and festive urli arrangements. Set of 6 assorted joyful colors packed neatly in a gift-ready box.",
    "burnTime": "12-18 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-64-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Daisy",
      "Floating Candle",
      "Set of 6"
    ],
    "weightInGrams": 180,
    "dimensions": "1.8 x 1.8 x 0.9 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-daisy-floating-candles-set-of-6-1",
        "url": "/images/floral/daisy-floating-bowl.webp",
        "altText": "Daisy Floating Candles (Set of 6) - Floating Bowl View (Set of 6)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-floating-candles-set-of-6-2",
        "url": "/images/floral/daisy-floating-boxed.webp",
        "altText": "Daisy Floating Candles (Set of 6) - Gift Boxed (Set of 6)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-floating-candles-set-of-6-3",
        "url": "/images/floral/daisy-floating-table.webp",
        "altText": "Daisy Floating Candles (Set of 6) - Table Bowl View",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-floating-candles-set-of-6-4",
        "url": "/images/floral/daisy-floating-lit.webp",
        "altText": "Daisy Floating Candles (Set of 6) - Lit Evening Bowl",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/floral/daisy-floating-boxed.webp",
      "/images/floral/daisy-floating-table.webp",
      "/images/floral/daisy-floating-lit.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-floating-candles-set-of-6-bwl",
        "sku": "RUH-64-FLO-BWL",
        "name": "Floating Bowl View (Set of 6)",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/daisy-floating-bowl.webp"
      },
      {
        "id": "var-daisy-floating-candles-set-of-6-box",
        "sku": "RUH-64-FLO-BOX",
        "name": "Gift Boxed (Set of 6)",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/daisy-floating-boxed.webp"
      },
      {
        "id": "var-daisy-floating-candles-set-of-6-tbl",
        "sku": "RUH-64-FLO-TBL",
        "name": "Table Bowl View",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/daisy-floating-table.webp"
      },
      {
        "id": "var-daisy-floating-candles-set-of-6-lit",
        "sku": "RUH-64-FLO-LIT",
        "name": "Lit Evening Bowl",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/floral/daisy-floating-lit.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 64,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-65",
    "title": "Heart Candle (Set of 3)",
    "name": "Heart Candle (Set of 3)",
    "slug": "heart-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Artisanal knit-textured heart candles poured in 100% pure soy wax and presented in a crisp keepsake box of three. Choose between our Classic Red, Blush & Ivory set or our Pastel Marigold, Dusty Blue & Sage trio.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-65-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Heart Candle",
      "Set of 3",
      "Gifting"
    ],
    "weightInGrams": 210,
    "dimensions": "2.2 x 2.0 x 1.5 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-heart-candle-set-of-3-1",
        "url": "/images/floral/heart-set3-classic.webp",
        "altText": "Heart Candle (Set of 3) - Classic (Red, Blush & Cream)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-heart-candle-set-of-3-2",
        "url": "/images/floral/heart-set3-pastel.webp",
        "altText": "Heart Candle (Set of 3) - Pastel (Marigold, Blue & Sage)",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/floral/heart-set3-pastel.webp"
    ],
    "variants": [
      {
        "id": "var-heart-candle-set-of-3-cls",
        "sku": "RUH-65-FLO-CLS",
        "name": "Classic (Red, Blush & Cream)",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/floral/heart-set3-classic.webp"
      },
      {
        "id": "var-heart-candle-set-of-3-pst",
        "sku": "RUH-65-FLO-PST",
        "name": "Pastel (Marigold, Blue & Sage)",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/floral/heart-set3-pastel.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 65,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-66",
    "title": "Heart Rose Candle (Set of 3)",
    "name": "Heart Rose Candle (Set of 3)",
    "slug": "heart-rose-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Intricately sculpted heart-shaped rose bouquet candles hand-poured with pure botanical soy wax. Packaged as a curated set of three in your choice of Bubblegum Pink, Deep Red, Cobalt Blue, Sunny Yellow, or Pastel Tray Trio.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-66-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Heart Rose",
      "Set of 3",
      "Romantic"
    ],
    "weightInGrams": 240,
    "dimensions": "2.4 x 2.4 x 1.6 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-heart-rose-candle-set-of-3-1",
        "url": "/images/floral/heart-rose-set3-pink.webp",
        "altText": "Heart Rose Candle (Set of 3) - Bubblegum Pink (Set of 3)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-heart-rose-candle-set-of-3-2",
        "url": "/images/floral/heart-rose-set3-red.webp",
        "altText": "Heart Rose Candle (Set of 3) - Deep Red (Set of 3)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-heart-rose-candle-set-of-3-3",
        "url": "/images/floral/heart-rose-set3-blue.webp",
        "altText": "Heart Rose Candle (Set of 3) - Cobalt Blue (Set of 3)",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-heart-rose-candle-set-of-3-4",
        "url": "/images/floral/heart-rose-set3-yellow.webp",
        "altText": "Heart Rose Candle (Set of 3) - Sunny Yellow (Set of 3)",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-heart-rose-candle-set-of-3-5",
        "url": "/images/floral/heart-rose-set3-tray.webp",
        "altText": "Heart Rose Candle (Set of 3) - Pastel Ivory, Dusty Rose & Magenta Trio",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/floral/heart-rose-set3-red.webp",
      "/images/floral/heart-rose-set3-blue.webp",
      "/images/floral/heart-rose-set3-yellow.webp",
      "/images/floral/heart-rose-set3-tray.webp"
    ],
    "variants": [
      {
        "id": "var-heart-rose-candle-set-of-3-pnk",
        "sku": "RUH-66-FLO-PNK",
        "name": "Bubblegum Pink (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set3-pink.webp"
      },
      {
        "id": "var-heart-rose-candle-set-of-3-red",
        "sku": "RUH-66-FLO-RED",
        "name": "Deep Red (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set3-red.webp"
      },
      {
        "id": "var-heart-rose-candle-set-of-3-blu",
        "sku": "RUH-66-FLO-BLU",
        "name": "Cobalt Blue (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set3-blue.webp"
      },
      {
        "id": "var-heart-rose-candle-set-of-3-ylw",
        "sku": "RUH-66-FLO-YLW",
        "name": "Sunny Yellow (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set3-yellow.webp"
      },
      {
        "id": "var-heart-rose-candle-set-of-3-try",
        "sku": "RUH-66-FLO-TRY",
        "name": "Pastel Ivory, Dusty Rose & Magenta Trio",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set3-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 66,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-67",
    "title": "Heart Rose Candles (Set of 4)",
    "name": "Heart Rose Candles (Set of 4)",
    "slug": "heart-rose-candles-set-of-4",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "A romantic keepsake box of four sculpted heart-rose candles (two Soft Blush Pink and two Creamy Ivory White) hand-poured in 100% natural soy wax with clean-burning cotton wicks.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-67-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Heart Rose",
      "Set of 4",
      "Gift Box"
    ],
    "weightInGrams": 300,
    "dimensions": "2.4 x 2.4 x 1.6 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-heart-rose-candles-set-of-4-1",
        "url": "/images/floral/heart-rose-set4.webp",
        "altText": "Heart Rose Candles (Set of 4) - Soft Pink & Ivory White (Set of 4)",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-heart-rose-candles-set-of-4-pnki",
        "sku": "RUH-67-FLO-PNKI",
        "name": "Soft Pink & Ivory White (Set of 4)",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/heart-rose-set4.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 67,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-68",
    "title": "Lotus Candle (Set of 3)",
    "name": "Lotus Candle (Set of 3)",
    "slug": "lotus-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Layered multi-petal lotus bloom candles crafted in pure soy wax, radiating calm serenity and warm glow for table centerpieces, meditation corners, and festive decor.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-68-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Lotus Candle",
      "Set of 3"
    ],
    "weightInGrams": 240,
    "dimensions": "2.8 x 2.8 x 1.8 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-lotus-candle-set-of-3-1",
        "url": "/images/floral/lotus-set3-yellow.webp",
        "altText": "Lotus Candle (Set of 3) - Sunny Yellow (Set of 3)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-lotus-candle-set-of-3-2",
        "url": "/images/floral/lotus-set3-blue.webp",
        "altText": "Lotus Candle (Set of 3) - Cobalt Blue (Set of 3)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-lotus-candle-set-of-3-3",
        "url": "/images/floral/lotus-set3-pink.webp",
        "altText": "Lotus Candle (Set of 3) - Hot Pink (Set of 3)",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-lotus-candle-set-of-3-trio",
        "url": "/images/floral/lotus-set3-trio.webp",
        "altText": "Lotus Candle (Set of 3) - All Colors Collection",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/floral/lotus-set3-blue.webp",
      "/images/floral/lotus-set3-pink.webp",
      "/images/floral/lotus-set3-trio.webp"
    ],
    "variants": [
      {
        "id": "var-lotus-candle-set-of-3-ylw",
        "sku": "RUH-68-FLO-YLW",
        "name": "Sunny Yellow (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/lotus-set3-yellow.webp"
      },
      {
        "id": "var-lotus-candle-set-of-3-blu",
        "sku": "RUH-68-FLO-BLU",
        "name": "Cobalt Blue (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/lotus-set3-blue.webp"
      },
      {
        "id": "var-lotus-candle-set-of-3-pnk",
        "sku": "RUH-68-FLO-PNK",
        "name": "Hot Pink (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/lotus-set3-pink.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 68,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-69",
    "title": "Rose Candle (Set of 3)",
    "name": "Rose Candle (Set of 3)",
    "slug": "rose-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Full-petal sculpted rose blossom candles hand-poured with 100% pure soy wax. Choose our Classic Red, Pink & Yellow trio, All-Red, All-Yellow, or Vibrant Purple, Coral & Yellow edition.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-69-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Rose Candle",
      "Set of 3"
    ],
    "weightInGrams": 240,
    "dimensions": "2.5 x 2.5 x 2.0 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-rose-candle-set-of-3-1",
        "url": "/images/floral/rose-set3-classic-trio.webp",
        "altText": "Rose Candle (Set of 3) - Classic Trio (Red, Pink & Yellow)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-rose-candle-set-of-3-2",
        "url": "/images/floral/rose-set3-red.webp",
        "altText": "Rose Candle (Set of 3) - Crimson Red (Set of 3)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-rose-candle-set-of-3-3",
        "url": "/images/floral/rose-set3-yellow.webp",
        "altText": "Rose Candle (Set of 3) - Sunny Yellow (Set of 3)",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-rose-candle-set-of-3-4",
        "url": "/images/floral/rose-set3-vibrant-trio.webp",
        "altText": "Rose Candle (Set of 3) - Vibrant Trio (Purple, Coral & Yellow)",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-rose-candle-set-of-3-day2-1",
        "url": "/images/floral/rose-set3-giftbox-pink-ivory.webp",
        "altText": "Rose Candle (Set of 3) - Gift Boxed (Pink & Ivory Trio)",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/floral/rose-set3-red.webp",
      "/images/floral/rose-set3-yellow.webp",
      "/images/floral/rose-set3-vibrant-trio.webp",
      "/images/floral/rose-set3-giftbox-pink-ivory.webp"
    ],
    "variants": [
      {
        "id": "var-rose-candle-set-of-3-cls",
        "sku": "RUH-69-FLO-CLS",
        "name": "Classic Trio (Red, Pink & Yellow)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/rose-set3-classic-trio.webp"
      },
      {
        "id": "var-rose-candle-set-of-3-red",
        "sku": "RUH-69-FLO-RED",
        "name": "Crimson Red (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/rose-set3-red.webp"
      },
      {
        "id": "var-rose-candle-set-of-3-ylw",
        "sku": "RUH-69-FLO-YLW",
        "name": "Sunny Yellow (Set of 3)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/rose-set3-yellow.webp"
      },
      {
        "id": "var-rose-candle-set-of-3-vbr",
        "sku": "RUH-69-FLO-VBR",
        "name": "Vibrant Trio (Purple, Coral & Yellow)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/rose-set3-vibrant-trio.webp"
      },
      {
        "id": "var-rose-candle-set-of-3-box",
        "sku": "RUH-69-FLO-BOX",
        "name": "Gift Boxed (Pink & Ivory Trio)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/rose-set3-giftbox-pink-ivory.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 69,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-71",
    "title": "Seashell Candle (Set of 2)",
    "name": "Seashell Candle (Set of 2)",
    "slug": "seashell-candle-set-of-2",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "A harmonious duo of ribbed seashell soy wax candles paired in complementary pastel and vibrant hues. Available in Red & Blush Pink or Lilac Lavender & Butter Yellow.",
    "burnTime": "25-35 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-71-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Seashell",
      "Set of 2"
    ],
    "weightInGrams": 320,
    "dimensions": "3.2 x 2.8 x 2.4 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-seashell-candle-set-of-2-1",
        "url": "/images/floral/seashell-set2-red-pink.webp",
        "altText": "Seashell Candle (Set of 2) - Red & Blush Pink (Set of 2)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-seashell-candle-set-of-2-2",
        "url": "/images/floral/seashell-set2-lilac-yellow.webp",
        "altText": "Seashell Candle (Set of 2) - Lilac & Butter Yellow (Set of 2)",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/floral/seashell-set2-lilac-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-seashell-candle-set-of-2-rpk",
        "sku": "RUH-71-FLO-RPK",
        "name": "Red & Blush Pink (Set of 2)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/seashell-set2-red-pink.webp"
      },
      {
        "id": "var-seashell-candle-set-of-2-lyl",
        "sku": "RUH-71-FLO-LYL",
        "name": "Lilac & Butter Yellow (Set of 2)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/seashell-set2-lilac-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 71,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-72",
    "title": "Teddy Rose Candle",
    "name": "Teddy Rose Candle",
    "slug": "teddy-rose-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Adorable keepsake teddy bear sculpted entirely from miniature soy wax roses, cradling a heart. A charming gift for birthdays, anniversaries, and Valentine's celebrations.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-72-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Teddy Candle",
      "Rose Bear",
      "Gifting"
    ],
    "weightInGrams": 260,
    "dimensions": "3.2 x 3.0 x 4.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-teddy-rose-candle-1",
        "url": "/images/floral/teddy-pink.webp",
        "altText": "Teddy Rose Candle - Hot Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-teddy-rose-candle-day2-1",
        "url": "/images/floral/teddy-blush-pink.webp",
        "altText": "Teddy Rose Candle - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-teddy-rose-candle-day2-2",
        "url": "/images/floral/teddy-ivory.webp",
        "altText": "Teddy Rose Candle - Ivory White",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-teddy-rose-candle-day2-3",
        "url": "/images/floral/teddy-red.webp",
        "altText": "Teddy Rose Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/floral/teddy-blush-pink.webp",
      "/images/floral/teddy-ivory.webp",
      "/images/floral/teddy-red.webp"
    ],
    "variants": [
      {
        "id": "var-teddy-rose-candle-pnk",
        "sku": "RUH-72-FLO-PNK",
        "name": "Hot Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/teddy-pink.webp"
      },
      {
        "id": "var-teddy-rose-candle-bpk",
        "sku": "RUH-72-FLO-BPK",
        "name": "Blush Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/teddy-blush-pink.webp"
      },
      {
        "id": "var-teddy-rose-candle-ivr",
        "sku": "RUH-72-FLO-IVR",
        "name": "Ivory White",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/teddy-ivory.webp"
      },
      {
        "id": "var-teddy-rose-candle-red",
        "sku": "RUH-72-FLO-RED",
        "name": "Crimson Red",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/teddy-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 72,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-73",
    "title": "Twisted Swirl Candle",
    "name": "Twisted Swirl Candle",
    "slug": "twisted-swirl-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Modern architectural ribbed swirl pillar candle hand-poured in 100% natural soy wax. Designed as a statement accent in Butter Yellow, Blush Pink, Pastel Lilac, Deep Purple, or Sky Blue.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-73-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Swirl Pillar",
      "Ribbed Candle"
    ],
    "weightInGrams": 230,
    "dimensions": "2.8 x 2.8 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-twisted-swirl-candle-1",
        "url": "/images/floral/twisted-swirl-yellow.webp",
        "altText": "Twisted Swirl Candle - Butter Yellow",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-twisted-swirl-candle-2",
        "url": "/images/floral/twisted-swirl-pink.webp",
        "altText": "Twisted Swirl Candle - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-twisted-swirl-candle-3",
        "url": "/images/floral/twisted-swirl-lilac.webp",
        "altText": "Twisted Swirl Candle - Pastel Lilac",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-twisted-swirl-candle-4",
        "url": "/images/floral/twisted-swirl-purple.webp",
        "altText": "Twisted Swirl Candle - Deep Royal Purple",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-twisted-swirl-candle-5",
        "url": "/images/floral/twisted-swirl-blue.webp",
        "altText": "Twisted Swirl Candle - Sky Blue",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-twisted-swirl-candle-extra-1",
        "url": "/images/floral/twisted-swirl-grid.webp",
        "altText": "Twisted Swirl Candle - 6 Color Palette",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-twisted-swirl-candle-new-1",
        "url": "/images/floral/twisted-swirl-ivory.webp",
        "altText": "Twisted Swirl Candle - Ivory White",
        "isPrimary": false,
        "sortOrder": 7
      },
      {
        "id": "img-twisted-swirl-candle-new-2",
        "url": "/images/floral/twisted-swirl-red.webp",
        "altText": "Twisted Swirl Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 8
      },
      {
        "id": "img-twisted-swirl-candle-new-3",
        "url": "/images/floral/twisted-swirl-sage.webp",
        "altText": "Twisted Swirl Candle - Sage Green",
        "isPrimary": false,
        "sortOrder": 9
      },
      {
        "id": "img-twisted-swirl-candle-new-4",
        "url": "/images/floral/twisted-swirl-terracotta.webp",
        "altText": "Twisted Swirl Candle - Terracotta Peach",
        "isPrimary": false,
        "sortOrder": 10
      }
    ],
    "gallery": [
      "/images/floral/twisted-swirl-pink.webp",
      "/images/floral/twisted-swirl-lilac.webp",
      "/images/floral/twisted-swirl-purple.webp",
      "/images/floral/twisted-swirl-blue.webp",
      "/images/floral/twisted-swirl-grid.webp",
      "/images/floral/twisted-swirl-ivory.webp",
      "/images/floral/twisted-swirl-red.webp",
      "/images/floral/twisted-swirl-sage.webp",
      "/images/floral/twisted-swirl-terracotta.webp"
    ],
    "variants": [
      {
        "id": "var-twisted-swirl-candle-ylw",
        "sku": "RUH-73-FLO-YLW",
        "name": "Butter Yellow",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-yellow.webp"
      },
      {
        "id": "var-twisted-swirl-candle-pnk",
        "sku": "RUH-73-FLO-PNK",
        "name": "Blush Pink",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-pink.webp"
      },
      {
        "id": "var-twisted-swirl-candle-llc",
        "sku": "RUH-73-FLO-LLC",
        "name": "Pastel Lilac",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-lilac.webp"
      },
      {
        "id": "var-twisted-swirl-candle-prp",
        "sku": "RUH-73-FLO-PRP",
        "name": "Deep Royal Purple",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-purple.webp"
      },
      {
        "id": "var-twisted-swirl-candle-blu",
        "sku": "RUH-73-FLO-BLU",
        "name": "Sky Blue",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-blue.webp"
      },
      {
        "id": "var-twisted-swirl-candle-ivr",
        "sku": "RUH-73-FLO-IVR",
        "name": "Ivory White",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-ivory.webp"
      },
      {
        "id": "var-twisted-swirl-candle-red",
        "sku": "RUH-73-FLO-RED",
        "name": "Crimson Red",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-red.webp"
      },
      {
        "id": "var-twisted-swirl-candle-sge",
        "sku": "RUH-73-FLO-SGE",
        "name": "Sage Green",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-sage.webp"
      },
      {
        "id": "var-twisted-swirl-candle-ter",
        "sku": "RUH-73-FLO-TER",
        "name": "Terracotta Peach",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/twisted-swirl-terracotta.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 73,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-74",
    "title": "Valentine's Day Rose Ball Candle (Set of 3)",
    "name": "Valentine's Day Rose Ball Candle (Set of 3)",
    "slug": "valentines-day-rose-ball-candle-set-of-3",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Three richly detailed spherical rose-bouquet candles poured in pure botanical soy wax. Available in three curated color trios for romantic gifting and festive table styling.",
    "burnTime": "25-40 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-74-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Rose Ball",
      "Set of 3",
      "Gifting"
    ],
    "weightInGrams": 270,
    "dimensions": "2.6 x 2.6 x 2.6 inches each",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-valentines-day-rose-ball-candle-set-of-3-1",
        "url": "/images/floral/valentines-set3-red-pink-white.webp",
        "altText": "Valentine's Day Rose Ball Candle (Set of 3) - Red, Blush Pink & Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-valentines-day-rose-ball-candle-set-of-3-2",
        "url": "/images/floral/valentines-set3-green-coral-lavender.webp",
        "altText": "Valentine's Day Rose Ball Candle (Set of 3) - Forest Green, Coral & Lavender",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-valentines-day-rose-ball-candle-set-of-3-3",
        "url": "/images/floral/valentines-set3-yellow-purple-blue.webp",
        "altText": "Valentine's Day Rose Ball Candle (Set of 3) - Marigold Yellow, Purple & Aqua",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/floral/valentines-set3-green-coral-lavender.webp",
      "/images/floral/valentines-set3-yellow-purple-blue.webp"
    ],
    "variants": [
      {
        "id": "var-valentines-day-rose-ball-candle-set-of-3-rpw",
        "sku": "RUH-74-FLO-RPW",
        "name": "Red, Blush Pink & Ivory White",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/valentines-set3-red-pink-white.webp"
      },
      {
        "id": "var-valentines-day-rose-ball-candle-set-of-3-gcl",
        "sku": "RUH-74-FLO-GCL",
        "name": "Forest Green, Coral & Lavender",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/valentines-set3-green-coral-lavender.webp"
      },
      {
        "id": "var-valentines-day-rose-ball-candle-set-of-3-ypb",
        "sku": "RUH-74-FLO-YPB",
        "name": "Marigold Yellow, Purple & Aqua",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/valentines-set3-yellow-purple-blue.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 74,
    "createdAt": "2026-12-10T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-75",
    "title": "Korean Finger Heart Candle",
    "name": "Korean Finger Heart Candle",
    "slug": "korean-finger-heart-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Sculpted artisanal Korean finger-heart hand candle poured with 100% pure natural soy wax. A modern romantic keepsake for gifting, anniversaries, and aesthetic bedside decor, available in Ivory White, Blush Pink, Butter Yellow, and Crimson Red.",
    "burnTime": "25-35 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe marble or ceramic tray before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-75-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Korean Heart",
      "Gifting"
    ],
    "weightInGrams": 220,
    "dimensions": "2.8 x 2.5 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-korean-finger-heart-candle-1",
        "url": "/images/floral/korean-heart-ivory.webp",
        "altText": "Korean Finger Heart Candle - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-korean-finger-heart-candle-2",
        "url": "/images/floral/korean-heart-pink.webp",
        "altText": "Korean Finger Heart Candle - Blush Pink (Lit)",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-korean-finger-heart-candle-3",
        "url": "/images/floral/korean-heart-yellow.webp",
        "altText": "Korean Finger Heart Candle - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-korean-finger-heart-candle-4",
        "url": "/images/floral/korean-heart-red.webp",
        "altText": "Korean Finger Heart Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/floral/korean-heart-pink.webp",
      "/images/floral/korean-heart-yellow.webp",
      "/images/floral/korean-heart-red.webp"
    ],
    "variants": [
      {
        "id": "var-korean-finger-heart-candle-ivr",
        "sku": "RUH-75-FLO-IVR",
        "name": "Ivory White",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/korean-heart-ivory.webp"
      },
      {
        "id": "var-korean-finger-heart-candle-pnk",
        "sku": "RUH-75-FLO-PNK",
        "name": "Blush Pink (Lit)",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/korean-heart-pink.webp"
      },
      {
        "id": "var-korean-finger-heart-candle-ylw",
        "sku": "RUH-75-FLO-YLW",
        "name": "Butter Yellow",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/korean-heart-yellow.webp"
      },
      {
        "id": "var-korean-finger-heart-candle-red",
        "sku": "RUH-75-FLO-RED",
        "name": "Crimson Red",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/floral/korean-heart-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "sortOrder": 75,
    "createdAt": "2026-12-14T15:20:00.000Z"
  },
  {
    "id": "prod-ruh-76",
    "title": "Concrete Vase, Tulip & Lotus Candle Tray Set",
    "name": "Concrete Vase, Tulip & Lotus Candle Tray Set",
    "slug": "concrete-vase-tulip-and-lotus-candle-tray-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "A signature luxury gift tray featuring a ribbed white concrete vase styled with ribbon bow, pampas plumes, three sculpted tulip candles, and a matching lotus concrete candle bowl. Ideal for anniversaries, housewarmings, and festive gifting.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 899,
    "salePrice": 899,
    "baseMrp": 899,
    "price": 899,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-76-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-concrete-vase-tulip-and-lotus-candle-tray-set-1",
        "url": "/images/hampers/vase-tulip-lotus-red.webp",
        "altText": "Concrete Vase, Tulip & Lotus Candle Tray Set - Crimson Red Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-concrete-vase-tulip-and-lotus-candle-tray-set-2",
        "url": "/images/hampers/vase-tulip-lotus-pink-yellow.webp",
        "altText": "Concrete Vase, Tulip & Lotus Candle Tray Set - Blush Pink & Butter Yellow",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/vase-tulip-lotus-pink-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-concrete-vase-tulip-and-lotus-candle-tray-set-red",
        "sku": "RUH-76-HMP-RED",
        "name": "Crimson Red Edition",
        "price": 899,
        "mrp": 899,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-tulip-lotus-red.webp"
      },
      {
        "id": "var-concrete-vase-tulip-and-lotus-candle-tray-set-pnk",
        "sku": "RUH-76-HMP-PNK",
        "name": "Blush Pink & Butter Yellow",
        "price": 899,
        "mrp": 899,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-tulip-lotus-pink-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 76,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-77",
    "title": "Ribbed Vase & Peony Candle Gift Set",
    "name": "Ribbed Vase & Peony Candle Gift Set",
    "slug": "ribbed-vase-and-peony-candle-gift-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Handcrafted oval concrete tray paired with a fluted matte concrete vase, dried botanical stems, and a richly layered 100% soy wax peony flower candle. Packed neatly in a gift-ready box.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 799,
    "salePrice": 799,
    "baseMrp": 799,
    "price": 799,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-77-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-ribbed-vase-and-peony-candle-gift-set-1",
        "url": "/images/hampers/vase-peony-pink.webp",
        "altText": "Ribbed Vase & Peony Candle Gift Set - Blush Pink Peony",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-ribbed-vase-and-peony-candle-gift-set-2",
        "url": "/images/hampers/vase-peony-red.webp",
        "altText": "Ribbed Vase & Peony Candle Gift Set - Crimson Red Peony",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-ribbed-vase-and-peony-candle-gift-set-extra-1",
        "url": "/images/hampers/vase-peony-boxed.webp",
        "altText": "Ribbed Vase & Peony Candle Gift Set - Gift Box Packaging",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/hampers/vase-peony-red.webp",
      "/images/hampers/vase-peony-boxed.webp"
    ],
    "variants": [
      {
        "id": "var-ribbed-vase-and-peony-candle-gift-set-pnk",
        "sku": "RUH-77-HMP-PNK",
        "name": "Blush Pink Peony",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-peony-pink.webp"
      },
      {
        "id": "var-ribbed-vase-and-peony-candle-gift-set-red",
        "sku": "RUH-77-HMP-RED",
        "name": "Crimson Red Peony",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-peony-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 77,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-78",
    "title": "Ribbed Vase & Ribbed Jar Candle Tray Set",
    "name": "Ribbed Vase & Ribbed Jar Candle Tray Set",
    "slug": "ribbed-vase-and-ribbed-jar-candle-tray-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Minimalist coordinated concrete home decor hamper comprising an oval trinket tray, fluted concrete vase with dried botanicals, and a matching ribbed concrete soy wax jar candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 849,
    "salePrice": 849,
    "baseMrp": 849,
    "price": 849,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-78-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-ribbed-vase-and-ribbed-jar-candle-tray-set-1",
        "url": "/images/hampers/vase-ribbed-candle-pink.webp",
        "altText": "Ribbed Vase & Ribbed Jar Candle Tray Set - Blush Pink Marble (With Dried Roses)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-ribbed-vase-and-ribbed-jar-candle-tray-set-2",
        "url": "/images/hampers/vase-ribbed-candle-white.webp",
        "altText": "Ribbed Vase & Ribbed Jar Candle Tray Set - Minimalist Ivory White",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/vase-ribbed-candle-white.webp"
    ],
    "variants": [
      {
        "id": "var-ribbed-vase-and-ribbed-jar-candle-tray-set-pnk",
        "sku": "RUH-78-HMP-PNK",
        "name": "Blush Pink Marble (With Dried Roses)",
        "price": 849,
        "mrp": 849,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-ribbed-candle-pink.webp"
      },
      {
        "id": "var-ribbed-vase-and-ribbed-jar-candle-tray-set-wht",
        "sku": "RUH-78-HMP-WHT",
        "name": "Minimalist Ivory White",
        "price": 849,
        "mrp": 849,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-ribbed-candle-white.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 78,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-79",
    "title": "Concrete Couple & Ribbed Candle Tray Set",
    "name": "Concrete Couple & Ribbed Candle Tray Set",
    "slug": "concrete-couple-and-ribbed-candle-tray-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Romantic marbled oval concrete tray set featuring our sculptural embracing couple figure alongside a fluted white soy wax candle topped with dried rose petals.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 799,
    "salePrice": 799,
    "baseMrp": 799,
    "price": 799,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-79-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-concrete-couple-and-ribbed-candle-tray-set-1",
        "url": "/images/hampers/concrete-couple-ribbed-set.webp",
        "altText": "Concrete Couple & Ribbed Candle Tray Set - Marble Tray & Ivory Couple Set",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-couple-and-ribbed-candle-tray-set-std",
        "sku": "RUH-79-HMP-STD",
        "name": "Marble Tray & Ivory Couple Set",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/concrete-couple-ribbed-set.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 79,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-80",
    "title": "Couple & Dual Peony Gift Box Hamper",
    "name": "Couple & Dual Peony Gift Box Hamper",
    "slug": "couple-and-dual-peony-gift-box-hamper",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Curated keepsake kraft gift box tied with satin ribbon, housing our Ivory Couple Decor Wax Candle and two full-bloom Ivory Peony soy wax candles nestled in crinkle kraft filler.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-80-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-1",
        "url": "/images/hampers/couple-peony-ivory.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-2",
        "url": "/images/hampers/couple-peony-pink.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Blush Rose Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-3",
        "url": "/images/hampers/couple-peony-red.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Crimson Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-4",
        "url": "/images/hampers/couple-peony-yellow.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-5",
        "url": "/images/hampers/couple-peony-orange.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Tangerine Orange",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-couple-and-dual-peony-gift-box-hamper-6",
        "url": "/images/hampers/couple-peony-black.webp",
        "altText": "Couple & Dual Peony Gift Box Hamper - Midnight Black",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/hampers/couple-peony-pink.webp",
      "/images/hampers/couple-peony-red.webp",
      "/images/hampers/couple-peony-yellow.webp",
      "/images/hampers/couple-peony-orange.webp",
      "/images/hampers/couple-peony-black.webp"
    ],
    "variants": [
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-ivr",
        "sku": "RUH-80-HMP-IVR",
        "name": "Ivory White",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-ivory.webp"
      },
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-pnk",
        "sku": "RUH-80-HMP-PNK",
        "name": "Blush Rose Pink",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-pink.webp"
      },
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-red",
        "sku": "RUH-80-HMP-RED",
        "name": "Crimson Red",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-red.webp"
      },
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-ylw",
        "sku": "RUH-80-HMP-YLW",
        "name": "Butter Yellow",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-yellow.webp"
      },
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-org",
        "sku": "RUH-80-HMP-ORG",
        "name": "Tangerine Orange",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-orange.webp"
      },
      {
        "id": "var-couple-and-dual-peony-gift-box-hamper-blk",
        "sku": "RUH-80-HMP-BLK",
        "name": "Midnight Black",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-peony-black.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 80,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-81",
    "title": "Concrete Vase & Seashell Candle Tray Set",
    "name": "Concrete Vase & Seashell Candle Tray Set",
    "slug": "concrete-vase-and-seashell-candle-tray-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Soft coastal-inspired gift tray featuring a fluted white concrete vase adorned with a blush satin ribbon and dried bunny tails, paired with a pastel pink scallop seashell soy candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 749,
    "salePrice": 749,
    "baseMrp": 749,
    "price": 749,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-81-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-concrete-vase-and-seashell-candle-tray-set-1",
        "url": "/images/hampers/concrete-vase-seashell-set.webp",
        "altText": "Concrete Vase & Seashell Candle Tray Set - Blush Pink Seashell & Ribbon Vase",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-vase-and-seashell-candle-tray-set-pnk",
        "sku": "RUH-81-HMP-PNK",
        "name": "Blush Pink Seashell & Ribbon Vase",
        "price": 749,
        "mrp": 749,
        "stock": 20,
        "imageUrl": "/images/hampers/concrete-vase-seashell-set.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 81,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-82",
    "title": "Ribbed Vase & Lotus Candle Diffuser Set",
    "name": "Ribbed Vase & Lotus Candle Diffuser Set",
    "slug": "ribbed-vase-and-lotus-candle-diffuser-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Serene monochrome concrete tray gift hamper combining a fluted concrete reed-diffuser vase and a sculpted white lotus concrete candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 799,
    "salePrice": 799,
    "baseMrp": 799,
    "price": 799,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-82-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-ribbed-vase-and-lotus-candle-diffuser-set-1",
        "url": "/images/hampers/vase-lotus-candle-set-1.webp",
        "altText": "Ribbed Vase & Lotus Candle Diffuser Set - With Eucalyptus Styling",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-ribbed-vase-and-lotus-candle-diffuser-set-2",
        "url": "/images/hampers/vase-lotus-candle-set-2.webp",
        "altText": "Ribbed Vase & Lotus Candle Diffuser Set - With Diffuser Reeds",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/vase-lotus-candle-set-2.webp"
    ],
    "variants": [
      {
        "id": "var-ribbed-vase-and-lotus-candle-diffuser-set-sty",
        "sku": "RUH-82-HMP-STY",
        "name": "With Eucalyptus Styling",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-lotus-candle-set-1.webp"
      },
      {
        "id": "var-ribbed-vase-and-lotus-candle-diffuser-set-dif",
        "sku": "RUH-82-HMP-DIF",
        "name": "With Diffuser Reeds",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-lotus-candle-set-2.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 82,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-83",
    "title": "Ribbed Vase & Couple Concrete Tray Set",
    "name": "Ribbed Vase & Couple Concrete Tray Set",
    "slug": "ribbed-vase-and-couple-concrete-tray-set",
    "subtitle": "Gift Hampers · Handcrafted Concrete & 100% Soy Wax",
    "description": "Elegant white concrete oval tray set pairing our fluted minimalist vase with the embracing couple sculpture—designed for wedding, anniversary, and housewarming gifts.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place tray on a flat heat-safe surface. Wipe concrete vase and tray gently with a dry cloth.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 799,
    "salePrice": 799,
    "baseMrp": 799,
    "price": 799,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-83-HMP",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Home Decor",
      "Concrete Tray Set"
    ],
    "weightInGrams": 650,
    "dimensions": "9.0 x 5.0 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-ribbed-vase-and-couple-concrete-tray-set-1",
        "url": "/images/hampers/vase-couple-concrete-set.webp",
        "altText": "Ribbed Vase & Couple Concrete Tray Set - White Vase & Couple Set",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-ribbed-vase-and-couple-concrete-tray-set-2",
        "url": "/images/hampers/vase-lotus-concrete-jar-1.webp",
        "altText": "Ribbed Vase & Couple Concrete Tray Set - White Vase & Lotus Bowl Set",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-ribbed-vase-and-couple-concrete-tray-set-extra-1",
        "url": "/images/hampers/vase-lotus-concrete-jar-2.webp",
        "altText": "Boxed Concrete Vase & Lotus Set Packaging",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/hampers/vase-lotus-concrete-jar-1.webp",
      "/images/hampers/vase-lotus-concrete-jar-2.webp"
    ],
    "variants": [
      {
        "id": "var-ribbed-vase-and-couple-concrete-tray-set-cpl",
        "sku": "RUH-83-HMP-CPL",
        "name": "White Vase & Couple Set",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-couple-concrete-set.webp"
      },
      {
        "id": "var-ribbed-vase-and-couple-concrete-tray-set-lot",
        "sku": "RUH-83-HMP-LOT",
        "name": "White Vase & Lotus Bowl Set",
        "price": 799,
        "mrp": 799,
        "stock": 20,
        "imageUrl": "/images/hampers/vase-lotus-concrete-jar-1.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 83,
    "createdAt": "2026-12-14T15:40:00.000Z"
  },
  {
    "id": "prod-ruh-84",
    "title": "Purple Blossom Glass Jar Candle",
    "name": "Purple Blossom Glass Jar Candle",
    "slug": "purple-blossom-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Hand-poured into a crystal-clear glass votive jar, the Purple Blossom Glass Jar Candle pairs a creamy ivory soy wax base with intricately sculpted violet hibiscus blooms for a serene botanical glow.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-84-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-purple-blossom-glass-jar-candle-1",
        "url": "/images/glass/purple-blossom-glass-jar.webp",
        "altText": "Purple Blossom Glass Jar Candle - Purple Blossom",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-2",
        "url": "/images/glass/blossom-glass-yellow.webp",
        "altText": "Purple Blossom Glass Jar Candle - Marigold Yellow",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-3",
        "url": "/images/glass/blossom-glass-blue.webp",
        "altText": "Purple Blossom Glass Jar Candle - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-4",
        "url": "/images/glass/blossom-glass-coral.webp",
        "altText": "Purple Blossom Glass Jar Candle - Coral Pink",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-5",
        "url": "/images/glass/blossom-glass-red.webp",
        "altText": "Purple Blossom Glass Jar Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-6",
        "url": "/images/glass/blossom-glass-pink.webp",
        "altText": "Purple Blossom Glass Jar Candle - Blush Pink",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-purple-blossom-glass-jar-candle-7",
        "url": "/images/glass/blossom-glass-orange.webp",
        "altText": "Purple Blossom Glass Jar Candle - Tangerine Orange",
        "isPrimary": false,
        "sortOrder": 7
      }
    ],
    "gallery": [
      "/images/glass/blossom-glass-yellow.webp",
      "/images/glass/blossom-glass-blue.webp",
      "/images/glass/blossom-glass-coral.webp",
      "/images/glass/blossom-glass-red.webp",
      "/images/glass/blossom-glass-pink.webp",
      "/images/glass/blossom-glass-orange.webp"
    ],
    "variants": [
      {
        "id": "var-purple-blossom-glass-jar-candle-prp",
        "sku": "RUH-84-GLS-PRP",
        "name": "Purple Blossom",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/purple-blossom-glass-jar.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-ylw",
        "sku": "RUH-84-GLS-YLW",
        "name": "Marigold Yellow",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-yellow.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-blu",
        "sku": "RUH-84-GLS-BLU",
        "name": "Cobalt Blue",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-blue.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-crl",
        "sku": "RUH-84-GLS-CRL",
        "name": "Coral Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-coral.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-red",
        "sku": "RUH-84-GLS-RED",
        "name": "Crimson Red",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-red.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-pnk",
        "sku": "RUH-84-GLS-PNK",
        "name": "Blush Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-pink.webp"
      },
      {
        "id": "var-purple-blossom-glass-jar-candle-org",
        "sku": "RUH-84-GLS-ORG",
        "name": "Tangerine Orange",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/blossom-glass-orange.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 84,
    "createdAt": "2026-12-14T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-85",
    "title": "Pink Daisy Glass Jar Candle",
    "name": "Pink Daisy Glass Jar Candle",
    "slug": "pink-daisy-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "A charming clear glass jar candle featuring a delicate blush-pink sculpted daisy blossom resting atop smooth creamy soy wax. Clean-burning and ideal for bedside tables and gifting.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-85-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-pink-daisy-glass-jar-candle-1",
        "url": "/images/glass/pink-daisy-glass-jar.webp",
        "altText": "Pink Daisy Glass Jar Candle - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-pink-daisy-glass-jar-candle-2",
        "url": "/images/glass/daisy-glass-yellow.webp",
        "altText": "Pink Daisy Glass Jar Candle - Sunny Yellow",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-pink-daisy-glass-jar-candle-3",
        "url": "/images/glass/daisy-glass-purple.webp",
        "altText": "Pink Daisy Glass Jar Candle - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-pink-daisy-glass-jar-candle-4",
        "url": "/images/glass/daisy-glass-blue.webp",
        "altText": "Pink Daisy Glass Jar Candle - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-pink-daisy-glass-jar-candle-5",
        "url": "/images/glass/daisy-glass-red.webp",
        "altText": "Pink Daisy Glass Jar Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/glass/daisy-glass-yellow.webp",
      "/images/glass/daisy-glass-purple.webp",
      "/images/glass/daisy-glass-blue.webp",
      "/images/glass/daisy-glass-red.webp"
    ],
    "variants": [
      {
        "id": "var-pink-daisy-glass-jar-candle-pnk",
        "sku": "RUH-85-GLS-PNK",
        "name": "Blush Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/pink-daisy-glass-jar.webp"
      },
      {
        "id": "var-pink-daisy-glass-jar-candle-ylw",
        "sku": "RUH-85-GLS-YLW",
        "name": "Sunny Yellow",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/daisy-glass-yellow.webp"
      },
      {
        "id": "var-pink-daisy-glass-jar-candle-prp",
        "sku": "RUH-85-GLS-PRP",
        "name": "Lavender Purple",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/daisy-glass-purple.webp"
      },
      {
        "id": "var-pink-daisy-glass-jar-candle-blu",
        "sku": "RUH-85-GLS-BLU",
        "name": "Cobalt Blue",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/daisy-glass-blue.webp"
      },
      {
        "id": "var-pink-daisy-glass-jar-candle-red",
        "sku": "RUH-85-GLS-RED",
        "name": "Crimson Red",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/daisy-glass-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 85,
    "createdAt": "2026-12-14T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-86",
    "title": "Crimson Heart Layered Gel Glass Jar Candle",
    "name": "Crimson Heart Layered Gel Glass Jar Candle",
    "slug": "crimson-heart-layered-gel-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Dual-layered glass jar candle featuring a luminous ruby-red gel wax base topped with creamy white soy wax and sculpted crimson heart embeds for romantic celebrations.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-86-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-crimson-heart-layered-gel-glass-jar-candle-1",
        "url": "/images/glass/red-heart-gel-glass-jar-marble.webp",
        "altText": "Crimson Heart Layered Gel Glass Jar Candle - Handcrafted Soy Wax Glass Jar Candle",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-crimson-heart-layered-gel-glass-jar-candle-std",
        "sku": "RUH-86-GLS-STD",
        "name": "Standard Glass Jar",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/glass/red-heart-gel-glass-jar-marble.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 86,
    "createdAt": "2026-12-14T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-87",
    "title": "Red Velvet Heart Layered Glass Jar Candle",
    "name": "Red Velvet Heart Layered Glass Jar Candle",
    "slug": "red-velvet-heart-layered-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Artisanal two-tone glass jar candle crafted with a rich crimson base, whipped ivory soy wax layer, fine shimmer, and clustered ruby wax hearts.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-87-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-red-velvet-heart-layered-glass-jar-candle-1",
        "url": "/images/glass/red-heart-layered-glass-jar-satin.webp",
        "altText": "Red Velvet Heart Layered Glass Jar Candle - Handcrafted Soy Wax Glass Jar Candle",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-red-velvet-heart-layered-glass-jar-candle-std",
        "sku": "RUH-87-GLS-STD",
        "name": "Standard Glass Jar",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/glass/red-heart-layered-glass-jar-satin.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 87,
    "createdAt": "2026-12-14T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-88",
    "title": "3.5 Inch Lotus Floral Urli Candle",
    "name": "3.5 Inch Lotus Floral Urli Candle",
    "slug": "3-5-inch-lotus-floral-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted 3.5-inch scalloped metal urli filled with pure soy wax and crowned with a sculpted pink lotus bloom in Teal Green or Mustard Gold.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-88-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 200,
    "dimensions": "3.5 x 3.5 x 1.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5-inch-lotus-floral-urli-candle-1",
        "url": "/images/urli/floral-3-5-teal.webp",
        "altText": "3.5 Inch Lotus Floral Urli Candle - Teal Green Base",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-3-5-inch-lotus-floral-urli-candle-2",
        "url": "/images/urli/floral-3-5-gold.webp",
        "altText": "3.5 Inch Lotus Floral Urli Candle - Mustard Gold Base",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/urli/floral-3-5-gold.webp"
    ],
    "variants": [
      {
        "id": "var-3-5-inch-lotus-floral-urli-candle-tel",
        "sku": "RUH-88-URL-TEL",
        "name": "Teal Green Base",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/floral-3-5-teal.webp"
      },
      {
        "id": "var-3-5-inch-lotus-floral-urli-candle-gld",
        "sku": "RUH-88-URL-GLD",
        "name": "Mustard Gold Base",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/floral-3-5-gold.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 88,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-89",
    "title": "3.5 Inch Triple Rose Urli Candle",
    "name": "3.5 Inch Triple Rose Urli Candle",
    "slug": "3-5-inch-triple-rose-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Compact 3.5-inch golden brass urli overflowing with three hand-poured soy wax roses, lush green leaves, and delicate pearl accents.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-89-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 210,
    "dimensions": "3.5 x 3.5 x 1.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5-inch-triple-rose-urli-candle-1",
        "url": "/images/urli/triple-rose-3-5-crimson.webp",
        "altText": "3.5 Inch Triple Rose Urli Candle - Ivory, Crimson & Rose",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-3-5-inch-triple-rose-urli-candle-2",
        "url": "/images/urli/triple-rose-3-5-magenta.webp",
        "altText": "3.5 Inch Triple Rose Urli Candle - Cream, Magenta & Blush",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-3-5-inch-triple-rose-urli-candle-3",
        "url": "/images/urli/triple-rose-3-5-pink.webp",
        "altText": "3.5 Inch Triple Rose Urli Candle - Ivory, Hot Pink & Berry",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/urli/triple-rose-3-5-magenta.webp",
      "/images/urli/triple-rose-3-5-pink.webp"
    ],
    "variants": [
      {
        "id": "var-3-5-inch-triple-rose-urli-candle-crm",
        "sku": "RUH-89-URL-CRM",
        "name": "Ivory, Crimson & Rose",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/triple-rose-3-5-crimson.webp"
      },
      {
        "id": "var-3-5-inch-triple-rose-urli-candle-mag",
        "sku": "RUH-89-URL-MAG",
        "name": "Cream, Magenta & Blush",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/triple-rose-3-5-magenta.webp"
      },
      {
        "id": "var-3-5-inch-triple-rose-urli-candle-pnk",
        "sku": "RUH-89-URL-PNK",
        "name": "Ivory, Hot Pink & Berry",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/triple-rose-3-5-pink.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 89,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-90",
    "title": "3.5 Inch Pearl & Gold Leaf Urli Candle",
    "name": "3.5 Inch Pearl & Gold Leaf Urli Candle",
    "slug": "3-5-inch-pearl-and-gold-leaf-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Minimalist 3.5-inch golden brass urli poured with creamy ivory soy wax, embellished with luminous pearls and edible-style gold foil flakes.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-90-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 190,
    "dimensions": "3.5 x 3.5 x 1.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5-inch-pearl-and-gold-leaf-urli-candle-1",
        "url": "/images/urli/pearl-gold-3-5.webp",
        "altText": "3.5 Inch Pearl & Gold Leaf Urli Candle - Ivory Pearl & Gold Leaf",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-3-5-inch-pearl-and-gold-leaf-urli-candle-ivr",
        "sku": "RUH-90-URL-IVR",
        "name": "Ivory Pearl & Gold Leaf",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/pearl-gold-3-5.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 90,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-91",
    "title": "3.5 Inch Daisy Blossom Urli Candle",
    "name": "3.5 Inch Daisy Blossom Urli Candle",
    "slug": "3-5-inch-daisy-blossom-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Delicate 3.5-inch lotus-shaped metal urli featuring a crisp sculpted daisy flower in pure soy wax across five cheerful pastel and jewel shades.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-91-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 200,
    "dimensions": "3.5 x 3.5 x 1.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5-inch-daisy-blossom-urli-candle-1",
        "url": "/images/urli/daisy-3-5-pink.webp",
        "altText": "3.5 Inch Daisy Blossom Urli Candle - Hot Pink Daisy",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-3-5-inch-daisy-blossom-urli-candle-2",
        "url": "/images/urli/daisy-3-5-lavender.webp",
        "altText": "3.5 Inch Daisy Blossom Urli Candle - Lavender Daisy",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-3-5-inch-daisy-blossom-urli-candle-3",
        "url": "/images/urli/daisy-3-5-blue.webp",
        "altText": "3.5 Inch Daisy Blossom Urli Candle - Sky Blue Daisy",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-3-5-inch-daisy-blossom-urli-candle-4",
        "url": "/images/urli/daisy-3-5-red.webp",
        "altText": "3.5 Inch Daisy Blossom Urli Candle - Crimson Red Daisy",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-3-5-inch-daisy-blossom-urli-candle-5",
        "url": "/images/urli/daisy-3-5-yellow.webp",
        "altText": "3.5 Inch Daisy Blossom Urli Candle - Butter Yellow Daisy",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/urli/daisy-3-5-lavender.webp",
      "/images/urli/daisy-3-5-blue.webp",
      "/images/urli/daisy-3-5-red.webp",
      "/images/urli/daisy-3-5-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-3-5-inch-daisy-blossom-urli-candle-pnk",
        "sku": "RUH-91-URL-PNK",
        "name": "Hot Pink Daisy",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-3-5-pink.webp"
      },
      {
        "id": "var-3-5-inch-daisy-blossom-urli-candle-lav",
        "sku": "RUH-91-URL-LAV",
        "name": "Lavender Daisy",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-3-5-lavender.webp"
      },
      {
        "id": "var-3-5-inch-daisy-blossom-urli-candle-blu",
        "sku": "RUH-91-URL-BLU",
        "name": "Sky Blue Daisy",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-3-5-blue.webp"
      },
      {
        "id": "var-3-5-inch-daisy-blossom-urli-candle-red",
        "sku": "RUH-91-URL-RED",
        "name": "Crimson Red Daisy",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-3-5-red.webp"
      },
      {
        "id": "var-3-5-inch-daisy-blossom-urli-candle-ylw",
        "sku": "RUH-91-URL-YLW",
        "name": "Butter Yellow Daisy",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-3-5-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 91,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-92",
    "title": "3.5 Inch Sunflower Pearl Urli Candle",
    "name": "3.5 Inch Sunflower Pearl Urli Candle",
    "slug": "3-5-inch-sunflower-pearl-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Warm 3.5-inch brass urli showcasing a golden-yellow sculpted sunflower centerpiece framed by ivory soy wax and pearlescent accents.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-92-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 200,
    "dimensions": "3.5 x 3.5 x 1.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-3-5-inch-sunflower-pearl-urli-candle-1",
        "url": "/images/urli/sunflower-3-5.webp",
        "altText": "3.5 Inch Sunflower Pearl Urli Candle - Golden Sunflower & Pearls",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-3-5-inch-sunflower-pearl-urli-candle-sun",
        "sku": "RUH-92-URL-SUN",
        "name": "Golden Sunflower & Pearls",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/urli/sunflower-3-5.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 92,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-93",
    "title": "Daisy Cluster Urli Candle",
    "name": "Daisy Cluster Urli Candle",
    "slug": "daisy-cluster-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Richly detailed handcrafted metal urli adorned with a blooming cluster of white and yellow soy wax daisies in Midnight Blue or Sage Green.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-93-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-daisy-cluster-urli-candle-1",
        "url": "/images/urli/daisy-cluster-blue.webp",
        "altText": "Daisy Cluster Urli Candle - Midnight Blue",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-cluster-urli-candle-2",
        "url": "/images/urli/daisy-cluster-sage.webp",
        "altText": "Daisy Cluster Urli Candle - Sage Green",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/urli/daisy-cluster-sage.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-cluster-urli-candle-blu",
        "sku": "RUH-93-URL-BLU",
        "name": "Midnight Blue",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-cluster-blue.webp"
      },
      {
        "id": "var-daisy-cluster-urli-candle-sge",
        "sku": "RUH-93-URL-SGE",
        "name": "Sage Green",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-cluster-sage.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 93,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-94",
    "title": "4.5 Inch Gold Leaf Diwali Urli Candle",
    "name": "4.5 Inch Gold Leaf Diwali Urli Candle",
    "slug": "4-5-inch-gold-leaf-diwali-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Multi-wick 4.5-inch hammered brass urli candle infused with pure soy wax and shimmering gold leaf flakes—crafted for Diwali decor and festive gifting.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-94-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-4-5-inch-gold-leaf-diwali-urli-candle-1",
        "url": "/images/urli/diwali-4-5-gold.webp",
        "altText": "4.5 Inch Gold Leaf Diwali Urli Candle - Gold Leaf Ivory",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-4-5-inch-gold-leaf-diwali-urli-candle-gld",
        "sku": "RUH-94-URL-GLD",
        "name": "Gold Leaf Ivory",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/urli/diwali-4-5-gold.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 94,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-95",
    "title": "4.5 Inch Rose Petal Urli Candle (Rose Fragrance)",
    "name": "4.5 Inch Rose Petal Urli Candle (Rose Fragrance)",
    "slug": "4-5-inch-rose-petal-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Multi-wick 4.5-inch decorative brass urli poured with creamy soy wax, topped with real dried crimson rose petals and infused exclusively with pure Rose fragrance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-95-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-4-5-inch-rose-petal-urli-candle-1",
        "url": "/images/urli/rose-petal-4-5.webp",
        "altText": "4.5 Inch Rose Petal Urli Candle (Rose Fragrance) - Dried Rose Petals (Rose Scent)",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-4-5-inch-rose-petal-urli-candle-rse",
        "sku": "RUH-95-URL-RSE",
        "name": "Dried Rose Petals (Rose Scent)",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/urli/rose-petal-4-5.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 95,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-96",
    "title": "4.5 Inch Festive Rose Bouquet Urli Candle",
    "name": "4.5 Inch Festive Rose Bouquet Urli Candle",
    "slug": "4-5-inch-festive-rose-bouquet-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Vibrant 4.5-inch golden urli encircled by eight sculpted magenta and sunshine-yellow soy wax roses with fresh green leaf accents.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-96-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-4-5-inch-festive-rose-bouquet-urli-candle-1",
        "url": "/images/urli/festive-4-5-roses.webp",
        "altText": "4.5 Inch Festive Rose Bouquet Urli Candle - Magenta & Yellow Roses",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-4-5-inch-festive-rose-bouquet-urli-candle-myl",
        "sku": "RUH-96-URL-MYL",
        "name": "Magenta & Yellow Roses",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/festive-4-5-roses.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 96,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-97",
    "title": "4.5 Inch Lotus Urli Candle",
    "name": "4.5 Inch Lotus Urli Candle",
    "slug": "4-5-inch-lotus-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Our signature 4.5-inch handcrafted metal urli crowned with an intricate sculpted lotus bloom and shimmering botanical accents—available in 14 vibrant color combinations.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-97-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-4-5-inch-lotus-urli-candle-1",
        "url": "/images/urli/lotus-4-5-pink-sage.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Pink Peony & Sage Leaves",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-2",
        "url": "/images/urli/lotus-4-5-blue-sage.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Cobalt Blue & Sage Leaves",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-3",
        "url": "/images/urli/lotus-4-5-gold-sage.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Mustard Gold & Sage Leaves",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-4",
        "url": "/images/urli/lotus-4-5-coral-sage.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Blush Coral & Sage Leaves",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-5",
        "url": "/images/urli/lotus-4-5-red-amber.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Crimson Red & Amber Gold",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-6",
        "url": "/images/urli/lotus-4-5-ruby-glitter.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Ruby Red & Gold Glitter",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-7",
        "url": "/images/urli/lotus-4-5-orange-glitter.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Burnt Orange & Gold Glitter",
        "isPrimary": false,
        "sortOrder": 7
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-8",
        "url": "/images/urli/lotus-4-5-pink-glitter.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Blush Pink & Gold Glitter",
        "isPrimary": false,
        "sortOrder": 8
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-9",
        "url": "/images/urli/lotus-4-5-yellow-glitter.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Sunny Yellow & Gold Glitter",
        "isPrimary": false,
        "sortOrder": 9
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-10",
        "url": "/images/urli/lotus-4-5-blue-glitter.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Royal Blue & Gold Glitter",
        "isPrimary": false,
        "sortOrder": 10
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-11",
        "url": "/images/urli/lotus-4-5-pink-aqua.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Pink Lotus on Aqua Blue",
        "isPrimary": false,
        "sortOrder": 11
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-12",
        "url": "/images/urli/lotus-4-5-yellow-aqua.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Yellow Lotus on Aqua Blue",
        "isPrimary": false,
        "sortOrder": 12
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-13",
        "url": "/images/urli/lotus-4-5-orange-sky.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Tangerine Lotus on Sky Blue",
        "isPrimary": false,
        "sortOrder": 13
      },
      {
        "id": "img-4-5-inch-lotus-urli-candle-14",
        "url": "/images/urli/lotus-4-5-red-emerald.webp",
        "altText": "4.5 Inch Lotus Urli Candle - Red Lotus & Emerald Leaves",
        "isPrimary": false,
        "sortOrder": 14
      }
    ],
    "gallery": [
      "/images/urli/lotus-4-5-blue-sage.webp",
      "/images/urli/lotus-4-5-gold-sage.webp",
      "/images/urli/lotus-4-5-coral-sage.webp",
      "/images/urli/lotus-4-5-red-amber.webp",
      "/images/urli/lotus-4-5-ruby-glitter.webp",
      "/images/urli/lotus-4-5-orange-glitter.webp",
      "/images/urli/lotus-4-5-pink-glitter.webp",
      "/images/urli/lotus-4-5-yellow-glitter.webp",
      "/images/urli/lotus-4-5-blue-glitter.webp",
      "/images/urli/lotus-4-5-pink-aqua.webp",
      "/images/urli/lotus-4-5-yellow-aqua.webp",
      "/images/urli/lotus-4-5-orange-sky.webp",
      "/images/urli/lotus-4-5-red-emerald.webp"
    ],
    "variants": [
      {
        "id": "var-4-5-inch-lotus-urli-candle-pks",
        "sku": "RUH-97-URL-PKS",
        "name": "Pink Peony & Sage Leaves",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-pink-sage.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-bls",
        "sku": "RUH-97-URL-BLS",
        "name": "Cobalt Blue & Sage Leaves",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-blue-sage.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-gls",
        "sku": "RUH-97-URL-GLS",
        "name": "Mustard Gold & Sage Leaves",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-gold-sage.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-crs",
        "sku": "RUH-97-URL-CRS",
        "name": "Blush Coral & Sage Leaves",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-coral-sage.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-rda",
        "sku": "RUH-97-URL-RDA",
        "name": "Crimson Red & Amber Gold",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-red-amber.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-rbg",
        "sku": "RUH-97-URL-RBG",
        "name": "Ruby Red & Gold Glitter",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-ruby-glitter.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-org",
        "sku": "RUH-97-URL-ORG",
        "name": "Burnt Orange & Gold Glitter",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-orange-glitter.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-pkg",
        "sku": "RUH-97-URL-PKG",
        "name": "Blush Pink & Gold Glitter",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-pink-glitter.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-ylg",
        "sku": "RUH-97-URL-YLG",
        "name": "Sunny Yellow & Gold Glitter",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-yellow-glitter.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-blg",
        "sku": "RUH-97-URL-BLG",
        "name": "Royal Blue & Gold Glitter",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-blue-glitter.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-pka",
        "sku": "RUH-97-URL-PKA",
        "name": "Pink Lotus on Aqua Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-pink-aqua.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-yla",
        "sku": "RUH-97-URL-YLA",
        "name": "Yellow Lotus on Aqua Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-yellow-aqua.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-ors",
        "sku": "RUH-97-URL-ORS",
        "name": "Tangerine Lotus on Sky Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-orange-sky.webp"
      },
      {
        "id": "var-4-5-inch-lotus-urli-candle-rde",
        "sku": "RUH-97-URL-RDE",
        "name": "Red Lotus & Emerald Leaves",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-4-5-red-emerald.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 97,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-98",
    "title": "5.5 Inch Festive Floral Mandala Urli Candle",
    "name": "5.5 Inch Festive Floral Mandala Urli Candle",
    "slug": "5-5-inch-festive-floral-mandala-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Grand 5.5-inch festive metal urli arranged in a lush floral mandala of sculpted marigold, rose, and dahlia soy wax blooms—designed as a statement Diwali centerpiece.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-98-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 480,
    "dimensions": "5.5 x 5.5 x 2.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-5-5-inch-festive-floral-mandala-urli-candle-1",
        "url": "/images/urli/festive-5-5-classic.webp",
        "altText": "5.5 Inch Festive Floral Mandala Urli Candle - Classic Multicolor (Red, Yellow & Peach)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-5-5-inch-festive-floral-mandala-urli-candle-2",
        "url": "/images/urli/festive-5-5-blush.webp",
        "altText": "5.5 Inch Festive Floral Mandala Urli Candle - Blush Pink Base",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-5-5-inch-festive-floral-mandala-urli-candle-3",
        "url": "/images/urli/festive-5-5-marigold.webp",
        "altText": "5.5 Inch Festive Floral Mandala Urli Candle - Sunny Marigold & Yellow",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-5-5-inch-festive-floral-mandala-urli-candle-4",
        "url": "/images/urli/festive-5-5-teal.webp",
        "altText": "5.5 Inch Festive Floral Mandala Urli Candle - Peacock Teal & Marigold",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-5-5-inch-festive-floral-mandala-urli-candle-5",
        "url": "/images/urli/festive-5-5-crimson.webp",
        "altText": "5.5 Inch Festive Floral Mandala Urli Candle - Crimson Red & Ivory",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/urli/festive-5-5-blush.webp",
      "/images/urli/festive-5-5-marigold.webp",
      "/images/urli/festive-5-5-teal.webp",
      "/images/urli/festive-5-5-crimson.webp"
    ],
    "variants": [
      {
        "id": "var-5-5-inch-festive-floral-mandala-urli-candle-cls",
        "sku": "RUH-98-URL-CLS",
        "name": "Classic Multicolor (Red, Yellow & Peach)",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/urli/festive-5-5-classic.webp"
      },
      {
        "id": "var-5-5-inch-festive-floral-mandala-urli-candle-bls",
        "sku": "RUH-98-URL-BLS",
        "name": "Blush Pink Base",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/urli/festive-5-5-blush.webp"
      },
      {
        "id": "var-5-5-inch-festive-floral-mandala-urli-candle-mrg",
        "sku": "RUH-98-URL-MRG",
        "name": "Sunny Marigold & Yellow",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/urli/festive-5-5-marigold.webp"
      },
      {
        "id": "var-5-5-inch-festive-floral-mandala-urli-candle-tel",
        "sku": "RUH-98-URL-TEL",
        "name": "Peacock Teal & Marigold",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/urli/festive-5-5-teal.webp"
      },
      {
        "id": "var-5-5-inch-festive-floral-mandala-urli-candle-crm",
        "sku": "RUH-98-URL-CRM",
        "name": "Crimson Red & Ivory",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/urli/festive-5-5-crimson.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 98,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-99",
    "title": "Botanical Cherry Blossom Round Urli Candle",
    "name": "Botanical Cherry Blossom Round Urli Candle",
    "slug": "botanical-cherry-blossom-round-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Sleek round golden brass bowl candle topped with sculpted five-petal cherry blossoms and pearl centers in four serene pastel shades.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-99-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-botanical-cherry-blossom-round-urli-candle-1",
        "url": "/images/urli/blossom-round-pink.webp",
        "altText": "Botanical Cherry Blossom Round Urli Candle - Blush Pink Blossoms",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-botanical-cherry-blossom-round-urli-candle-2",
        "url": "/images/urli/blossom-round-blue.webp",
        "altText": "Botanical Cherry Blossom Round Urli Candle - Periwinkle Blue Blossoms",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-botanical-cherry-blossom-round-urli-candle-3",
        "url": "/images/urli/blossom-round-yellow.webp",
        "altText": "Botanical Cherry Blossom Round Urli Candle - Marigold Yellow Blossoms",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-botanical-cherry-blossom-round-urli-candle-4",
        "url": "/images/urli/blossom-round-red.webp",
        "altText": "Botanical Cherry Blossom Round Urli Candle - Crimson Red Blossoms",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/urli/blossom-round-blue.webp",
      "/images/urli/blossom-round-yellow.webp",
      "/images/urli/blossom-round-red.webp"
    ],
    "variants": [
      {
        "id": "var-botanical-cherry-blossom-round-urli-candle-pnk",
        "sku": "RUH-99-URL-PNK",
        "name": "Blush Pink Blossoms",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/blossom-round-pink.webp"
      },
      {
        "id": "var-botanical-cherry-blossom-round-urli-candle-blu",
        "sku": "RUH-99-URL-BLU",
        "name": "Periwinkle Blue Blossoms",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/blossom-round-blue.webp"
      },
      {
        "id": "var-botanical-cherry-blossom-round-urli-candle-ylw",
        "sku": "RUH-99-URL-YLW",
        "name": "Marigold Yellow Blossoms",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/blossom-round-yellow.webp"
      },
      {
        "id": "var-botanical-cherry-blossom-round-urli-candle-red",
        "sku": "RUH-99-URL-RED",
        "name": "Crimson Red Blossoms",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/blossom-round-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 99,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-100",
    "title": "Crescent Blossom Pearl Urli Candle",
    "name": "Crescent Blossom Pearl Urli Candle",
    "slug": "crescent-blossom-pearl-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Artisanal scalloped brass urli styled with an asymmetric crescent of sculpted botanical blooms and luminous pearls.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-100-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-crescent-blossom-pearl-urli-candle-1",
        "url": "/images/urli/crescent-pink.webp",
        "altText": "Crescent Blossom Pearl Urli Candle - Blush Pink Crescent",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-crescent-blossom-pearl-urli-candle-2",
        "url": "/images/urli/crescent-lavender.webp",
        "altText": "Crescent Blossom Pearl Urli Candle - Lavender Crescent",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-crescent-blossom-pearl-urli-candle-3",
        "url": "/images/urli/crescent-yellow.webp",
        "altText": "Crescent Blossom Pearl Urli Candle - Butter Yellow Crescent",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/urli/crescent-lavender.webp",
      "/images/urli/crescent-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-crescent-blossom-pearl-urli-candle-pnk",
        "sku": "RUH-100-URL-PNK",
        "name": "Blush Pink Crescent",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/crescent-pink.webp"
      },
      {
        "id": "var-crescent-blossom-pearl-urli-candle-lav",
        "sku": "RUH-100-URL-LAV",
        "name": "Lavender Crescent",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/crescent-lavender.webp"
      },
      {
        "id": "var-crescent-blossom-pearl-urli-candle-ylw",
        "sku": "RUH-100-URL-YLW",
        "name": "Butter Yellow Crescent",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/crescent-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 100,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-101",
    "title": "Lotus & Mogra Festive Urli Candle",
    "name": "Lotus & Mogra Festive Urli Candle",
    "slug": "lotus-and-mogra-festive-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Traditional scalloped metal urli featuring a pink central rose surrounded by fragrant white mogra jasmine buds in pure soy wax.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-101-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-lotus-and-mogra-festive-urli-candle-1",
        "url": "/images/urli/lotus-mogra.webp",
        "altText": "Lotus & Mogra Festive Urli Candle - Pink Bloom & Mogra Buds",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-lotus-and-mogra-festive-urli-candle-mog",
        "sku": "RUH-101-URL-MOG",
        "name": "Pink Bloom & Mogra Buds",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/urli/lotus-mogra.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 101,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-102",
    "title": "White Lotus Mogra Urli Candle",
    "name": "White Lotus Mogra Urli Candle",
    "slug": "white-lotus-mogra-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Serene white sculpted lotus blossom surrounded by delicate mogra buds and pearls in your choice of Blush Pink or Brass Bowl Ivory base.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-102-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "4.5 x 4.5 x 1.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-white-lotus-mogra-urli-candle-1",
        "url": "/images/urli/white-lotus-pink.webp",
        "altText": "White Lotus Mogra Urli Candle - Blush Pink Base",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-white-lotus-mogra-urli-candle-2",
        "url": "/images/urli/white-lotus-brass.webp",
        "altText": "White Lotus Mogra Urli Candle - Brass Bowl Ivory Base",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/urli/white-lotus-brass.webp"
    ],
    "variants": [
      {
        "id": "var-white-lotus-mogra-urli-candle-pnk",
        "sku": "RUH-102-URL-PNK",
        "name": "Blush Pink Base",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/white-lotus-pink.webp"
      },
      {
        "id": "var-white-lotus-mogra-urli-candle-brs",
        "sku": "RUH-102-URL-BRS",
        "name": "Brass Bowl Ivory Base",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/urli/white-lotus-brass.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 102,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-103",
    "title": "Daisy Round Big Brass Urli Candle",
    "name": "Daisy Round Big Brass Urli Candle",
    "slug": "daisy-round-big-brass-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Generous hammered brass round urli filled with pure soy wax and adorned with bright golden sunflower blooms—ideal for center tables and garden evenings.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place brass/metal urli on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 549,
    "salePrice": 549,
    "baseMrp": 549,
    "price": 549,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-103-URL",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Urli Candles",
      "Festive Decor"
    ],
    "weightInGrams": 550,
    "dimensions": "6.0 x 6.0 x 2.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-4",
    "categoryName": "Urli Candles",
    "categorySlug": "urli-candles",
    "images": [
      {
        "id": "img-daisy-round-big-brass-urli-candle-1",
        "url": "/images/urli/daisy-round-big.webp",
        "altText": "Daisy Round Big Brass Urli Candle - Golden Sunflowers (Big Brass Urli)",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-daisy-round-big-brass-urli-candle-brs",
        "sku": "RUH-103-URL-BRS",
        "name": "Golden Sunflowers (Big Brass Urli)",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/images/urli/daisy-round-big.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 103,
    "createdAt": "2026-12-27T07:50:00.000Z"
  },
  {
    "id": "prod-ruh-104",
    "title": "Couple & Ribbed Jar Gift Box Set",
    "name": "Couple & Ribbed Jar Gift Box Set",
    "slug": "couple-and-ribbed-jar-gift-box-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Luxury keepsake gift box pairing our Ivory Couple Decor Candle, a fluted ribbed jar candle, and three sculpted peony blossoms.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-104-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-couple-and-ribbed-jar-gift-box-set-1",
        "url": "/images/hampers/couple-ribbed-box-red.webp",
        "altText": "Couple & Ribbed Jar Gift Box Set - Crimson Red & Ivory",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-couple-and-ribbed-jar-gift-box-set-2",
        "url": "/images/hampers/couple-ribbed-box-purple.webp",
        "altText": "Couple & Ribbed Jar Gift Box Set - Royal Purple & Ivory",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/couple-ribbed-box-purple.webp"
    ],
    "variants": [
      {
        "id": "var-couple-and-ribbed-jar-gift-box-set-red",
        "sku": "RUH-104-HMP-RED",
        "name": "Crimson Red & Ivory",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-ribbed-box-red.webp"
      },
      {
        "id": "var-couple-and-ribbed-jar-gift-box-set-prp",
        "sku": "RUH-104-HMP-PRP",
        "name": "Royal Purple & Ivory",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-ribbed-box-purple.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 104,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-105",
    "title": "Daisy & Peony Vase Tray Set",
    "name": "Daisy & Peony Vase Tray Set",
    "slug": "daisy-and-peony-vase-tray-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Handcrafted oval concrete tray set with a fluted white vase styled with sculpted daisy stems and a matching soy wax peony candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 799,
    "salePrice": 799,
    "baseMrp": 799,
    "price": 799,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-105-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-daisy-and-peony-vase-tray-set-1",
        "url": "/images/hampers/daisy-peony-vase-pink.webp",
        "altText": "Daisy & Peony Vase Tray Set - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-and-peony-vase-tray-set-2",
        "url": "/images/hampers/daisy-peony-vase-red.webp",
        "altText": "Daisy & Peony Vase Tray Set - Crimson Red",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-and-peony-vase-tray-set-3",
        "url": "/images/hampers/daisy-peony-vase-lavender.webp",
        "altText": "Daisy & Peony Vase Tray Set - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-and-peony-vase-tray-set-4",
        "url": "/images/hampers/daisy-peony-vase-yellow.webp",
        "altText": "Daisy & Peony Vase Tray Set - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/hampers/daisy-peony-vase-red.webp",
      "/images/hampers/daisy-peony-vase-lavender.webp",
      "/images/hampers/daisy-peony-vase-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-and-peony-vase-tray-set-pnk",
        "sku": "RUH-105-HMP-PNK",
        "name": "Blush Pink",
        "price": 799,
        "mrp": 799,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-peony-vase-pink.webp"
      },
      {
        "id": "var-daisy-and-peony-vase-tray-set-red",
        "sku": "RUH-105-HMP-RED",
        "name": "Crimson Red",
        "price": 799,
        "mrp": 799,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-peony-vase-red.webp"
      },
      {
        "id": "var-daisy-and-peony-vase-tray-set-lav",
        "sku": "RUH-105-HMP-LAV",
        "name": "Lavender Purple",
        "price": 799,
        "mrp": 799,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-peony-vase-lavender.webp"
      },
      {
        "id": "var-daisy-and-peony-vase-tray-set-ylw",
        "sku": "RUH-105-HMP-YLW",
        "name": "Butter Yellow",
        "price": 799,
        "mrp": 799,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-peony-vase-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 105,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-106",
    "title": "Daisy Flower Gift Box Set",
    "name": "Daisy Flower Gift Box Set",
    "slug": "daisy-flower-gift-box-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Joyful 5-piece daisy candle hamper combining one large daisy urli centerpiece and four matching floating daisy blooms in a crisp white gift box.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-106-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-daisy-flower-gift-box-set-1",
        "url": "/images/hampers/daisy-box-yellow.webp",
        "altText": "Daisy Flower Gift Box Set - Sunny Yellow & White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-flower-gift-box-set-2",
        "url": "/images/hampers/daisy-box-crimson.webp",
        "altText": "Daisy Flower Gift Box Set - Crimson & Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-flower-gift-box-set-3",
        "url": "/images/hampers/daisy-box-blue.webp",
        "altText": "Daisy Flower Gift Box Set - Cobalt & Sky Blue",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-flower-gift-box-set-4",
        "url": "/images/hampers/daisy-box-sage.webp",
        "altText": "Daisy Flower Gift Box Set - Sage Green & Ivory",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-daisy-flower-gift-box-set-5",
        "url": "/images/hampers/daisy-box-purple.webp",
        "altText": "Daisy Flower Gift Box Set - Violet & Lavender",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-daisy-flower-gift-box-set-6",
        "url": "/images/hampers/daisy-box-mauve.webp",
        "altText": "Daisy Flower Gift Box Set - Dusty Mauve & Blue",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/hampers/daisy-box-crimson.webp",
      "/images/hampers/daisy-box-blue.webp",
      "/images/hampers/daisy-box-sage.webp",
      "/images/hampers/daisy-box-purple.webp",
      "/images/hampers/daisy-box-mauve.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-flower-gift-box-set-ylw",
        "sku": "RUH-106-HMP-YLW",
        "name": "Sunny Yellow & White",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-yellow.webp"
      },
      {
        "id": "var-daisy-flower-gift-box-set-crm",
        "sku": "RUH-106-HMP-CRM",
        "name": "Crimson & Blush Pink",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-crimson.webp"
      },
      {
        "id": "var-daisy-flower-gift-box-set-blu",
        "sku": "RUH-106-HMP-BLU",
        "name": "Cobalt & Sky Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-blue.webp"
      },
      {
        "id": "var-daisy-flower-gift-box-set-sge",
        "sku": "RUH-106-HMP-SGE",
        "name": "Sage Green & Ivory",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-sage.webp"
      },
      {
        "id": "var-daisy-flower-gift-box-set-prp",
        "sku": "RUH-106-HMP-PRP",
        "name": "Violet & Lavender",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-purple.webp"
      },
      {
        "id": "var-daisy-flower-gift-box-set-mav",
        "sku": "RUH-106-HMP-MAV",
        "name": "Dusty Mauve & Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/daisy-box-mauve.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 106,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-107",
    "title": "Heart & Peony Gift Box Set",
    "name": "Heart & Peony Gift Box Set",
    "slug": "heart-and-peony-gift-box-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Four-piece romantic soy wax gift box featuring two knit-textured heart candles and two sculpted peony blossoms nestled in tissue.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-107-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-heart-and-peony-gift-box-set-1",
        "url": "/images/hampers/heart-peony-box-rose.webp",
        "altText": "Heart & Peony Gift Box Set - Dusty Rose & Ivory",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-heart-and-peony-gift-box-set-2",
        "url": "/images/hampers/heart-peony-box-blue.webp",
        "altText": "Heart & Peony Gift Box Set - Royal Blue & Sky Blue",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-heart-and-peony-gift-box-set-3",
        "url": "/images/hampers/heart-peony-box-purple.webp",
        "altText": "Heart & Peony Gift Box Set - Deep Purple & Lilac",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-heart-and-peony-gift-box-set-4",
        "url": "/images/hampers/heart-peony-box-red-pink.webp",
        "altText": "Heart & Peony Gift Box Set - Crimson Red & Blush Pink",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-heart-and-peony-gift-box-set-5",
        "url": "/images/hampers/heart-peony-box-red-ivory.webp",
        "altText": "Heart & Peony Gift Box Set - Crimson Red & Ivory",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/hampers/heart-peony-box-blue.webp",
      "/images/hampers/heart-peony-box-purple.webp",
      "/images/hampers/heart-peony-box-red-pink.webp",
      "/images/hampers/heart-peony-box-red-ivory.webp"
    ],
    "variants": [
      {
        "id": "var-heart-and-peony-gift-box-set-rse",
        "sku": "RUH-107-HMP-RSE",
        "name": "Dusty Rose & Ivory",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/heart-peony-box-rose.webp"
      },
      {
        "id": "var-heart-and-peony-gift-box-set-blu",
        "sku": "RUH-107-HMP-BLU",
        "name": "Royal Blue & Sky Blue",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/heart-peony-box-blue.webp"
      },
      {
        "id": "var-heart-and-peony-gift-box-set-prp",
        "sku": "RUH-107-HMP-PRP",
        "name": "Deep Purple & Lilac",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/heart-peony-box-purple.webp"
      },
      {
        "id": "var-heart-and-peony-gift-box-set-rpk",
        "sku": "RUH-107-HMP-RPK",
        "name": "Crimson Red & Blush Pink",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/heart-peony-box-red-pink.webp"
      },
      {
        "id": "var-heart-and-peony-gift-box-set-riv",
        "sku": "RUH-107-HMP-RIV",
        "name": "Crimson Red & Ivory",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/heart-peony-box-red-ivory.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 107,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-108",
    "title": "Love Couple & Rose Gift Box Hamper",
    "name": "Love Couple & Rose Gift Box Hamper",
    "slug": "love-couple-and-rose-gift-box-hamper",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Window-top luxury gift box housing our embracing couple candle, fluted ribbed candle, and two sculpted rose blooms.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-108-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-love-couple-and-rose-gift-box-hamper-1",
        "url": "/images/hampers/love-couple-box-pink.webp",
        "altText": "Love Couple & Rose Gift Box Hamper - Dusty Rose & Ivory",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-love-couple-and-rose-gift-box-hamper-2",
        "url": "/images/hampers/love-couple-box-red.webp",
        "altText": "Love Couple & Rose Gift Box Hamper - Crimson Red & Ivory",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/love-couple-box-red.webp"
    ],
    "variants": [
      {
        "id": "var-love-couple-and-rose-gift-box-hamper-pnk",
        "sku": "RUH-108-HMP-PNK",
        "name": "Dusty Rose & Ivory",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/hampers/love-couple-box-pink.webp"
      },
      {
        "id": "var-love-couple-and-rose-gift-box-hamper-red",
        "sku": "RUH-108-HMP-RED",
        "name": "Crimson Red & Ivory",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/hampers/love-couple-box-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 108,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-109",
    "title": "Couple & Knit Heart Gift Box",
    "name": "Couple & Knit Heart Gift Box",
    "slug": "couple-and-knit-heart-gift-box",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Anniversary keepsake box pairing a satin-ribboned Ivory Couple Candle with a crimson knit-textured soy wax heart candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-109-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-couple-and-knit-heart-gift-box-1",
        "url": "/images/hampers/couple-knit-heart-box.webp",
        "altText": "Couple & Knit Heart Gift Box - Crimson Heart & Ivory Couple",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-couple-and-knit-heart-gift-box-red",
        "sku": "RUH-109-HMP-RED",
        "name": "Crimson Heart & Ivory Couple",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/couple-knit-heart-box.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 109,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-110",
    "title": "Mini Flower Bouquet Cupcake Candle",
    "name": "Mini Flower Bouquet Cupcake Candle",
    "slug": "mini-flower-bouquet-cupcake-candle",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Handcrafted fluted cupcake-style soy wax bouquet overflowing with miniature roses, ranunculus buds, and delicate dried florals.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 999,
    "salePrice": 999,
    "baseMrp": 999,
    "price": 999,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-110-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-mini-flower-bouquet-cupcake-candle-1",
        "url": "/images/hampers/mini-bouquet-pink.webp",
        "altText": "Mini Flower Bouquet Cupcake Candle - Blush Pink & Ivory",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-mini-flower-bouquet-cupcake-candle-2",
        "url": "/images/hampers/mini-bouquet-lavender.webp",
        "altText": "Mini Flower Bouquet Cupcake Candle - Lilac Lavender & Ivory",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/mini-bouquet-lavender.webp"
    ],
    "variants": [
      {
        "id": "var-mini-flower-bouquet-cupcake-candle-pnk",
        "sku": "RUH-110-HMP-PNK",
        "name": "Blush Pink & Ivory",
        "price": 999,
        "mrp": 999,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-bouquet-pink.webp"
      },
      {
        "id": "var-mini-flower-bouquet-cupcake-candle-lav",
        "sku": "RUH-110-HMP-LAV",
        "name": "Lilac Lavender & Ivory",
        "price": 999,
        "mrp": 999,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-bouquet-lavender.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 110,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-111",
    "title": "Mini Flower Assorted Gift Box Set",
    "name": "Mini Flower Assorted Gift Box Set",
    "slug": "mini-flower-assorted-gift-box-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Curated 4-candle botanical gift box featuring a bubble cube, daisy bloom, peony flower, and sculpted rose with mini heart accents.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-111-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-mini-flower-assorted-gift-box-set-1",
        "url": "/images/hampers/mini-flower-box-ivory.webp",
        "altText": "Mini Flower Assorted Gift Box Set - Cream Ivory & Blush",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-mini-flower-assorted-gift-box-set-2",
        "url": "/images/hampers/mini-flower-box-red.webp",
        "altText": "Mini Flower Assorted Gift Box Set - Crimson & Coral Red",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-mini-flower-assorted-gift-box-set-3",
        "url": "/images/hampers/mini-flower-box-peach.webp",
        "altText": "Mini Flower Assorted Gift Box Set - Blush Peach & Ivory",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-mini-flower-assorted-gift-box-set-4",
        "url": "/images/hampers/mini-flower-box-ruby.webp",
        "altText": "Mini Flower Assorted Gift Box Set - Ruby Red & Ivory",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-mini-flower-assorted-gift-box-set-5",
        "url": "/images/hampers/mini-flower-box-rose.webp",
        "altText": "Mini Flower Assorted Gift Box Set - Dusty Rose & Coral",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/hampers/mini-flower-box-red.webp",
      "/images/hampers/mini-flower-box-peach.webp",
      "/images/hampers/mini-flower-box-ruby.webp",
      "/images/hampers/mini-flower-box-rose.webp"
    ],
    "variants": [
      {
        "id": "var-mini-flower-assorted-gift-box-set-ivr",
        "sku": "RUH-111-HMP-IVR",
        "name": "Cream Ivory & Blush",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-flower-box-ivory.webp"
      },
      {
        "id": "var-mini-flower-assorted-gift-box-set-red",
        "sku": "RUH-111-HMP-RED",
        "name": "Crimson & Coral Red",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-flower-box-red.webp"
      },
      {
        "id": "var-mini-flower-assorted-gift-box-set-pch",
        "sku": "RUH-111-HMP-PCH",
        "name": "Blush Peach & Ivory",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-flower-box-peach.webp"
      },
      {
        "id": "var-mini-flower-assorted-gift-box-set-rby",
        "sku": "RUH-111-HMP-RBY",
        "name": "Ruby Red & Ivory",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-flower-box-ruby.webp"
      },
      {
        "id": "var-mini-flower-assorted-gift-box-set-rse",
        "sku": "RUH-111-HMP-RSE",
        "name": "Dusty Rose & Coral",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/hampers/mini-flower-box-rose.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 111,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-112",
    "title": "Romantic Bear & Rose Greeting Gift Hamper",
    "name": "Romantic Bear & Rose Greeting Gift Hamper",
    "slug": "romantic-bear-and-rose-greeting-gift-hamper",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Valentine & anniversary special box featuring a rose-sculpted teddy bear, two full-bloom rose candles, knit heart candle, and a keepsake love card.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-112-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-romantic-bear-and-rose-greeting-gift-hamper-1",
        "url": "/images/hampers/romantic-bear-hamper-magenta.webp",
        "altText": "Romantic Bear & Rose Greeting Gift Hamper - Magenta Rose & Bear",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-romantic-bear-and-rose-greeting-gift-hamper-2",
        "url": "/images/hampers/romantic-bear-hamper-red.webp",
        "altText": "Romantic Bear & Rose Greeting Gift Hamper - Crimson Red Rose & Bear",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/hampers/romantic-bear-hamper-red.webp"
    ],
    "variants": [
      {
        "id": "var-romantic-bear-and-rose-greeting-gift-hamper-mag",
        "sku": "RUH-112-HMP-MAG",
        "name": "Magenta Rose & Bear",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/romantic-bear-hamper-magenta.webp"
      },
      {
        "id": "var-romantic-bear-and-rose-greeting-gift-hamper-red",
        "sku": "RUH-112-HMP-RED",
        "name": "Crimson Red Rose & Bear",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/romantic-bear-hamper-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 112,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-113",
    "title": "Teddy & Ribbed Heart Tray Set",
    "name": "Teddy & Ribbed Heart Tray Set",
    "slug": "teddy-and-ribbed-heart-tray-set",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Oval concrete trinket tray styled with satin ribbon, a cute rose-teddy soy candle, and a matching ribbed jar candle topped with wax hearts.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-113-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-teddy-and-ribbed-heart-tray-set-1",
        "url": "/images/hampers/teddy-tray-pink.webp",
        "altText": "Teddy & Ribbed Heart Tray Set - Magenta Pink Ribbon",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-teddy-and-ribbed-heart-tray-set-2",
        "url": "/images/hampers/teddy-tray-purple.webp",
        "altText": "Teddy & Ribbed Heart Tray Set - Royal Purple Ribbon",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-teddy-and-ribbed-heart-tray-set-3",
        "url": "/images/hampers/teddy-tray-red.webp",
        "altText": "Teddy & Ribbed Heart Tray Set - Crimson Red Ribbon",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-teddy-and-ribbed-heart-tray-set-4",
        "url": "/images/hampers/teddy-tray-violet.webp",
        "altText": "Teddy & Ribbed Heart Tray Set - Violet Purple (Close-Up)",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/hampers/teddy-tray-purple.webp",
      "/images/hampers/teddy-tray-red.webp",
      "/images/hampers/teddy-tray-violet.webp"
    ],
    "variants": [
      {
        "id": "var-teddy-and-ribbed-heart-tray-set-pnk",
        "sku": "RUH-113-HMP-PNK",
        "name": "Magenta Pink Ribbon",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-tray-pink.webp"
      },
      {
        "id": "var-teddy-and-ribbed-heart-tray-set-prp",
        "sku": "RUH-113-HMP-PRP",
        "name": "Royal Purple Ribbon",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-tray-purple.webp"
      },
      {
        "id": "var-teddy-and-ribbed-heart-tray-set-red",
        "sku": "RUH-113-HMP-RED",
        "name": "Crimson Red Ribbon",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-tray-red.webp"
      },
      {
        "id": "var-teddy-and-ribbed-heart-tray-set-vlt",
        "sku": "RUH-113-HMP-VLT",
        "name": "Violet Purple (Close-Up)",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-tray-violet.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 113,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-114",
    "title": "Teddy & Knit Heart Gift Box",
    "name": "Teddy & Knit Heart Gift Box",
    "slug": "teddy-and-knit-heart-gift-box",
    "subtitle": "Gift Hampers · Handcrafted 100% Soy Wax",
    "description": "Adorable kraft gift box pairing a rose-covered teddy bear candle with a matching knit-textured heart candle in five soft pastel & bold shades.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Packed securely in a cushioned gift box with sustainable honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-114-HMP",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Gift Hampers",
      "Gifting"
    ],
    "weightInGrams": 550,
    "dimensions": "8.0 x 6.0 x 4.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-9",
    "categoryName": "Gift Hampers",
    "categorySlug": "gift-hampers",
    "images": [
      {
        "id": "img-teddy-and-knit-heart-gift-box-1",
        "url": "/images/hampers/teddy-knit-heart-ivory.webp",
        "altText": "Teddy & Knit Heart Gift Box - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-teddy-and-knit-heart-gift-box-2",
        "url": "/images/hampers/teddy-knit-heart-pink.webp",
        "altText": "Teddy & Knit Heart Gift Box - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-teddy-and-knit-heart-gift-box-3",
        "url": "/images/hampers/teddy-knit-heart-coral.webp",
        "altText": "Teddy & Knit Heart Gift Box - Coral Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-teddy-and-knit-heart-gift-box-4",
        "url": "/images/hampers/teddy-knit-heart-yellow.webp",
        "altText": "Teddy & Knit Heart Gift Box - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-teddy-and-knit-heart-gift-box-5",
        "url": "/images/hampers/teddy-knit-heart-blue.webp",
        "altText": "Teddy & Knit Heart Gift Box - Dusty Slate Blue",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/hampers/teddy-knit-heart-pink.webp",
      "/images/hampers/teddy-knit-heart-coral.webp",
      "/images/hampers/teddy-knit-heart-yellow.webp",
      "/images/hampers/teddy-knit-heart-blue.webp"
    ],
    "variants": [
      {
        "id": "var-teddy-and-knit-heart-gift-box-ivr",
        "sku": "RUH-114-HMP-IVR",
        "name": "Ivory White",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-knit-heart-ivory.webp"
      },
      {
        "id": "var-teddy-and-knit-heart-gift-box-pnk",
        "sku": "RUH-114-HMP-PNK",
        "name": "Blush Pink",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-knit-heart-pink.webp"
      },
      {
        "id": "var-teddy-and-knit-heart-gift-box-crl",
        "sku": "RUH-114-HMP-CRL",
        "name": "Coral Red",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-knit-heart-coral.webp"
      },
      {
        "id": "var-teddy-and-knit-heart-gift-box-ylw",
        "sku": "RUH-114-HMP-YLW",
        "name": "Butter Yellow",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-knit-heart-yellow.webp"
      },
      {
        "id": "var-teddy-and-knit-heart-gift-box-blu",
        "sku": "RUH-114-HMP-BLU",
        "name": "Dusty Slate Blue",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/hampers/teddy-knit-heart-blue.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 114,
    "createdAt": "2026-12-27T08:00:00.000Z"
  },
  {
    "id": "prod-ruh-115",
    "title": "Concrete Couple, Vase & Peony Round Tray Set",
    "name": "Concrete Couple, Vase & Peony Round Tray Set",
    "slug": "concrete-couple-vase-and-peony-round-tray-set",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Statement luxury concrete decor set featuring a round concrete tray, embracing couple sculpture, fluted vase with pampas plumes, and a sculpted ivory peony candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 1099,
    "salePrice": 1099,
    "baseMrp": 1099,
    "price": 1099,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-115-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 950,
    "dimensions": "9.5 x 9.5 x 6.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-couple-vase-and-peony-round-tray-set-1",
        "url": "/images/concrete/couple-vase-peony-round-tray.webp",
        "altText": "Concrete Couple, Vase & Peony Round Tray Set - Ivory & White Round Tray",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-couple-vase-and-peony-round-tray-set-wht",
        "sku": "RUH-115-CON-WHT",
        "name": "Ivory & White Round Tray",
        "price": 1099,
        "mrp": 1099,
        "stock": 25,
        "imageUrl": "/images/concrete/couple-vase-peony-round-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 115,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-116",
    "title": "Concrete Ribbed Swirl Candle & Bubble Tray",
    "name": "Concrete Ribbed Swirl Candle & Bubble Tray",
    "slug": "concrete-ribbed-swirl-candle-and-bubble-tray",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Architectural ribbed swirl soy wax pillar candle paired with a sculptural pearl-beaded concrete bubble tray.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-116-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-ribbed-swirl-candle-and-bubble-tray-1",
        "url": "/images/concrete/ribbed-swirl-bubble-tray.webp",
        "altText": "Concrete Ribbed Swirl Candle & Bubble Tray - Ivory Swirl & Bubble Tray",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-ribbed-swirl-candle-and-bubble-tray-ivr",
        "sku": "RUH-116-CON-IVR",
        "name": "Ivory Swirl & Bubble Tray",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/concrete/ribbed-swirl-bubble-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 116,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-117",
    "title": "Peony on Bubble Concrete Tray",
    "name": "Peony on Bubble Concrete Tray",
    "slug": "peony-on-bubble-concrete-tray",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Hand-poured blush pink peony blossom soy candle presented on a minimalist round beaded concrete coaster tray.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-117-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-peony-on-bubble-concrete-tray-1",
        "url": "/images/concrete/peony-bubble-tray.webp",
        "altText": "Peony on Bubble Concrete Tray - Blush Pink Peony",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-peony-on-bubble-concrete-tray-pnk",
        "sku": "RUH-117-CON-PNK",
        "name": "Blush Pink Peony",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-bubble-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 117,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-118",
    "title": "Ribbed Concrete Vase with Bubble Tray",
    "name": "Ribbed Concrete Vase with Bubble Tray",
    "slug": "ribbed-concrete-vase-with-bubble-tray",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Fluted matte white concrete vase paired with a beaded bubble tray and dried bunny-tail botanicals.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-118-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-ribbed-concrete-vase-with-bubble-tray-1",
        "url": "/images/concrete/vase-bubble-tray.webp",
        "altText": "Ribbed Concrete Vase with Bubble Tray - Matte White Vase & Tray",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-ribbed-concrete-vase-with-bubble-tray-wht",
        "sku": "RUH-118-CON-WHT",
        "name": "Matte White Vase & Tray",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/concrete/vase-bubble-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 118,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-119",
    "title": "Couple Sculpture with Bubble Tray",
    "name": "Couple Sculpture with Bubble Tray",
    "slug": "couple-sculpture-with-bubble-tray",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Sculptural embracing couple soy wax candle resting atop a matching beaded concrete bubble coaster tray.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 499,
    "salePrice": 499,
    "baseMrp": 499,
    "price": 499,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-119-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-couple-sculpture-with-bubble-tray-1",
        "url": "/images/concrete/couple-bubble-tray.webp",
        "altText": "Couple Sculpture with Bubble Tray - Ivory Couple & Bubble Tray",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-couple-sculpture-with-bubble-tray-ivr",
        "sku": "RUH-119-CON-IVR",
        "name": "Ivory Couple & Bubble Tray",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/concrete/couple-bubble-tray.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 119,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-120",
    "title": "Concrete Oval Daisy Pond Candle",
    "name": "Concrete Oval Daisy Pond Candle",
    "slug": "concrete-oval-daisy-pond-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Hand-cast oval concrete tray poured with sunlit yellow soy wax, floating daisy blossoms, and pearl accents.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-120-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-oval-daisy-pond-candle-1",
        "url": "/images/concrete/oval-daisy-pond.webp",
        "altText": "Concrete Oval Daisy Pond Candle - Sunny Yellow Daisy Pond",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-oval-daisy-pond-candle-ylw",
        "sku": "RUH-120-CON-YLW",
        "name": "Sunny Yellow Daisy Pond",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/oval-daisy-pond.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 120,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-121",
    "title": "Concrete Tray & Lotus Bowl Set",
    "name": "Concrete Tray & Lotus Bowl Set",
    "slug": "concrete-tray-and-lotus-bowl-set",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Coordinated matte white oval concrete tray pairing a fluted reed-diffuser vase with a sculpted lotus concrete candle bowl.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 549,
    "salePrice": 549,
    "baseMrp": 549,
    "price": 549,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-121-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-tray-and-lotus-bowl-set-1",
        "url": "/images/concrete/tray-lotus-bowl-set.webp",
        "altText": "Concrete Tray & Lotus Bowl Set - Matte White Set",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-tray-and-lotus-bowl-set-wht",
        "sku": "RUH-121-CON-WHT",
        "name": "Matte White Set",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/images/concrete/tray-lotus-bowl-set.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 121,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-122",
    "title": "Ribbed White Concrete Jar Candle",
    "name": "Ribbed White Concrete Jar Candle",
    "slug": "ribbed-white-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Minimalist fluted white concrete jar poured with 100% pure creamy soy wax for a warm, clean-burning glow.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-122-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-ribbed-white-concrete-jar-candle-1",
        "url": "/images/concrete/ribbed-white-jar-lit.webp",
        "altText": "Ribbed White Concrete Jar Candle - Pure Ivory Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-ribbed-white-concrete-jar-candle-wht",
        "sku": "RUH-122-CON-WHT",
        "name": "Pure Ivory Wax",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/ribbed-white-jar-lit.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 122,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-123",
    "title": "Concrete Lotus Pond Candle",
    "name": "Concrete Lotus Pond Candle",
    "slug": "concrete-lotus-pond-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Artisanal round concrete bowl crafted into a serene miniature lotus pond with translucent blue gel water, lily pads, pearls, and sculpted lotus blooms.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 699,
    "salePrice": 699,
    "baseMrp": 699,
    "price": 699,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-123-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 580,
    "dimensions": "5.2 x 5.2 x 2.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-concrete-lotus-pond-candle-1",
        "url": "/images/concrete/lotus-pond-aqua.webp",
        "altText": "Concrete Lotus Pond Candle - Aqua Blue Pond",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-concrete-lotus-pond-candle-2",
        "url": "/images/concrete/lotus-pond-blue-boat.webp",
        "altText": "Concrete Lotus Pond Candle - Deep Blue Pond with Boat",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-concrete-lotus-pond-candle-3",
        "url": "/images/concrete/lotus-pond-crimson.webp",
        "altText": "Concrete Lotus Pond Candle - Crimson Lotus Pond",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/concrete/lotus-pond-blue-boat.webp",
      "/images/concrete/lotus-pond-crimson.webp"
    ],
    "variants": [
      {
        "id": "var-concrete-lotus-pond-candle-aqu",
        "sku": "RUH-123-CON-AQU",
        "name": "Aqua Blue Pond",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/lotus-pond-aqua.webp"
      },
      {
        "id": "var-concrete-lotus-pond-candle-bot",
        "sku": "RUH-123-CON-BOT",
        "name": "Deep Blue Pond with Boat",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/lotus-pond-blue-boat.webp"
      },
      {
        "id": "var-concrete-lotus-pond-candle-crm",
        "sku": "RUH-123-CON-CRM",
        "name": "Crimson Lotus Pond",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/lotus-pond-crimson.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 123,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-124",
    "title": "Face Holding Concrete Vase (Pen & Brush Holder)",
    "name": "Face Holding Concrete Vase (Pen & Brush Holder)",
    "slug": "face-holding-concrete-vase",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Sculptural modern concrete face-in-hands vase—multifunctional as a makeup brush holder, pen stand, or dried floral centerpiece.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-124-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 480,
    "dimensions": "3.5 x 3.2 x 5.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-face-holding-concrete-vase-1",
        "url": "/images/concrete/face-holding-vase-1.webp",
        "altText": "Face Holding Concrete Vase (Pen & Brush Holder) - Studio Marble View",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-face-holding-concrete-vase-2",
        "url": "/images/concrete/face-holding-vase-2.webp",
        "altText": "Face Holding Concrete Vase (Pen & Brush Holder) - Floral Decor View",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/concrete/face-holding-vase-2.webp"
    ],
    "variants": [
      {
        "id": "var-face-holding-concrete-vase-brs",
        "sku": "RUH-124-CON-BRS",
        "name": "Studio Marble View",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/face-holding-vase-1.webp"
      },
      {
        "id": "var-face-holding-concrete-vase-flr",
        "sku": "RUH-124-CON-FLR",
        "name": "Floral Decor View",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/face-holding-vase-2.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 124,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-125",
    "title": "Girl with Heart Concrete Vase & Multifunctional Holder",
    "name": "Girl with Heart Concrete Vase & Multifunctional Holder",
    "slug": "girl-with-heart-concrete-vase",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Charming matte white concrete girl-with-heart planter vase—ideal for fresh blooms, desk pens, makeup brushes, or vanity storage.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-125-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 460,
    "dimensions": "3.4 x 3.2 x 5.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-girl-with-heart-concrete-vase-1",
        "url": "/images/concrete/girl-heart-vase.webp",
        "altText": "Girl with Heart Concrete Vase & Multifunctional Holder - Matte White Concrete",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-girl-with-heart-concrete-vase-wht",
        "sku": "RUH-125-CON-WHT",
        "name": "Matte White Concrete",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/girl-heart-vase.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 125,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-126",
    "title": "Floral Lotus Concrete Bowl Candle",
    "name": "Floral Lotus Concrete Bowl Candle",
    "slug": "floral-lotus-concrete-bowl-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Hand-cast lotus-petal concrete bowl poured with creamy soy wax and delicate pink cherry blossom embeds.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-126-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-floral-lotus-concrete-bowl-candle-1",
        "url": "/images/concrete/floral-lotus-jar.webp",
        "altText": "Floral Lotus Concrete Bowl Candle - Pink Cherry Blossoms",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-floral-lotus-concrete-bowl-candle-pnk",
        "sku": "RUH-126-CON-PNK",
        "name": "Pink Cherry Blossoms",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/floral-lotus-jar.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 126,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-127",
    "title": "Crimson Rose Bouquet Concrete Jar Candle",
    "name": "Crimson Rose Bouquet Concrete Jar Candle",
    "slug": "crimson-rose-bouquet-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Fluted white concrete jar topped with a rich bouquet of sculpted crimson red soy wax roses and green leaves.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-127-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-crimson-rose-bouquet-concrete-jar-candle-1",
        "url": "/images/concrete/crimson-rose-jar.webp",
        "altText": "Crimson Rose Bouquet Concrete Jar Candle - Crimson Red Roses",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-crimson-rose-bouquet-concrete-jar-candle-red",
        "sku": "RUH-127-CON-RED",
        "name": "Crimson Red Roses",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/concrete/crimson-rose-jar.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 127,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-128",
    "title": "Peony & Daisy Concrete Tray Set",
    "name": "Peony & Daisy Concrete Tray Set",
    "slug": "peony-and-daisy-concrete-tray-set",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Oval concrete tray pairing a ribbed daisy concrete jar candle with a full-bloom sculpted peony candle.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-128-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-peony-and-daisy-concrete-tray-set-1",
        "url": "/images/concrete/peony-daisy-tray-pink.webp",
        "altText": "Peony & Daisy Concrete Tray Set - Blush Pink Peony & Daisy",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-peony-and-daisy-concrete-tray-set-2",
        "url": "/images/concrete/peony-daisy-tray-ivory.webp",
        "altText": "Peony & Daisy Concrete Tray Set - Ivory White Peony & Daisy",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/concrete/peony-daisy-tray-ivory.webp"
    ],
    "variants": [
      {
        "id": "var-peony-and-daisy-concrete-tray-set-pnk",
        "sku": "RUH-128-CON-PNK",
        "name": "Blush Pink Peony & Daisy",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-daisy-tray-pink.webp"
      },
      {
        "id": "var-peony-and-daisy-concrete-tray-set-ivr",
        "sku": "RUH-128-CON-IVR",
        "name": "Ivory White Peony & Daisy",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-daisy-tray-ivory.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 128,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-129",
    "title": "Peony Concrete Jar Candle",
    "name": "Peony Concrete Jar Candle",
    "slug": "peony-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Ribbed white concrete jar crowned with a finely sculpted peony flower in Blush Pink or Butter Yellow soy wax.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-129-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-peony-concrete-jar-candle-1",
        "url": "/images/concrete/peony-jar-pink.webp",
        "altText": "Peony Concrete Jar Candle - Blush Pink Peony",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-peony-concrete-jar-candle-2",
        "url": "/images/concrete/peony-jar-yellow.webp",
        "altText": "Peony Concrete Jar Candle - Butter Yellow Peony",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/concrete/peony-jar-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-peony-concrete-jar-candle-pnk",
        "sku": "RUH-129-CON-PNK",
        "name": "Blush Pink Peony",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-jar-pink.webp"
      },
      {
        "id": "var-peony-concrete-jar-candle-ylw",
        "sku": "RUH-129-CON-YLW",
        "name": "Butter Yellow Peony",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-jar-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 129,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-130",
    "title": "Peony & Knit Heart Concrete Tray Set",
    "name": "Peony & Knit Heart Concrete Tray Set",
    "slug": "peony-and-knit-heart-concrete-tray-set",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Gold-flecked oval concrete tray pairing a knit-textured heart candle and sculpted peony blossom in five curated colorways.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-130-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-peony-and-knit-heart-concrete-tray-set-1",
        "url": "/images/concrete/peony-heart-tray-red.webp",
        "altText": "Peony & Knit Heart Concrete Tray Set - Crimson Red Trio",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-peony-and-knit-heart-concrete-tray-set-2",
        "url": "/images/concrete/peony-heart-tray-red-blue.webp",
        "altText": "Peony & Knit Heart Concrete Tray Set - Crimson Heart & Cobalt Peony",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-peony-and-knit-heart-concrete-tray-set-3",
        "url": "/images/concrete/peony-heart-tray-red-pink.webp",
        "altText": "Peony & Knit Heart Concrete Tray Set - Crimson Heart & Blush Peony",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-peony-and-knit-heart-concrete-tray-set-4",
        "url": "/images/concrete/peony-heart-tray-purple.webp",
        "altText": "Peony & Knit Heart Concrete Tray Set - Royal Purple Trio",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-peony-and-knit-heart-concrete-tray-set-5",
        "url": "/images/concrete/peony-heart-tray-mocha.webp",
        "altText": "Peony & Knit Heart Concrete Tray Set - Mocha Beige Trio",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/concrete/peony-heart-tray-red-blue.webp",
      "/images/concrete/peony-heart-tray-red-pink.webp",
      "/images/concrete/peony-heart-tray-purple.webp",
      "/images/concrete/peony-heart-tray-mocha.webp"
    ],
    "variants": [
      {
        "id": "var-peony-and-knit-heart-concrete-tray-set-red",
        "sku": "RUH-130-CON-RED",
        "name": "Crimson Red Trio",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-heart-tray-red.webp"
      },
      {
        "id": "var-peony-and-knit-heart-concrete-tray-set-rbl",
        "sku": "RUH-130-CON-RBL",
        "name": "Crimson Heart & Cobalt Peony",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-heart-tray-red-blue.webp"
      },
      {
        "id": "var-peony-and-knit-heart-concrete-tray-set-rpk",
        "sku": "RUH-130-CON-RPK",
        "name": "Crimson Heart & Blush Peony",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-heart-tray-red-pink.webp"
      },
      {
        "id": "var-peony-and-knit-heart-concrete-tray-set-prp",
        "sku": "RUH-130-CON-PRP",
        "name": "Royal Purple Trio",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-heart-tray-purple.webp"
      },
      {
        "id": "var-peony-and-knit-heart-concrete-tray-set-mch",
        "sku": "RUH-130-CON-MCH",
        "name": "Mocha Beige Trio",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/concrete/peony-heart-tray-mocha.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 130,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-131",
    "title": "Seven Rose Concrete Bowl Candle",
    "name": "Seven Rose Concrete Bowl Candle",
    "slug": "seven-rose-concrete-bowl-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Wide smooth concrete bowl filled with soy wax and seven sculpted rose buds across four timeless hues.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-131-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 520,
    "dimensions": "5.0 x 5.0 x 2.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-seven-rose-concrete-bowl-candle-1",
        "url": "/images/concrete/seven-rose-bowl-ivory.webp",
        "altText": "Seven Rose Concrete Bowl Candle - Ivory White Roses",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-seven-rose-concrete-bowl-candle-2",
        "url": "/images/concrete/seven-rose-bowl-lavender.webp",
        "altText": "Seven Rose Concrete Bowl Candle - Lavender Purple Roses",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-seven-rose-concrete-bowl-candle-3",
        "url": "/images/concrete/seven-rose-bowl-orange.webp",
        "altText": "Seven Rose Concrete Bowl Candle - Burnt Orange Roses",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-seven-rose-concrete-bowl-candle-4",
        "url": "/images/concrete/seven-rose-bowl-red.webp",
        "altText": "Seven Rose Concrete Bowl Candle - Crimson Red Roses",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/concrete/seven-rose-bowl-lavender.webp",
      "/images/concrete/seven-rose-bowl-orange.webp",
      "/images/concrete/seven-rose-bowl-red.webp"
    ],
    "variants": [
      {
        "id": "var-seven-rose-concrete-bowl-candle-ivr",
        "sku": "RUH-131-CON-IVR",
        "name": "Ivory White Roses",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/seven-rose-bowl-ivory.webp"
      },
      {
        "id": "var-seven-rose-concrete-bowl-candle-lav",
        "sku": "RUH-131-CON-LAV",
        "name": "Lavender Purple Roses",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/seven-rose-bowl-lavender.webp"
      },
      {
        "id": "var-seven-rose-concrete-bowl-candle-org",
        "sku": "RUH-131-CON-ORG",
        "name": "Burnt Orange Roses",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/seven-rose-bowl-orange.webp"
      },
      {
        "id": "var-seven-rose-concrete-bowl-candle-red",
        "sku": "RUH-131-CON-RED",
        "name": "Crimson Red Roses",
        "price": 599,
        "mrp": 599,
        "stock": 25,
        "imageUrl": "/images/concrete/seven-rose-bowl-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 131,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-132",
    "title": "Small Tulip Concrete Jar Candle",
    "name": "Small Tulip Concrete Jar Candle",
    "slug": "small-tulip-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Fluted white concrete jar bursting with three sculpted tulip buds and green leaf accents in four vibrant shades.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-132-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-small-tulip-concrete-jar-candle-1",
        "url": "/images/concrete/small-tulip-jar-pink.webp",
        "altText": "Small Tulip Concrete Jar Candle - Blush Pink Tulips",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-small-tulip-concrete-jar-candle-2",
        "url": "/images/concrete/small-tulip-jar-red.webp",
        "altText": "Small Tulip Concrete Jar Candle - Crimson Red Tulips",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-small-tulip-concrete-jar-candle-3",
        "url": "/images/concrete/small-tulip-jar-orange.webp",
        "altText": "Small Tulip Concrete Jar Candle - Marigold Orange Tulips",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-small-tulip-concrete-jar-candle-4",
        "url": "/images/concrete/small-tulip-jar-amber.webp",
        "altText": "Small Tulip Concrete Jar Candle - Golden Amber Tulips",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/concrete/small-tulip-jar-red.webp",
      "/images/concrete/small-tulip-jar-orange.webp",
      "/images/concrete/small-tulip-jar-amber.webp"
    ],
    "variants": [
      {
        "id": "var-small-tulip-concrete-jar-candle-pnk",
        "sku": "RUH-132-CON-PNK",
        "name": "Blush Pink Tulips",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/small-tulip-jar-pink.webp"
      },
      {
        "id": "var-small-tulip-concrete-jar-candle-red",
        "sku": "RUH-132-CON-RED",
        "name": "Crimson Red Tulips",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/small-tulip-jar-red.webp"
      },
      {
        "id": "var-small-tulip-concrete-jar-candle-org",
        "sku": "RUH-132-CON-ORG",
        "name": "Marigold Orange Tulips",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/small-tulip-jar-orange.webp"
      },
      {
        "id": "var-small-tulip-concrete-jar-candle-amb",
        "sku": "RUH-132-CON-AMB",
        "name": "Golden Amber Tulips",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/small-tulip-jar-amber.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 132,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-133",
    "title": "Teddy & Daisy Concrete Jar Candle",
    "name": "Teddy & Daisy Concrete Jar Candle",
    "slug": "teddy-and-daisy-concrete-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Playful ribbed concrete jar topped with a miniature soy wax teddy bear and sculpted daisy flower.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-133-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 320,
    "dimensions": "3.5 x 3.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-teddy-and-daisy-concrete-jar-candle-1",
        "url": "/images/concrete/teddy-jar-blue.webp",
        "altText": "Teddy & Daisy Concrete Jar Candle - Sky Blue Teddy & Daisy",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-teddy-and-daisy-concrete-jar-candle-2",
        "url": "/images/concrete/teddy-jar-mocha.webp",
        "altText": "Teddy & Daisy Concrete Jar Candle - Mocha Brown Teddy & Daisy",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-teddy-and-daisy-concrete-jar-candle-3",
        "url": "/images/concrete/teddy-jar-red.webp",
        "altText": "Teddy & Daisy Concrete Jar Candle - Crimson Red Teddy & Daisy",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-teddy-and-daisy-concrete-jar-candle-4",
        "url": "/images/concrete/teddy-jar-yellow.webp",
        "altText": "Teddy & Daisy Concrete Jar Candle - Marigold Yellow Teddy & Daisy",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/concrete/teddy-jar-mocha.webp",
      "/images/concrete/teddy-jar-red.webp",
      "/images/concrete/teddy-jar-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-teddy-and-daisy-concrete-jar-candle-blu",
        "sku": "RUH-133-CON-BLU",
        "name": "Sky Blue Teddy & Daisy",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/teddy-jar-blue.webp"
      },
      {
        "id": "var-teddy-and-daisy-concrete-jar-candle-mch",
        "sku": "RUH-133-CON-MCH",
        "name": "Mocha Brown Teddy & Daisy",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/teddy-jar-mocha.webp"
      },
      {
        "id": "var-teddy-and-daisy-concrete-jar-candle-red",
        "sku": "RUH-133-CON-RED",
        "name": "Crimson Red Teddy & Daisy",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/teddy-jar-red.webp"
      },
      {
        "id": "var-teddy-and-daisy-concrete-jar-candle-ylw",
        "sku": "RUH-133-CON-YLW",
        "name": "Marigold Yellow Teddy & Daisy",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/concrete/teddy-jar-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 133,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-134",
    "title": "Tulip Bouquet Concrete Bowl Candle",
    "name": "Tulip Bouquet Concrete Bowl Candle",
    "slug": "tulip-bouquet-concrete-bowl-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Oversized smooth white concrete bowl filled with a lush bouquet of sculpted tulip candles in five curated colorways.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place concrete jar on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 699,
    "salePrice": 699,
    "baseMrp": 699,
    "price": 699,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-134-CON",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Concrete Jar Candles",
      "Indian Home Decor"
    ],
    "weightInGrams": 620,
    "dimensions": "5.5 x 5.5 x 2.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-tulip-bouquet-concrete-bowl-candle-1",
        "url": "/images/concrete/tulip-bowl-red.webp",
        "altText": "Tulip Bouquet Concrete Bowl Candle - Crimson Red Tulips",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-concrete-bowl-candle-2",
        "url": "/images/concrete/tulip-bowl-pink.webp",
        "altText": "Tulip Bouquet Concrete Bowl Candle - Blush Pink Tulips",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-tulip-bouquet-concrete-bowl-candle-3",
        "url": "/images/concrete/tulip-bowl-orange.webp",
        "altText": "Tulip Bouquet Concrete Bowl Candle - Terracotta Orange Tulips",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-tulip-bouquet-concrete-bowl-candle-4",
        "url": "/images/concrete/tulip-bowl-ivory.webp",
        "altText": "Tulip Bouquet Concrete Bowl Candle - Ivory White Tulips",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-tulip-bouquet-concrete-bowl-candle-5",
        "url": "/images/concrete/tulip-bowl-rainbow.webp",
        "altText": "Tulip Bouquet Concrete Bowl Candle - Pastel Rainbow Tulips",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/concrete/tulip-bowl-pink.webp",
      "/images/concrete/tulip-bowl-orange.webp",
      "/images/concrete/tulip-bowl-ivory.webp",
      "/images/concrete/tulip-bowl-rainbow.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-concrete-bowl-candle-red",
        "sku": "RUH-134-CON-RED",
        "name": "Crimson Red Tulips",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/tulip-bowl-red.webp"
      },
      {
        "id": "var-tulip-bouquet-concrete-bowl-candle-pnk",
        "sku": "RUH-134-CON-PNK",
        "name": "Blush Pink Tulips",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/tulip-bowl-pink.webp"
      },
      {
        "id": "var-tulip-bouquet-concrete-bowl-candle-org",
        "sku": "RUH-134-CON-ORG",
        "name": "Terracotta Orange Tulips",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/tulip-bowl-orange.webp"
      },
      {
        "id": "var-tulip-bouquet-concrete-bowl-candle-ivr",
        "sku": "RUH-134-CON-IVR",
        "name": "Ivory White Tulips",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/tulip-bowl-ivory.webp"
      },
      {
        "id": "var-tulip-bouquet-concrete-bowl-candle-rnb",
        "sku": "RUH-134-CON-RNB",
        "name": "Pastel Rainbow Tulips",
        "price": 699,
        "mrp": 699,
        "stock": 25,
        "imageUrl": "/images/concrete/tulip-bowl-rainbow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 134,
    "createdAt": "2026-12-27T08:15:00.000Z"
  },
  {
    "id": "prod-ruh-135",
    "title": "Rainbow Arch Ribbed Pillar Candle",
    "name": "Rainbow Arch Ribbed Pillar Candle",
    "slug": "rainbow-arch-ribbed-pillar-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Modern architectural rainbow-arch ribbed pillar candle hand-poured in 100% pure soy wax. A minimalist sculptural statement piece available in Blush Rose Pink, Crimson Red, Terracotta Rust, Cobalt Blue, and Ivory White.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 349,
    "salePrice": 349,
    "baseMrp": 349,
    "price": 349,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-135-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Floral Candles",
      "Sculptural Candle"
    ],
    "weightInGrams": 260,
    "dimensions": "3.0 x 2.0 x 4.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-1",
        "url": "/images/floral/rainbow-arch-pink.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Blush Rose Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-2",
        "url": "/images/floral/rainbow-arch-red.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-3",
        "url": "/images/floral/rainbow-arch-terracotta.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Terracotta Rust",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-4",
        "url": "/images/floral/rainbow-arch-blue.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-5",
        "url": "/images/floral/rainbow-arch-ivory-floral.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Ivory White",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-6",
        "url": "/images/floral/rainbow-arch-ivory.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Ivory White (Classic)",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-rainbow-arch-ribbed-pillar-candle-7",
        "url": "/images/floral/rainbow-arch-ivory-rose.webp",
        "altText": "Rainbow Arch Ribbed Pillar Candle - Ivory White (Minimal)",
        "isPrimary": false,
        "sortOrder": 7
      }
    ],
    "gallery": [
      "/images/floral/rainbow-arch-red.webp",
      "/images/floral/rainbow-arch-terracotta.webp",
      "/images/floral/rainbow-arch-blue.webp",
      "/images/floral/rainbow-arch-ivory-floral.webp",
      "/images/floral/rainbow-arch-ivory.webp",
      "/images/floral/rainbow-arch-ivory-rose.webp"
    ],
    "variants": [
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-pnk",
        "sku": "RUH-135-FLO-PNK",
        "name": "Blush Rose Pink",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-pink.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-red",
        "sku": "RUH-135-FLO-RED",
        "name": "Crimson Red",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-red.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-ter",
        "sku": "RUH-135-FLO-TER",
        "name": "Terracotta Rust",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-terracotta.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-blu",
        "sku": "RUH-135-FLO-BLU",
        "name": "Cobalt Blue",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-blue.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-ivr",
        "sku": "RUH-135-FLO-IVR",
        "name": "Ivory White",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-ivory-floral.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-ivc",
        "sku": "RUH-135-FLO-IVC",
        "name": "Ivory White (Classic)",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-ivory.webp"
      },
      {
        "id": "var-rainbow-arch-ribbed-pillar-candle-ivs",
        "sku": "RUH-135-FLO-IVS",
        "name": "Ivory White (Minimal)",
        "price": 349,
        "mrp": 349,
        "stock": 25,
        "imageUrl": "/images/floral/rainbow-arch-ivory-rose.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 135,
    "createdAt": "2026-12-30T16:10:00.000Z"
  },
  {
    "id": "prod-ruh-136",
    "title": "Small Bubble Candle (Set of 4)",
    "name": "Small Bubble Candle (Set of 4)",
    "slug": "small-bubble-candle-set-of-4",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Gift-ready keepsake box of four mini 2×2×2 soy wax bubble candles tied with satin ribbon. Choose from Blush & Ivory, Pastel Mix, Vibrant Mix, Crimson Red, or Red & Ivory.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place candle on a heat-safe coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-136-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Floral Candles",
      "Sculptural Candle"
    ],
    "weightInGrams": 260,
    "dimensions": "3.0 x 2.0 x 4.8 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-small-bubble-candle-set-of-4-1",
        "url": "/images/floral/small-bubble-box-pink-ivory.webp",
        "altText": "Small Bubble Candle (Set of 4) - Blush Pink & Ivory (Set of 4)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-small-bubble-candle-set-of-4-2",
        "url": "/images/floral/small-bubble-box-pastel.webp",
        "altText": "Small Bubble Candle (Set of 4) - Pastel Lilac, Peach & Sage",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-small-bubble-candle-set-of-4-3",
        "url": "/images/floral/small-bubble-box-vibrant.webp",
        "altText": "Small Bubble Candle (Set of 4) - Emerald, Coral, Blue & Yellow",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-small-bubble-candle-set-of-4-4",
        "url": "/images/floral/small-bubble-box-red.webp",
        "altText": "Small Bubble Candle (Set of 4) - Crimson Red (Set of 4)",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-small-bubble-candle-set-of-4-5",
        "url": "/images/floral/small-bubble-box-red-ivory.webp",
        "altText": "Small Bubble Candle (Set of 4) - Crimson Red & Ivory (Set of 4)",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-small-bubble-candle-set-of-4-6",
        "url": "/images/floral/small-bubble-whitebox-pink-ivory.webp",
        "altText": "Small Bubble Candle (Set of 4) - Blush & Ivory (White Box)",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/floral/small-bubble-box-pastel.webp",
      "/images/floral/small-bubble-box-vibrant.webp",
      "/images/floral/small-bubble-box-red.webp",
      "/images/floral/small-bubble-box-red-ivory.webp",
      "/images/floral/small-bubble-whitebox-pink-ivory.webp"
    ],
    "variants": [
      {
        "id": "var-small-bubble-candle-set-of-4-pki",
        "sku": "RUH-136-FLO-PKI",
        "name": "Blush Pink & Ivory (Set of 4)",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-box-pink-ivory.webp"
      },
      {
        "id": "var-small-bubble-candle-set-of-4-pst",
        "sku": "RUH-136-FLO-PST",
        "name": "Pastel Lilac, Peach & Sage",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-box-pastel.webp"
      },
      {
        "id": "var-small-bubble-candle-set-of-4-vbr",
        "sku": "RUH-136-FLO-VBR",
        "name": "Emerald, Coral, Blue & Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-box-vibrant.webp"
      },
      {
        "id": "var-small-bubble-candle-set-of-4-red",
        "sku": "RUH-136-FLO-RED",
        "name": "Crimson Red (Set of 4)",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-box-red.webp"
      },
      {
        "id": "var-small-bubble-candle-set-of-4-rdi",
        "sku": "RUH-136-FLO-RDI",
        "name": "Crimson Red & Ivory (Set of 4)",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-box-red-ivory.webp"
      },
      {
        "id": "var-small-bubble-candle-set-of-4-wbx",
        "sku": "RUH-136-FLO-WBX",
        "name": "Blush & Ivory (White Box)",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/floral/small-bubble-whitebox-pink-ivory.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 136,
    "createdAt": "2026-12-30T16:10:00.000Z"
  },
  {
    "id": "prod-ruh-137",
    "title": "Sober Daisy Glass Jar Candle",
    "name": "Sober Daisy Glass Jar Candle",
    "slug": "sober-daisy-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Tinted pastel glass votive candle topped with a crisp white sculpted daisy flower and matching colored center. Available in Blush Pink, Butter Yellow, Tangerine Coral, Lavender Purple, Crimson Red, and Sage Green.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-137-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-sober-daisy-glass-jar-candle-1",
        "url": "/images/glass/sober-daisy-pink.webp",
        "altText": "Sober Daisy Glass Jar Candle - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-2",
        "url": "/images/glass/sober-daisy-yellow.webp",
        "altText": "Sober Daisy Glass Jar Candle - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-3",
        "url": "/images/glass/sober-daisy-orange.webp",
        "altText": "Sober Daisy Glass Jar Candle - Tangerine Coral",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-4",
        "url": "/images/glass/sober-daisy-purple.webp",
        "altText": "Sober Daisy Glass Jar Candle - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-5",
        "url": "/images/glass/sober-daisy-red.webp",
        "altText": "Sober Daisy Glass Jar Candle - Crimson Red",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-6",
        "url": "/images/glass/sober-daisy-green.webp",
        "altText": "Sober Daisy Glass Jar Candle - Sage Green",
        "isPrimary": false,
        "sortOrder": 6
      },
      {
        "id": "img-sober-daisy-glass-jar-candle-7",
        "url": "/images/glass/sober-daisy-assorted.webp",
        "altText": "Sober Daisy Glass Jar Candle - Pastel Collection View",
        "isPrimary": false,
        "sortOrder": 7
      }
    ],
    "gallery": [
      "/images/glass/sober-daisy-yellow.webp",
      "/images/glass/sober-daisy-orange.webp",
      "/images/glass/sober-daisy-purple.webp",
      "/images/glass/sober-daisy-red.webp",
      "/images/glass/sober-daisy-green.webp",
      "/images/glass/sober-daisy-assorted.webp"
    ],
    "variants": [
      {
        "id": "var-sober-daisy-glass-jar-candle-pnk",
        "sku": "RUH-137-GLS-PNK",
        "name": "Blush Pink",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-pink.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-ylw",
        "sku": "RUH-137-GLS-YLW",
        "name": "Butter Yellow",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-yellow.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-org",
        "sku": "RUH-137-GLS-ORG",
        "name": "Tangerine Coral",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-orange.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-prp",
        "sku": "RUH-137-GLS-PRP",
        "name": "Lavender Purple",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-purple.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-red",
        "sku": "RUH-137-GLS-RED",
        "name": "Crimson Red",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-red.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-grn",
        "sku": "RUH-137-GLS-GRN",
        "name": "Sage Green",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-green.webp"
      },
      {
        "id": "var-sober-daisy-glass-jar-candle-ast",
        "sku": "RUH-137-GLS-AST",
        "name": "Pastel Collection View",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sober-daisy-assorted.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 137,
    "createdAt": "2026-12-30T16:30:00.000Z"
  },
  {
    "id": "prod-ruh-138",
    "title": "Sunflower Glass Jar Candle",
    "name": "Sunflower Glass Jar Candle",
    "slug": "sunflower-glass-jar-candle",
    "subtitle": "Glass Jar Candles · 100% Pure Soy Wax",
    "description": "Clear glass votive filled with creamy ivory soy wax and crowned with a vibrant golden-yellow sculpted sunflower bloom.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax pool to reach the jar edges on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in cushioned honeycomb wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-138-GLS",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Glass Jar Candles",
      "Botanical Candle"
    ],
    "weightInGrams": 280,
    "dimensions": "3.2 x 3.2 x 3.2 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-2",
    "categoryName": "Glass Jar Candles",
    "categorySlug": "glass-jar-candles",
    "images": [
      {
        "id": "img-sunflower-glass-jar-candle-1",
        "url": "/images/glass/sunflower-glass-jar.webp",
        "altText": "Sunflower Glass Jar Candle - Golden Sunflower",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-sunflower-glass-jar-candle-sun",
        "sku": "RUH-138-GLS-SUN",
        "name": "Golden Sunflower",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/images/glass/sunflower-glass-jar.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 138,
    "createdAt": "2026-12-30T16:30:00.000Z"
  },
  {
    "id": "prod-ruh-139",
    "title": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener",
    "name": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener",
    "slug": "blossom-soy-wax-sachet-wardrobe-freshener",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Hand-poured rectangular soy wax wardrobe tablet adorned with sculpted cherry blossoms and a rustic jute hanging cord.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-139-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-blossom-soy-wax-sachet-wardrobe-freshener-1",
        "url": "/images/sachets/blossom-sachet-pink.webp",
        "altText": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-blossom-soy-wax-sachet-wardrobe-freshener-2",
        "url": "/images/sachets/blossom-sachet-blue.webp",
        "altText": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener - Periwinkle Blue",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-blossom-soy-wax-sachet-wardrobe-freshener-3",
        "url": "/images/sachets/blossom-sachet-yellow.webp",
        "altText": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-blossom-soy-wax-sachet-wardrobe-freshener-4",
        "url": "/images/sachets/blossom-sachet-purple.webp",
        "altText": "Blossom Soy Wax Sachet – Wardrobe & Closet Freshener - Magenta Purple",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/sachets/blossom-sachet-blue.webp",
      "/images/sachets/blossom-sachet-yellow.webp",
      "/images/sachets/blossom-sachet-purple.webp"
    ],
    "variants": [
      {
        "id": "var-blossom-soy-wax-sachet-wardrobe-freshener-pnk",
        "sku": "RUH-139-SAC-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/blossom-sachet-pink.webp"
      },
      {
        "id": "var-blossom-soy-wax-sachet-wardrobe-freshener-blu",
        "sku": "RUH-139-SAC-BLU",
        "name": "Periwinkle Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/blossom-sachet-blue.webp"
      },
      {
        "id": "var-blossom-soy-wax-sachet-wardrobe-freshener-ylw",
        "sku": "RUH-139-SAC-YLW",
        "name": "Butter Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/blossom-sachet-yellow.webp"
      },
      {
        "id": "var-blossom-soy-wax-sachet-wardrobe-freshener-prp",
        "sku": "RUH-139-SAC-PRP",
        "name": "Magenta Purple",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/blossom-sachet-purple.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 139,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-140",
    "title": "Hexagon Floral Wardrobe Wax Sachet",
    "name": "Hexagon Floral Wardrobe Wax Sachet",
    "slug": "hexagon-floral-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Chic hexagonal soy wax closet freshener crowned with a cluster of delicate hydrangea blooms and satin ribbon.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-140-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-hexagon-floral-wardrobe-wax-sachet-1",
        "url": "/images/sachets/hex-floral-pink.webp",
        "altText": "Hexagon Floral Wardrobe Wax Sachet - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-hexagon-floral-wardrobe-wax-sachet-2",
        "url": "/images/sachets/hex-floral-blue.webp",
        "altText": "Hexagon Floral Wardrobe Wax Sachet - Sky Blue",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-hexagon-floral-wardrobe-wax-sachet-3",
        "url": "/images/sachets/hex-floral-red.webp",
        "altText": "Hexagon Floral Wardrobe Wax Sachet - Crimson Red",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-hexagon-floral-wardrobe-wax-sachet-4",
        "url": "/images/sachets/hex-floral-purple.webp",
        "altText": "Hexagon Floral Wardrobe Wax Sachet - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-hexagon-floral-wardrobe-wax-sachet-5",
        "url": "/images/sachets/hex-floral-yellow.webp",
        "altText": "Hexagon Floral Wardrobe Wax Sachet - Sunny Yellow",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/sachets/hex-floral-blue.webp",
      "/images/sachets/hex-floral-red.webp",
      "/images/sachets/hex-floral-purple.webp",
      "/images/sachets/hex-floral-yellow.webp"
    ],
    "variants": [
      {
        "id": "var-hexagon-floral-wardrobe-wax-sachet-pnk",
        "sku": "RUH-140-SAC-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/hex-floral-pink.webp"
      },
      {
        "id": "var-hexagon-floral-wardrobe-wax-sachet-blu",
        "sku": "RUH-140-SAC-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/hex-floral-blue.webp"
      },
      {
        "id": "var-hexagon-floral-wardrobe-wax-sachet-red",
        "sku": "RUH-140-SAC-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/hex-floral-red.webp"
      },
      {
        "id": "var-hexagon-floral-wardrobe-wax-sachet-prp",
        "sku": "RUH-140-SAC-PRP",
        "name": "Lavender Purple",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/hex-floral-purple.webp"
      },
      {
        "id": "var-hexagon-floral-wardrobe-wax-sachet-ylw",
        "sku": "RUH-140-SAC-YLW",
        "name": "Sunny Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/hex-floral-yellow.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 140,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-141",
    "title": "Round Floral Wardrobe Wax Sachet",
    "name": "Round Floral Wardrobe Wax Sachet",
    "slug": "round-floral-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Circular botanical soy wax tablet sculpted with blooming floral petals, pearl centers, and matching satin ribbon.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-141-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-round-floral-wardrobe-wax-sachet-1",
        "url": "/images/sachets/round-floral-pink.webp",
        "altText": "Round Floral Wardrobe Wax Sachet - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-round-floral-wardrobe-wax-sachet-2",
        "url": "/images/sachets/round-floral-red.webp",
        "altText": "Round Floral Wardrobe Wax Sachet - Crimson Red",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-round-floral-wardrobe-wax-sachet-3",
        "url": "/images/sachets/round-floral-blue.webp",
        "altText": "Round Floral Wardrobe Wax Sachet - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-round-floral-wardrobe-wax-sachet-4",
        "url": "/images/sachets/round-floral-yellow.webp",
        "altText": "Round Floral Wardrobe Wax Sachet - Butter Yellow",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-round-floral-wardrobe-wax-sachet-5",
        "url": "/images/sachets/round-floral-lavender.webp",
        "altText": "Round Floral Wardrobe Wax Sachet - Pastel Lavender",
        "isPrimary": false,
        "sortOrder": 5
      }
    ],
    "gallery": [
      "/images/sachets/round-floral-red.webp",
      "/images/sachets/round-floral-blue.webp",
      "/images/sachets/round-floral-yellow.webp",
      "/images/sachets/round-floral-lavender.webp"
    ],
    "variants": [
      {
        "id": "var-round-floral-wardrobe-wax-sachet-pnk",
        "sku": "RUH-141-SAC-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-floral-pink.webp"
      },
      {
        "id": "var-round-floral-wardrobe-wax-sachet-red",
        "sku": "RUH-141-SAC-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-floral-red.webp"
      },
      {
        "id": "var-round-floral-wardrobe-wax-sachet-blu",
        "sku": "RUH-141-SAC-BLU",
        "name": "Cobalt Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-floral-blue.webp"
      },
      {
        "id": "var-round-floral-wardrobe-wax-sachet-ylw",
        "sku": "RUH-141-SAC-YLW",
        "name": "Butter Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-floral-yellow.webp"
      },
      {
        "id": "var-round-floral-wardrobe-wax-sachet-lav",
        "sku": "RUH-141-SAC-LAV",
        "name": "Pastel Lavender",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-floral-lavender.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 141,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-142",
    "title": "Rose Petal Botanical Wax Sachet",
    "name": "Rose Petal Botanical Wax Sachet",
    "slug": "rose-petal-botanical-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Artisanal soy wax wardrobe freshener embedded with real dried crimson rose petals for a gentle, natural floral aroma.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-142-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-rose-petal-botanical-wax-sachet-1",
        "url": "/images/sachets/rose-petal-rect.webp",
        "altText": "Rose Petal Botanical Wax Sachet - Rectangular (Dried Rose Petals)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-rose-petal-botanical-wax-sachet-2",
        "url": "/images/sachets/rose-petal-oval.webp",
        "altText": "Rose Petal Botanical Wax Sachet - Oval (Pressed Rose Petals)",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/sachets/rose-petal-oval.webp"
    ],
    "variants": [
      {
        "id": "var-rose-petal-botanical-wax-sachet-rct",
        "sku": "RUH-142-SAC-RCT",
        "name": "Rectangular (Dried Rose Petals)",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/rose-petal-rect.webp"
      },
      {
        "id": "var-rose-petal-botanical-wax-sachet-ovl",
        "sku": "RUH-142-SAC-OVL",
        "name": "Oval (Pressed Rose Petals)",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/rose-petal-oval.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 142,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-143",
    "title": "Round Daisy Wardrobe Wax Sachet",
    "name": "Round Daisy Wardrobe Wax Sachet",
    "slug": "round-daisy-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Round scented soy wax closet freshener featuring a crisp raised daisy flower across six vibrant pastel and jewel shades.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-143-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-1",
        "url": "/images/sachets/round-daisy-white.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Ivory White",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-2",
        "url": "/images/sachets/round-daisy-pink.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Blush Pink",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-3",
        "url": "/images/sachets/round-daisy-green.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Forest Green",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-4",
        "url": "/images/sachets/round-daisy-blue.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 4
      },
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-5",
        "url": "/images/sachets/round-daisy-red.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Crimson Red",
        "isPrimary": false,
        "sortOrder": 5
      },
      {
        "id": "img-round-daisy-wardrobe-wax-sachet-6",
        "url": "/images/sachets/round-daisy-sky-base.webp",
        "altText": "Round Daisy Wardrobe Wax Sachet - Sky Blue Base & White Daisy",
        "isPrimary": false,
        "sortOrder": 6
      }
    ],
    "gallery": [
      "/images/sachets/round-daisy-pink.webp",
      "/images/sachets/round-daisy-green.webp",
      "/images/sachets/round-daisy-blue.webp",
      "/images/sachets/round-daisy-red.webp",
      "/images/sachets/round-daisy-sky-base.webp"
    ],
    "variants": [
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-wht",
        "sku": "RUH-143-SAC-WHT",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-white.webp"
      },
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-pnk",
        "sku": "RUH-143-SAC-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-pink.webp"
      },
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-grn",
        "sku": "RUH-143-SAC-GRN",
        "name": "Forest Green",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-green.webp"
      },
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-blu",
        "sku": "RUH-143-SAC-BLU",
        "name": "Cobalt Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-blue.webp"
      },
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-red",
        "sku": "RUH-143-SAC-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-red.webp"
      },
      {
        "id": "var-round-daisy-wardrobe-wax-sachet-sky",
        "sku": "RUH-143-SAC-SKY",
        "name": "Sky Blue Base & White Daisy",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/round-daisy-sky-base.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 143,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-144",
    "title": "Daisy Tray Wardrobe Wax Sachet",
    "name": "Daisy Tray Wardrobe Wax Sachet",
    "slug": "daisy-tray-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Minimalist rectangular soy wax wardrobe bar accented with a centered sculpted daisy blossom and natural twine.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-144-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-daisy-tray-wardrobe-wax-sachet-1",
        "url": "/images/sachets/daisy-tray-pink.webp",
        "altText": "Daisy Tray Wardrobe Wax Sachet - Blush Pink",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-tray-wardrobe-wax-sachet-2",
        "url": "/images/sachets/daisy-tray-red.webp",
        "altText": "Daisy Tray Wardrobe Wax Sachet - Crimson Red",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-tray-wardrobe-wax-sachet-3",
        "url": "/images/sachets/daisy-tray-yellow.webp",
        "altText": "Daisy Tray Wardrobe Wax Sachet - Marigold Yellow",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-tray-wardrobe-wax-sachet-4",
        "url": "/images/sachets/daisy-tray-blue.webp",
        "altText": "Daisy Tray Wardrobe Wax Sachet - Sky Blue",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/sachets/daisy-tray-red.webp",
      "/images/sachets/daisy-tray-yellow.webp",
      "/images/sachets/daisy-tray-blue.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-tray-wardrobe-wax-sachet-pnk",
        "sku": "RUH-144-SAC-PNK",
        "name": "Blush Pink",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-tray-pink.webp"
      },
      {
        "id": "var-daisy-tray-wardrobe-wax-sachet-red",
        "sku": "RUH-144-SAC-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-tray-red.webp"
      },
      {
        "id": "var-daisy-tray-wardrobe-wax-sachet-ylw",
        "sku": "RUH-144-SAC-YLW",
        "name": "Marigold Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-tray-yellow.webp"
      },
      {
        "id": "var-daisy-tray-wardrobe-wax-sachet-blu",
        "sku": "RUH-144-SAC-BLU",
        "name": "Sky Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-tray-blue.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 144,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-145",
    "title": "Half-Daisy Pearl Wardrobe Wax Sachet",
    "name": "Half-Daisy Pearl Wardrobe Wax Sachet",
    "slug": "half-daisy-pearl-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Ivory soy wax tablet decorated with a half-moon sculpted daisy flower, pearl studs, and matching satin ribbon.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-145-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-half-daisy-pearl-wardrobe-wax-sachet-1",
        "url": "/images/sachets/half-daisy-yellow.webp",
        "altText": "Half-Daisy Pearl Wardrobe Wax Sachet - Mustard Yellow",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-half-daisy-pearl-wardrobe-wax-sachet-2",
        "url": "/images/sachets/half-daisy-blue.webp",
        "altText": "Half-Daisy Pearl Wardrobe Wax Sachet - Cobalt Blue",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-half-daisy-pearl-wardrobe-wax-sachet-3",
        "url": "/images/sachets/half-daisy-purple.webp",
        "altText": "Half-Daisy Pearl Wardrobe Wax Sachet - Lavender Purple",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-half-daisy-pearl-wardrobe-wax-sachet-4",
        "url": "/images/sachets/half-daisy-red.webp",
        "altText": "Half-Daisy Pearl Wardrobe Wax Sachet - Crimson Red",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/sachets/half-daisy-blue.webp",
      "/images/sachets/half-daisy-purple.webp",
      "/images/sachets/half-daisy-red.webp"
    ],
    "variants": [
      {
        "id": "var-half-daisy-pearl-wardrobe-wax-sachet-ylw",
        "sku": "RUH-145-SAC-YLW",
        "name": "Mustard Yellow",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/half-daisy-yellow.webp"
      },
      {
        "id": "var-half-daisy-pearl-wardrobe-wax-sachet-blu",
        "sku": "RUH-145-SAC-BLU",
        "name": "Cobalt Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/half-daisy-blue.webp"
      },
      {
        "id": "var-half-daisy-pearl-wardrobe-wax-sachet-prp",
        "sku": "RUH-145-SAC-PRP",
        "name": "Lavender Purple",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/half-daisy-purple.webp"
      },
      {
        "id": "var-half-daisy-pearl-wardrobe-wax-sachet-red",
        "sku": "RUH-145-SAC-RED",
        "name": "Crimson Red",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/half-daisy-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 145,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-146",
    "title": "Daisy Wardrobe Wax Sachet (Set of 2)",
    "name": "Daisy Wardrobe Wax Sachet (Set of 2)",
    "slug": "daisy-wardrobe-wax-sachet-set-of-2",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Ruhara signature gift-carded pair of dual-daisy soy wax wardrobe fresheners—ideal for gifting and linen closets.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-146-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-daisy-wardrobe-wax-sachet-set-of-2-1",
        "url": "/images/sachets/daisy-set2-marigold-lavender.webp",
        "altText": "Daisy Wardrobe Wax Sachet (Set of 2) - Marigold & Lavender (Set of 2)",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-wardrobe-wax-sachet-set-of-2-2",
        "url": "/images/sachets/daisy-set2-pink-white.webp",
        "altText": "Daisy Wardrobe Wax Sachet (Set of 2) - Pink & White (Set of 2)",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/sachets/daisy-set2-pink-white.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-wardrobe-wax-sachet-set-of-2-mlv",
        "sku": "RUH-146-SAC-MLV",
        "name": "Marigold & Lavender (Set of 2)",
        "price": 299,
        "mrp": 299,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-set2-marigold-lavender.webp"
      },
      {
        "id": "var-daisy-wardrobe-wax-sachet-set-of-2-pkw",
        "sku": "RUH-146-SAC-PKW",
        "name": "Pink & White (Set of 2)",
        "price": 299,
        "mrp": 299,
        "stock": 30,
        "imageUrl": "/images/sachets/daisy-set2-pink-white.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 146,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-147",
    "title": "Lotus Round Ribbon Wax Sachet",
    "name": "Lotus Round Ribbon Wax Sachet",
    "slug": "lotus-round-ribbon-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Round ivory soy wax tablet crowned with a layered sacred lotus blossom and silky cream ribbon.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-147-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-lotus-round-ribbon-wax-sachet-1",
        "url": "/images/sachets/lotus-sachet-pink.webp",
        "altText": "Lotus Round Ribbon Wax Sachet - Blush Pink Lotus",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-lotus-round-ribbon-wax-sachet-2",
        "url": "/images/sachets/lotus-sachet-yellow.webp",
        "altText": "Lotus Round Ribbon Wax Sachet - Marigold Yellow Lotus",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-lotus-round-ribbon-wax-sachet-3",
        "url": "/images/sachets/lotus-sachet-red.webp",
        "altText": "Lotus Round Ribbon Wax Sachet - Crimson Red Lotus",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/sachets/lotus-sachet-yellow.webp",
      "/images/sachets/lotus-sachet-red.webp"
    ],
    "variants": [
      {
        "id": "var-lotus-round-ribbon-wax-sachet-pnk",
        "sku": "RUH-147-SAC-PNK",
        "name": "Blush Pink Lotus",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/lotus-sachet-pink.webp"
      },
      {
        "id": "var-lotus-round-ribbon-wax-sachet-ylw",
        "sku": "RUH-147-SAC-YLW",
        "name": "Marigold Yellow Lotus",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/lotus-sachet-yellow.webp"
      },
      {
        "id": "var-lotus-round-ribbon-wax-sachet-red",
        "sku": "RUH-147-SAC-RED",
        "name": "Crimson Red Lotus",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/lotus-sachet-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 147,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-148",
    "title": "Mogra Gold-Leaf Wardrobe Wax Sachet",
    "name": "Mogra Gold-Leaf Wardrobe Wax Sachet",
    "slug": "mogra-gold-leaf-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Two-tone geometric soy wax wardrobe bar accented with gold leaf flakes, sculpted white mogra jasmine buds, and satin bow.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-148-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-mogra-gold-leaf-wardrobe-wax-sachet-1",
        "url": "/images/sachets/mogra-sachet-blue.webp",
        "altText": "Mogra Gold-Leaf Wardrobe Wax Sachet - Royal Blue & Gold Leaf",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-mogra-gold-leaf-wardrobe-wax-sachet-2",
        "url": "/images/sachets/mogra-sachet-green.webp",
        "altText": "Mogra Gold-Leaf Wardrobe Wax Sachet - Emerald Green & Gold Leaf",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-mogra-gold-leaf-wardrobe-wax-sachet-3",
        "url": "/images/sachets/mogra-sachet-red.webp",
        "altText": "Mogra Gold-Leaf Wardrobe Wax Sachet - Crimson Red & Gold Leaf",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/sachets/mogra-sachet-green.webp",
      "/images/sachets/mogra-sachet-red.webp"
    ],
    "variants": [
      {
        "id": "var-mogra-gold-leaf-wardrobe-wax-sachet-blu",
        "sku": "RUH-148-SAC-BLU",
        "name": "Royal Blue & Gold Leaf",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/mogra-sachet-blue.webp"
      },
      {
        "id": "var-mogra-gold-leaf-wardrobe-wax-sachet-grn",
        "sku": "RUH-148-SAC-GRN",
        "name": "Emerald Green & Gold Leaf",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/mogra-sachet-green.webp"
      },
      {
        "id": "var-mogra-gold-leaf-wardrobe-wax-sachet-red",
        "sku": "RUH-148-SAC-RED",
        "name": "Crimson Red & Gold Leaf",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/mogra-sachet-red.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 148,
    "createdAt": "2026-12-30T16:40:00.000Z"
  },
  {
    "id": "prod-ruh-149",
    "title": "Ocean Seashell Wardrobe Wax Sachet",
    "name": "Ocean Seashell Wardrobe Wax Sachet",
    "slug": "ocean-seashell-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Essential Oils",
    "description": "Coastal ocean-breeze scented soy wax sachet featuring miniature sculpted seashells, pearls, and sea-blue wave accents.",
    "burnTime": "3-6 Months Fragrance Throw",
    "waxType": "100% Pure Natural Soy Wax & Beeswax Blend",
    "careInstructions": "Hang in wardrobes, closets, drawers, or cars away from direct sunlight and heat. Do not burn—designed for flameless aromatic diffusion.",
    "shippingDetails": "Safely packed in cushioned eco-friendly wrap. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-149-SAC",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Flameless Scent"
    ],
    "weightInGrams": 75,
    "dimensions": "3.5 x 2.2 x 0.4 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-ocean-seashell-wardrobe-wax-sachet-1",
        "url": "/images/sachets/ocean-sachet-rect.webp",
        "altText": "Ocean Seashell Wardrobe Wax Sachet - Rectangular Coastal Blue",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-ocean-seashell-wardrobe-wax-sachet-2",
        "url": "/images/sachets/ocean-sachet-oval.webp",
        "altText": "Ocean Seashell Wardrobe Wax Sachet - Oval Coastal Wave",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-ocean-seashell-wardrobe-wax-sachet-3",
        "url": "/images/sachets/ocean-sachet-hex.webp",
        "altText": "Ocean Seashell Wardrobe Wax Sachet - Hexagon Sky Blue & Pearls",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/sachets/ocean-sachet-oval.webp",
      "/images/sachets/ocean-sachet-hex.webp"
    ],
    "variants": [
      {
        "id": "var-ocean-seashell-wardrobe-wax-sachet-rct",
        "sku": "RUH-149-SAC-RCT",
        "name": "Rectangular Coastal Blue",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/ocean-sachet-rect.webp"
      },
      {
        "id": "var-ocean-seashell-wardrobe-wax-sachet-ovl",
        "sku": "RUH-149-SAC-OVL",
        "name": "Oval Coastal Wave",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/ocean-sachet-oval.webp"
      },
      {
        "id": "var-ocean-seashell-wardrobe-wax-sachet-hex",
        "sku": "RUH-149-SAC-HEX",
        "name": "Hexagon Sky Blue & Pearls",
        "price": 199,
        "mrp": 199,
        "stock": 30,
        "imageUrl": "/images/sachets/ocean-sachet-hex.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 149,
    "createdAt": "2026-12-30T16:40:00.000Z"
  }
];

export const BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'Festive Illumination – Up to 60% Off',
    subtitle: 'Hand-poured pure soy wax candles & artisanal brass urlis for your sacred celebrations.',
    ctaText: 'Shop Festive Sale',
    ctaLink: '/collection/festival-candles',
    desktopImage: '/images/hero-candle.jpg',
    section: 'HERO',
    sortOrder: 1,
    isActive: true,
    countdownTo: '2026-12-31T23:59:59Z',
  },
  {
    id: 'banner-2',
    title: 'Pure Aromatherapy & Sacred Woods',
    subtitle: 'Calm your soul with Rose, Lavender, Ocean Breeze, Sandal & Jasmine.',
    ctaText: 'Explore Scented Jars',
    ctaLink: '/collection/glass-jar-candles',
    desktopImage: '/images/tulip-bouquet-jar-candle.jpg',
    section: 'HERO',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'banner-3',
    title: 'Curated Festive Gift Hampers',
    subtitle: 'Exquisite keepsake boxes crafted to make every celebration unforgettable.',
    ctaText: 'Browse Gift Hampers',
    ctaLink: '/collection/gift-hampers',
    desktopImage: '/placeholders/scented-peony-flower-candle-with-premiu.svg',
    section: 'HERO',
    sortOrder: 3,
    isActive: true,
  },
];

export const COUPONS: Coupon[] = [
  {
    code: 'WELCOME10',
    type: 'PERCENTAGE',
    value: 10,
    minOrderValue: 499,
    maxDiscount: 200,
    description: 'Get 10% OFF on your first candle order above ₹499.',
  },
  {
    code: 'FESTIVE20',
    type: 'PERCENTAGE',
    value: 20,
    minOrderValue: 1499,
    maxDiscount: 500,
    description: 'Special 20% festive discount on orders above ₹1,499.',
  },
  {
    code: 'FREESHIP',
    type: 'FREE_SHIPPING',
    value: 79,
    minOrderValue: 799,
    description: 'Free courier delivery across India on orders above ₹799.',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-5',
    authorName: 'Ananya Sharma',
    rating: 5,
    title: 'The Brass Urli transformed my Diwali living room!',
    comment: 'The quality of the hammered brass urli candle is breathtaking. The 3 wooden wicks give off the gentlest crackle and the marigold scent filled our entire duplex. Delivered in Delhi in just 2 days!',
    isVerified: true,
    createdAt: '2026-10-18',
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    authorName: 'Rohan Mehra',
    rating: 5,
    title: 'Minimalist concrete finish looks so high-end',
    comment: 'I bought two of the Peony Bloom concrete jars for our studio apartment. Not only does it burn evenly without soot, but the concrete container itself is a piece of art.',
    isVerified: true,
    createdAt: '2026-10-24',
  },
  {
    id: 'rev-4',
    productId: 'prod-6',
    authorName: 'Dr. Siddharth Rao',
    rating: 5,
    title: 'Genuinely relaxing lavender fragrance',
    comment: 'As someone sensitive to artificial room sprays, Ruhara’s 100% soy wax candles are a breath of fresh air. Pure essential oils, zero headache, beautiful amber glass.',
    isVerified: true,
    createdAt: '2026-11-05',
  },
  {
    id: 'rev-5',
    productId: 'prod-19',
    authorName: 'Meenakshi Iyer',
    rating: 5,
    title: 'Outstanding corporate & festive gifting!',
    comment: 'Ordered 15 Grand Festive Hampers for our company clients. The gold packaging, custom message card and luxury candles made an unforgettable impression. Highly recommend Ruhara.',
    isVerified: true,
    createdAt: '2026-11-10',
  },
  {
    id: 'rev-6',
    productId: 'prod-3',
    authorName: 'Sneha Kapur',
    rating: 5,
    title: 'Lotus candles float so elegantly',
    comment: 'Put them in a brass water bowl with fresh flowers at our entrance. They burned for over 5 hours without sinking. Divine Mogra fragrance.',
    isVerified: true,
    createdAt: '2026-11-12',
  },
];
