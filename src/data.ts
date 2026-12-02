import { Product, CustomerReview, InstagramStory } from './types';

const defaultCollections = [
  {
    id: "earbuds",
    name: "EARBUDS & AIRPODS",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80"
  },
  {
    id: "powerbanks",
    name: "POWER BANKS",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80"
  },
  {
    id: "watches",
    name: "WATCHES",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80"
  }
];

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "AIR-31 WIRELESS EARBUDS WITH FREE COVER",
    price: 1200,
    originalPrice: 2000,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80",
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=800&q=80",
      "https://images.unsplash.com/photo-1572569431965-985c54e892b9?w=800&q=80",
      "https://images.unsplash.com/photo-1608156681058-99e288ebf252?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['black', 'white', 'blue', 'green', 'pink'],
    rating: 4.9,
    reviewsCount: 342,
    description: "AIR-31 Wireless Earbuds with free protective cover. Features clear LED battery percentage display, deep bass acoustic driver, Bluetooth 5.3 instant pairing, and active noise reduction for crystal clear calls."
  },
  {
    id: 2,
    name: "Premium Wireless Earbuds Pro Gen 2 With Free Lanyard",
    price: 1000,
    originalPrice: 1500,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['white'],
    rating: 4.8,
    reviewsCount: 189
  },
  {
    id: 3,
    name: "Latest Airpods Pro 2nd Gen Buzzer-Edition With Free Eartips Cable & Lanyard",
    price: 1750,
    originalPrice: 3500,
    image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=800&q=80",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['white'],
    rating: 5.0,
    reviewsCount: 215
  },
  {
    id: 4,
    name: "U39 Airbuds - Premium Wireless Earbuds",
    price: 1550,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1572569431965-985c54e892b9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1572569431965-985c54e892b9?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['black', 'white'],
    rating: 4.7,
    reviewsCount: 94
  },
  {
    id: 5,
    name: "Airpods Pro 3rd Gen Buzzer Edition Top Notch Quality",
    price: 3499,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1608156681058-99e288ebf252?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608156681058-99e288ebf252?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['white'],
    rating: 4.9,
    reviewsCount: 150
  },
  {
    id: 6,
    name: "A9 Pro Display Airpods With Free Lanyard",
    price: 2850,
    originalPrice: 4500,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    category: "EARBUDS & AIRPODS",
    sale: true,
    colors: ['black', 'white'],
    rating: 4.8,
    reviewsCount: 112
  },
  {
    id: 7,
    name: "Transparent Display Super Charger Pd Power Bank with Torch Light 10000mAh",
    price: 2500,
    originalPrice: 3500,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80"
    ],
    category: "POWER BANKS",
    sale: true,
    rating: 4.9,
    reviewsCount: 280
  },
  {
    id: 8,
    name: "Rolex Date_Just Stainless Steel Master Lock Heavy Weight",
    price: 3499,
    originalPrice: 5000,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80"
    ],
    category: "WATCHES",
    sale: true,
    rating: 5.0,
    reviewsCount: 420
  },
  {
    id: 9,
    name: "Special Edition Golden Premium Rolex Date_Just Stainless Steel Master Lock Heavy Weight",
    price: 3499,
    originalPrice: 5000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"
    ],
    category: "WATCHES",
    sale: true,
    rating: 4.9,
    reviewsCount: 310
  }
];

const defaultCustomerReviews: CustomerReview[] = [
  {
    id: 1,
    name: "Ayesha R.",
    location: "Lahore, Pakistan",
    rating: 5,
    comment: "AURAZ Store se shopping ka experience bohat zabardast raha. Quality achi aur prices bhi reasonable hain.",
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Ali S.",
    location: "Islamabad, Pakistan",
    rating: 5,
    comment: "Mujhe AURAZ Store ki service bohat pasand aayi, staff cooperative hai aur delivery time par milti hai.",
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Zara H.",
    location: "Faisalabad, Pakistan",
    rating: 5,
    comment: "AURAZ Store ka environment clean aur organized hai, shopping karna aasan ho jata hai.",
    date: "2 weeks ago"
  },
  {
    id: 4,
    name: "Sameer K.",
    location: "Karachi, Pakistan",
    rating: 5,
    comment: "Product ki quality 10/10 hai. Packing bilkul secure thi aur 3 din main delivery mil gayi.",
    date: "3 weeks ago"
  }
];

const defaultInstagramStories: InstagramStory[] = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    username: "@auraz_customer1",
    likes: "2.4k"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&q=80",
    username: "@auraz_customer2",
    likes: "1.8k"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80",
    username: "@auraz_customer3",
    likes: "3.1k"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80",
    username: "@auraz_customer4",
    likes: "4.2k"
  }
];

export const getStoreName = () => typeof window !== 'undefined' && window.SHOPIFY_DATA?.storeName ? window.SHOPIFY_DATA.storeName : "AURAZ Store";
export const collections = typeof window !== 'undefined' && window.SHOPIFY_DATA?.collections ? window.SHOPIFY_DATA.collections : defaultCollections;
export const products: Product[] = typeof window !== 'undefined' && window.SHOPIFY_DATA?.products ? window.SHOPIFY_DATA.products : defaultProducts;
export const customerReviews: CustomerReview[] = typeof window !== 'undefined' && window.SHOPIFY_DATA?.customerReviews ? window.SHOPIFY_DATA.customerReviews : defaultCustomerReviews;
export const instagramStories: InstagramStory[] = typeof window !== 'undefined' && window.SHOPIFY_DATA?.instagramStories ? window.SHOPIFY_DATA.instagramStories : defaultInstagramStories;

export const getHeroSettings = () => {
  if (typeof window !== 'undefined' && window.SHOPIFY_DATA?.heroSettings) {
    return window.SHOPIFY_DATA.heroSettings;
  }
  return {
    title: "SINCE 2020.",
    subtitle: "Online + Physical Presence",
    description: "PREMIUM • TRENDY • RELIABLE",
    discountText: "30%",
    discountSubtext: "OFF",
    bgImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
  };
};
