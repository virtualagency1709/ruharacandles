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
    imageUrl: '/images/peony-candle-set-of-3.jpg',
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
    imageUrl: '/images/peacock-urli-candle-yellow.jpg',
    sortOrder: 4,
    isFeatured: true,
  },
  {
    id: 'cat-5',
    name: 'Wax Sachets',
    slug: 'wax-sachets',
    description: 'Aromatic botanical soy wax tablets infused with pure essential oils and dried blossoms for wardrobes, drawers, and linen spaces.',
    imageUrl: '/placeholders/botanical-lavender-wax-sachet.svg',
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
    imageUrl: '/placeholders/concrete-tray-and-ribbed-vase-with-peony-candle.svg',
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
    imageUrl: '/placeholders/scented-peony-flower-candle-with-premiu.svg',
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
        "url": "/images/pink-tulip-bouquet-candle.jpg",
        "altText": "Pink Tulip Bouquet Decorative Candle - Handcrafted Botanical Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-2",
        "url": "/images/red-tulip-bouquet-candle.jpg",
        "altText": "Tulip Bouquet Decorative Candle - Red Blossom Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-pink-tulip-bouquet-decorative-candle-with-green-base-3",
        "url": "/images/yellow-tulip-bouquet-candle.jpg",
        "altText": "Tulip Bouquet Decorative Candle - Yellow Blossom Edition",
        "isPrimary": false,
        "sortOrder": 3
      }
    ],
    "gallery": [
      "/images/red-tulip-bouquet-candle.jpg",
      "/images/yellow-tulip-bouquet-candle.jpg"
    ],
    "variants": [
      {
        "id": "var-pink-tulip-bouquet-decorative-candle-with-green-base-std",
        "sku": "RUH-02-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/pink-tulip-bouquet-candle.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 2,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-03",
    "title": "Daisy Floating Candles Soy Wax Smokeless Long Lasting Decorati…",
    "name": "Daisy Floating Candles Soy Wax Smokeless Long Lasting Decorati…",
    "slug": "daisy-floating-candles-soy-wax-smokeless-long-lasting-decorati",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Daisy Floating Candles Soy Wax Smokeless Long Lasting Decorati… is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-03-FLO",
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
        "id": "img-daisy-floating-candles-soy-wax-smokeless-long-lasting-decorati-1",
        "url": "/placeholders/daisy-floating-candles-soy-wax-smokeless-long-lasting-decorati.svg",
        "altText": "Daisy Floating Candles Soy Wax Smokeless Long Lasting Decorati… - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-daisy-floating-candles-soy-wax-smokeless-long-lasting-decorati-std",
        "sku": "RUH-03-FLO-STD",
        "name": "Standard Edition",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/placeholders/daisy-floating-candles-soy-wax-smokeless-long-lasting-decorati.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 19,
    "sortOrder": 3,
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
    "id": "prod-ruh-06",
    "title": "Green Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "name": "Green Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "slug": "green-concrete-tray-and-ribbed-vase-with-lotus-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Green Concrete Tray And Ribbed Vase With Lotus Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-06-CON",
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
        "id": "img-green-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-1",
        "url": "/placeholders/green-concrete-tray-and-ribbed-vase-with-lotus-jar-candle.svg",
        "altText": "Green Concrete Tray And Ribbed Vase With Lotus Jar Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-green-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-std",
        "sku": "RUH-06-CON-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/placeholders/green-concrete-tray-and-ribbed-vase-with-lotus-jar-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 22,
    "sortOrder": 6,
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
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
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
        "price": 599,
        "mrp": 599,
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
        "url": "/images/yellow-tulip-bouquet-candle.jpg",
        "altText": "Yellow Tulip Bouquet Decorative Candle With Green Base - Handcrafted Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-yellow-tulip-bouquet-decorative-candle-with-green-base-std",
        "sku": "RUH-08-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/yellow-tulip-bouquet-candle.jpg"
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
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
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
        "price": 599,
        "mrp": 599,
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
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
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
        "id": "var-3-5in-metal-urli-candle-with-lotus-and-mogra-flower-std",
        "sku": "RUH-10-URL-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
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
    "id": "prod-ruh-14",
    "title": "Concrete Mirror Jar With Yellow Jasmine Flower",
    "name": "Concrete Mirror Jar With Yellow Jasmine Flower",
    "slug": "concrete-mirror-jar-with-yellow-jasmine-flower",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Mirror Jar With Yellow Jasmine Flower is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-14-CON",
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
        "id": "img-concrete-mirror-jar-with-yellow-jasmine-flower-1",
        "url": "/placeholders/concrete-mirror-jar-with-yellow-jasmine-flower.svg",
        "altText": "Concrete Mirror Jar With Yellow Jasmine Flower - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-mirror-jar-with-yellow-jasmine-flower-std",
        "sku": "RUH-14-CON-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/placeholders/concrete-mirror-jar-with-yellow-jasmine-flower.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 18,
    "sortOrder": 14,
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
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 249,
    "price": 249,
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
        "url": "/images/peony-candle-set-of-3.jpg",
        "altText": "Peony Candle (Set of 3) - Handcrafted Botanical Soy Wax Candles",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-peony-candle-set-of-3-std",
        "sku": "RUH-15-FLO-STD",
        "name": "Set of 3 (Pink, Mauve & Ivory)",
        "price": 249,
        "mrp": 249,
        "stock": 25,
        "imageUrl": "/images/peony-candle-set-of-3.jpg"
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
        "url": "/images/red-tulip-bouquet-candle.jpg",
        "altText": "Red Tulip Bouquet Decorative Candle - Handcrafted Botanical Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-red-tulip-bouquet-decorative-candle-std",
        "sku": "RUH-17-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/red-tulip-bouquet-candle.jpg"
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
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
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
        "id": "var-3-5in-metal-urli-withred-daisy-candle-std",
        "sku": "RUH-18-URL-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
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
    "id": "prod-ruh-20",
    "title": "White Concrete With Lotus Pond Candle",
    "name": "White Concrete With Lotus Pond Candle",
    "slug": "white-concrete-with-lotus-pond-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the White Concrete With Lotus Pond Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-20-CON",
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
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-white-concrete-with-lotus-pond-candle-1",
        "url": "/placeholders/white-concrete-with-lotus-pond-candle.svg",
        "altText": "White Concrete With Lotus Pond Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-white-concrete-with-lotus-pond-candle-std",
        "sku": "RUH-20-CON-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/placeholders/white-concrete-with-lotus-pond-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 20,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-21",
    "title": "Scented Wax Lotus Jar Smokeless Mini Pillar Candle",
    "name": "Scented Wax Lotus Jar Smokeless Mini Pillar Candle",
    "slug": "scented-wax-lotus-jar-smokeless-mini-pillar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Scented Wax Lotus Jar Smokeless Mini Pillar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-21-CON",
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
        "id": "img-scented-wax-lotus-jar-smokeless-mini-pillar-candle-1",
        "url": "/placeholders/scented-wax-lotus-jar-smokeless-mini-pillar-candle.svg",
        "altText": "Scented Wax Lotus Jar Smokeless Mini Pillar Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-scented-wax-lotus-jar-smokeless-mini-pillar-candle-std",
        "sku": "RUH-21-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/placeholders/scented-wax-lotus-jar-smokeless-mini-pillar-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 25,
    "sortOrder": 21,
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
    "basePrice": 599,
    "salePrice": 599,
    "baseMrp": 599,
    "price": 599,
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
        "price": 599,
        "mrp": 599,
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
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": true,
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
        "id": "img-plumeria-concrete-jar-candle-24-1",
        "url": "/images/concrete-jar-yellow-plumeria.webp",
        "altText": "Plumeria Concrete Jar Candle - Fluted White Concrete Jar with Yellow Plumeria Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-plumeria-concrete-jar-candle-24-std",
        "sku": "RUH-24-CON-STD",
        "name": "Standard Edition",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-yellow-plumeria.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "sortOrder": 24,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-25",
    "title": "Flowder Concrete Jar With Candle",
    "name": "Flowder Concrete Jar With Candle",
    "slug": "flowder-concrete-jar-with-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Flowder Concrete Jar With Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-25-CON",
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
    "isBestseller": false,
    "isNewArrival": false,
    "categoryId": "cat-3",
    "categoryName": "Concrete Jar Candles",
    "categorySlug": "concrete-jar-candles",
    "images": [
      {
        "id": "img-flowder-concrete-jar-with-candle-1",
        "url": "/placeholders/flowder-concrete-jar-with-candle.svg",
        "altText": "Flowder Concrete Jar With Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-flowder-concrete-jar-with-candle-std",
        "sku": "RUH-25-CON-STD",
        "name": "Standard Edition",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/placeholders/flowder-concrete-jar-with-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 17,
    "sortOrder": 25,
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
    "id": "prod-ruh-28",
    "title": "Orange Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "name": "Orange Concrete Tray And Ribbed Vase With Lotus Jar Candle",
    "slug": "orange-concrete-tray-and-ribbed-vase-with-lotus-jar-candle",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Orange Concrete Tray And Ribbed Vase With Lotus Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-28-CON",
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
        "id": "img-orange-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-1",
        "url": "/placeholders/orange-concrete-tray-and-ribbed-vase-with-lotus-jar-candle.svg",
        "altText": "Orange Concrete Tray And Ribbed Vase With Lotus Jar Candle - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-orange-concrete-tray-and-ribbed-vase-with-lotus-jar-candle-std",
        "sku": "RUH-28-CON-STD",
        "name": "Standard Edition",
        "price": 549,
        "mrp": 549,
        "stock": 25,
        "imageUrl": "/placeholders/orange-concrete-tray-and-ribbed-vase-with-lotus-jar-candle.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 28,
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
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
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
        "price": 399,
        "mrp": 399,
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
        "url": "/images/peony-candle-set-of-3.jpg",
        "altText": "Scented Peony Flower Candle For Home Decor (pink/white) - Handcrafted Botanical Soy Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-scented-peony-flower-candle-for-home-decor-pink-white-std",
        "sku": "RUH-32-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/peony-candle-set-of-3.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 32,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-33",
    "title": "Concrete Mirror Jar With Purple Jasmine Flower",
    "name": "Concrete Mirror Jar With Purple Jasmine Flower",
    "slug": "concrete-mirror-jar-with-purple-jasmine-flower",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Concrete Mirror Jar With Purple Jasmine Flower is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-33-CON",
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
        "id": "img-concrete-mirror-jar-with-purple-jasmine-flower-1",
        "url": "/placeholders/concrete-mirror-jar-with-purple-jasmine-flower.svg",
        "altText": "Concrete Mirror Jar With Purple Jasmine Flower - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-concrete-mirror-jar-with-purple-jasmine-flower-std",
        "sku": "RUH-33-CON-STD",
        "name": "Standard Edition",
        "price": 299,
        "mrp": 299,
        "stock": 25,
        "imageUrl": "/placeholders/concrete-mirror-jar-with-purple-jasmine-flower.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 25,
    "sortOrder": 33,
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
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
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
        "price": 449,
        "mrp": 449,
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
    "title": "6.5In Metal Urli Candle",
    "name": "6.5In Metal Urli Candle",
    "slug": "6-5in-metal-urli-candle",
    "subtitle": "Urli Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the 6.5In Metal Urli Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "dimensions": "3.5 x 3.5 x 4.0 inches",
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
        "altText": "6.5In Metal Urli Candle - Peacock Urli (7in) Golden Sunflower Edition",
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
        "id": "var-6-5in-metal-urli-candle-std",
        "sku": "RUH-40-URL-STD",
        "name": "Standard Edition",
        "price": 499,
        "mrp": 499,
        "stock": 25,
        "imageUrl": "/images/peacock-urli-candle-yellow.jpg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 40,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-41",
    "title": "Plumeria Concrete Jar Candle",
    "name": "Plumeria Concrete Jar Candle",
    "slug": "plumeria-concrete-jar-candle-41",
    "subtitle": "Concrete Jar Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Plumeria Concrete Jar Candle is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
    "burnTime": "30-45 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Allow wax to melt evenly to the rim on first burn. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 399,
    "salePrice": 399,
    "baseMrp": 399,
    "price": 399,
    "isPricePending": false,
    "isFlaggedForReview": true,
    "sku": "RUH-41-CON",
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
        "id": "img-plumeria-concrete-jar-candle-41-1",
        "url": "/images/concrete-jar-yellow-plumeria.webp",
        "altText": "Plumeria Concrete Jar Candle - Fluted White Concrete Jar with Yellow Plumeria Wax",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-plumeria-concrete-jar-candle-41-std",
        "sku": "RUH-41-CON-STD",
        "name": "Standard Edition",
        "price": 399,
        "mrp": 399,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-yellow-plumeria.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 21,
    "sortOrder": 41,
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
    "basePrice": 0,
    "salePrice": 0,
    "baseMrp": 0,
    "price": 0,
    "isPricePending": true,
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
        "price": 0,
        "mrp": 0,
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
    "id": "prod-ruh-45",
    "title": "Roses In Terracotta Bowl",
    "name": "Roses In Terracotta Bowl",
    "slug": "roses-in-terracotta-bowl",
    "subtitle": "Terracotta Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Roses In Terracotta Bowl is hand-poured using 100% pure botanical soy wax infused with delicate natural essential oils. Features a clean-burning lead-free cotton wick that casts a warm, soothing radiance.",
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
    "sku": "RUH-45-TER",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Terracotta Candles"
    ],
    "weightInGrams": 350,
    "dimensions": "3.5 x 3.5 x 4.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-6",
    "categoryName": "Terracotta Candles",
    "categorySlug": "terracotta-candles",
    "images": [
      {
        "id": "img-roses-in-terracotta-bowl-1",
        "url": "/placeholders/roses-in-terracotta-bowl.svg",
        "altText": "Roses In Terracotta Bowl - Product Image Coming Soon",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-roses-in-terracotta-bowl-std",
        "sku": "RUH-45-TER-STD",
        "name": "Standard Edition",
        "price": 0,
        "mrp": 0,
        "stock": 25,
        "imageUrl": "/placeholders/roses-in-terracotta-bowl.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 25,
    "sortOrder": 45,
    "createdAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "prod-ruh-46",
    "title": "Lavender & Dried Botanical Wardrobe Wax Sachet (Pack of 2)",
    "name": "Lavender & Dried Botanical Wardrobe Wax Sachet (Pack of 2)",
    "slug": "lavender-and-dried-botanical-wardrobe-wax-sachet-pack-of-2",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Real Botanicals",
    "description": "Handcrafted artisanal soy wax tablets infused with pure French lavender essential oil, dried lavender buds, and delicate baby's breath. Designed with a pure satin hanging ribbon to keep your wardrobes, linen drawers, and sacred spaces naturally scented for up to 6 months without flame or electricity.",
    "burnTime": "Scent Longevity 3-6 Months",
    "waxType": "100% Pure Botanical Soy Wax",
    "careInstructions": "Hang in your wardrobe, place inside linen drawers or suitcase. Keep away from direct high heat or direct harsh sunlight.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 399,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-46-SACH",
    "stock": 30,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Wax Sachets",
      "Wardrobe Freshener",
      "Dried Botanicals"
    ],
    "weightInGrams": 160,
    "dimensions": "3.5 x 2.0 x 0.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-lavender-sachet-1",
        "url": "/placeholders/lavender-and-dried-botanical-wardrobe-wax-sachet-pack-of-2.svg",
        "altText": "Lavender & Dried Botanical Wardrobe Wax Sachet (Pack of 2) - Ruhara Luxury Candles",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-lavender-sachet-std",
        "sku": "RUH-46-SACH-STD",
        "name": "Pack of 2",
        "price": 299,
        "mrp": 399,
        "stock": 30,
        "scent": "Lavender",
        "imageUrl": "/placeholders/lavender-and-dried-botanical-wardrobe-wax-sachet-pack-of-2.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 46,
    "createdAt": "2026-11-18T10:00:00.000Z"
  },
  {
    "id": "prod-ruh-47",
    "title": "Rose Petal & Cardamom Scented Wardrobe Wax Sachet",
    "name": "Rose Petal & Cardamom Scented Wardrobe Wax Sachet",
    "slug": "rose-petal-and-cardamom-scented-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · 100% Pure Soy Wax & Organic Rose Petals",
    "description": "Infused with Damask rose essential extracts and freshly ground green cardamom pods, this hand-poured soy wax sachet is adorned with real sun-dried red rose petals. Hang in your closet or tuck into folded linens for an intoxicating royal floral aroma.",
    "burnTime": "Scent Longevity 3-6 Months",
    "waxType": "100% Pure Botanical Soy Wax",
    "careInstructions": "Hang in your wardrobe or tuck inside linen drawers. Do not place in direct heat.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 249,
    "salePrice": 249,
    "baseMrp": 349,
    "price": 249,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-47-SACH",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Wax Sachets",
      "Rose Petals",
      "Indian Aromatics"
    ],
    "weightInGrams": 80,
    "dimensions": "3.5 x 2.0 x 0.5 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-rose-sachet-1",
        "url": "/placeholders/rose-petal-and-cardamom-scented-wardrobe-wax-sachet.svg",
        "altText": "Rose Petal & Cardamom Scented Wardrobe Wax Sachet - Ruhara Luxury Candles",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-rose-sachet-std",
        "sku": "RUH-47-SACH-STD",
        "name": "Standard 80g Sachet",
        "price": 249,
        "mrp": 349,
        "stock": 25,
        "scent": "Rose",
        "imageUrl": "/placeholders/rose-petal-and-cardamom-scented-wardrobe-wax-sachet.svg"
      }
    ],
    "rating": 4.8,
    "reviewCount": 19,
    "sortOrder": 47,
    "createdAt": "2026-11-18T10:00:00.000Z"
  },
  {
    "id": "prod-ruh-48",
    "title": "Mysore Sandalwood & Marigold Botanical Wax Sachet",
    "name": "Mysore Sandalwood & Marigold Botanical Wax Sachet",
    "slug": "mysore-sandalwood-and-marigold-botanical-wax-sachet",
    "subtitle": "Wax Sachets · Sacred Woody Aromatics & Marigold Petals",
    "description": "A rich meditative aroma of pure Mysore sandalwood paired with sun-kissed marigold florets pressed by hand into smooth organic soy wax. Brings sacred, temple-like serenity and crisp freshness to your wardrobe spaces.",
    "burnTime": "Scent Longevity 3-6 Months",
    "waxType": "100% Pure Botanical Soy Wax",
    "careInstructions": "Hang in your wardrobe or tuck inside linen drawers. Keep away from extreme temperatures.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 279,
    "salePrice": 279,
    "baseMrp": 349,
    "price": 279,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-48-SACH",
    "stock": 20,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Wax Sachets",
      "Sandalwood",
      "Marigold"
    ],
    "weightInGrams": 80,
    "dimensions": "3.5 x 2.0 x 0.5 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-sandalwood-sachet-1",
        "url": "/placeholders/mysore-sandalwood-and-marigold-botanical-wax-sachet.svg",
        "altText": "Mysore Sandalwood & Marigold Botanical Wax Sachet - Ruhara Luxury Candles",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-sandalwood-sachet-std",
        "sku": "RUH-48-SACH-STD",
        "name": "Standard 80g Sachet",
        "price": 279,
        "mrp": 349,
        "stock": 20,
        "scent": "Sandal",
        "imageUrl": "/placeholders/mysore-sandalwood-and-marigold-botanical-wax-sachet.svg"
      }
    ],
    "rating": 4.9,
    "reviewCount": 15,
    "sortOrder": 48,
    "createdAt": "2026-11-18T10:00:00.000Z"
  },
  {
    "id": "prod-ruh-49",
    "title": "Zesty Citrus Blossom & Cinnamon Wardrobe Wax Sachet",
    "name": "Zesty Citrus Blossom & Cinnamon Wardrobe Wax Sachet",
    "slug": "zesty-citrus-blossom-and-cinnamon-wardrobe-wax-sachet",
    "subtitle": "Wax Sachets · Sparkling Citrus Essential Oils",
    "description": "Bright uplifting notes of orange peel, neroli blossom, and a warming hint of Ceylon cinnamon bark. Adorned with a dried citrus slice and whole star anise, this soy wax sachet repels closet dampness and invigorates fabrics.",
    "burnTime": "Scent Longevity 3-6 Months",
    "waxType": "100% Pure Botanical Soy Wax",
    "careInstructions": "Hang in your wardrobe or tuck inside linen drawers. Avoid direct sun.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 399,
    "price": 299,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-49-SACH",
    "stock": 22,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Wax Sachets",
      "Citrus Blossom",
      "Cinnamon"
    ],
    "weightInGrams": 85,
    "dimensions": "3.5 x 2.0 x 0.5 inches",
    "isActive": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-5",
    "categoryName": "Wax Sachets",
    "categorySlug": "wax-sachets",
    "images": [
      {
        "id": "img-citrus-sachet-1",
        "url": "/placeholders/zesty-citrus-blossom-and-cinnamon-wardrobe-wax-sachet.svg",
        "altText": "Zesty Citrus Blossom & Cinnamon Wardrobe Wax Sachet - Ruhara Luxury Candles",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "gallery": [],
    "variants": [
      {
        "id": "var-citrus-sachet-std",
        "sku": "RUH-49-SACH-STD",
        "name": "Standard 85g Sachet",
        "price": 299,
        "mrp": 399,
        "stock": 22,
        "scent": "Ocean Breeze",
        "imageUrl": "/placeholders/zesty-citrus-blossom-and-cinnamon-wardrobe-wax-sachet.svg"
      }
    ],
    "rating": 4.8,
    "reviewCount": 12,
    "sortOrder": 49,
    "createdAt": "2026-11-18T10:00:00.000Z"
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
        "url": "/images/tulip-bouquet-pink.webp",
        "altText": "Tulip Bouquet Candle - Pink Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-pink-2",
        "url": "/images/tulip-bouquet-trio.webp",
        "altText": "Tulip Bouquet Candles - Pink, Red and White Collection",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/tulip-bouquet-trio.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-pink-std",
        "sku": "RUH-52-FLO-STD",
        "name": "Pink",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/tulip-bouquet-pink.webp"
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
        "url": "/images/tulip-bouquet-red.webp",
        "altText": "Tulip Bouquet Candle - Red Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-red-2",
        "url": "/images/tulip-bouquet-trio.webp",
        "altText": "Tulip Bouquet Candles - Pink, Red and White Collection",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/tulip-bouquet-trio.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-red-std",
        "sku": "RUH-53-FLO-STD",
        "name": "Red",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/tulip-bouquet-red.webp"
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
        "url": "/images/tulip-bouquet-white.webp",
        "altText": "Tulip Bouquet Candle - White Edition",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-tulip-bouquet-candle-white-2",
        "url": "/images/tulip-bouquet-trio.webp",
        "altText": "Tulip Bouquet Candles - Pink, Red and White Collection",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/tulip-bouquet-trio.webp"
    ],
    "variants": [
      {
        "id": "var-tulip-bouquet-candle-white-std",
        "sku": "RUH-54-FLO-STD",
        "name": "Ivory White",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/tulip-bouquet-white.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 54,
    "createdAt": "2026-12-02T16:00:00.000Z"
  },
  {
    "id": "prod-ruh-55",
    "title": "Small Bubble Candle",
    "name": "Small Bubble Candle",
    "slug": "small-bubble-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Small Bubble Candle is hand-poured using 100% pure botanical soy wax in charming mini cube bubble silhouettes. Available in a curated palette of soft pastel and vibrant shades with a clean-burning cotton wick.",
    "burnTime": "15-25 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe tray or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-55-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Bubble Candle"
    ],
    "weightInGrams": 120,
    "dimensions": "2.0 x 2.0 x 2.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-small-bubble-candle-1",
        "url": "/images/small-bubble-candle-assorted.webp",
        "altText": "Small Bubble Candle - Assorted Pastel & Vibrant Soy Wax Collection",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-small-bubble-candle-2",
        "url": "/images/small-bubble-candle-pastel.webp",
        "altText": "Small Bubble Candle - Pastel Pink & Ivory White Editions",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/small-bubble-candle-pastel.webp"
    ],
    "variants": [
      {
        "id": "var-small-bubble-candle-std",
        "sku": "RUH-55-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/small-bubble-candle-assorted.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 22,
    "sortOrder": 55,
    "createdAt": "2026-12-02T16:20:00.000Z"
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
    "basePrice": 299,
    "salePrice": 299,
    "baseMrp": 299,
    "price": 299,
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
        "price": 299,
        "mrp": 299,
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
    "basePrice": 449,
    "salePrice": 449,
    "baseMrp": 449,
    "price": 449,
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
        "id": "img-daisy-flower-concrete-jar-candle-1",
        "url": "/images/daisy-flower-concrete-jar-trio.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Fluted White Concrete Jar Trio",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-daisy-flower-concrete-jar-candle-2",
        "url": "/images/concrete-jar-pink-daisy.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Pink Edition",
        "isPrimary": false,
        "sortOrder": 2
      },
      {
        "id": "img-daisy-flower-concrete-jar-candle-3",
        "url": "/images/concrete-jar-lavender-daisy.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Lavender Edition",
        "isPrimary": false,
        "sortOrder": 3
      },
      {
        "id": "img-daisy-flower-concrete-jar-candle-4",
        "url": "/images/concrete-jar-blue-daisy.webp",
        "altText": "Daisy Flower Concrete Jar Candle - Blue Edition",
        "isPrimary": false,
        "sortOrder": 4
      }
    ],
    "gallery": [
      "/images/concrete-jar-pink-daisy.webp",
      "/images/concrete-jar-lavender-daisy.webp",
      "/images/concrete-jar-blue-daisy.webp"
    ],
    "variants": [
      {
        "id": "var-daisy-flower-concrete-jar-candle-pink",
        "sku": "RUH-58-CON-PNK",
        "name": "Pink",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-pink-daisy.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-candle-lav",
        "sku": "RUH-58-CON-LAV",
        "name": "Lavender",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-lavender-daisy.webp"
      },
      {
        "id": "var-daisy-flower-concrete-jar-candle-blu",
        "sku": "RUH-58-CON-BLU",
        "name": "Blue",
        "price": 449,
        "mrp": 449,
        "stock": 25,
        "imageUrl": "/images/concrete-jar-blue-daisy.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 24,
    "sortOrder": 58,
    "createdAt": "2026-12-02T16:50:00.000Z"
  },
  {
    "id": "prod-ruh-59",
    "title": "Handmade Peony Candle",
    "name": "Handmade Peony Candle",
    "slug": "handmade-peony-candle",
    "subtitle": "Floral Candles · 100% Pure Soy Wax",
    "description": "Handcrafted with meticulous artisanal care in India, the Handmade Peony Candle is hand-poured using 100% pure botanical soy wax into richly layered rose and peony bud silhouettes in red, blush pink, creamy ivory, yellow, and terracotta hues. Features a clean-burning lead-free cotton wick.",
    "burnTime": "25-35 Hours",
    "waxType": "100% Pure Natural Soy Wax",
    "careInstructions": "Trim cotton wick to 1/4 inch before lighting. Place on a heat-safe dish or coaster before burning. Keep out of drafts.",
    "shippingDetails": "Safely packed in sustainable honeycomb paper. Dispatched in 24-48 hours. Free delivery on orders over ₹999.",
    "basePrice": 199,
    "salePrice": 199,
    "baseMrp": 199,
    "price": 199,
    "isPricePending": false,
    "isFlaggedForReview": false,
    "sku": "RUH-59-FLO",
    "stock": 25,
    "availability": "in_stock",
    "status": "active",
    "tags": [
      "100% Soy Wax",
      "Handcrafted",
      "Indian Home Decor",
      "Floral Candles",
      "Peony",
      "Rose"
    ],
    "weightInGrams": 180,
    "dimensions": "2.5 x 2.5 x 3.0 inches",
    "isActive": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "categoryId": "cat-1",
    "categoryName": "Floral Candles",
    "categorySlug": "floral-candles",
    "images": [
      {
        "id": "img-handmade-peony-candle-1",
        "url": "/images/handmade-peony-candle-1.webp",
        "altText": "Handmade Peony Candle - Red, Pink & Ivory Rose Peony Soy Candles",
        "isPrimary": true,
        "sortOrder": 1
      },
      {
        "id": "img-handmade-peony-candle-2",
        "url": "/images/handmade-peony-candle-2.webp",
        "altText": "Handmade Peony Candle - Assorted Botanical Hues on Ceramic Tray",
        "isPrimary": false,
        "sortOrder": 2
      }
    ],
    "gallery": [
      "/images/handmade-peony-candle-2.webp"
    ],
    "variants": [
      {
        "id": "var-handmade-peony-candle-std",
        "sku": "RUH-59-FLO-STD",
        "name": "Standard Edition",
        "price": 199,
        "mrp": 199,
        "stock": 25,
        "imageUrl": "/images/handmade-peony-candle-1.webp"
      }
    ],
    "rating": 4.9,
    "reviewCount": 20,
    "sortOrder": 59,
    "createdAt": "2026-12-02T17:00:00.000Z"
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
    id: 'rev-3',
    productId: 'prod-ruh-46',
    authorName: 'Pooja Agarwal',
    rating: 5,
    title: 'Wardrobes smell like a luxury boutique hotel!',
    comment: 'Unbelievable attention to detail on the botanical wax sachets! Scented with authentic French lavender and real dried botanicals. Our entire wardrobe smells heavenly.',
    isVerified: true,
    createdAt: '2026-11-02',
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
