export interface Product {
  id: number | string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  images?: string[];
  category: string;
  sale: boolean;
  colors?: string[];
  description?: string;
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedBundle?: string;
}

export interface CustomerReview {
  id: number | string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface InstagramStory {
  id: number | string;
  imageUrl: string;
  username: string;
  likes: string;
}

declare global {
  interface Window {
    SHOPIFY_DATA?: {
      storeName?: string;
      heroSettings?: {
        title: string;
        subtitle: string;
        description: string;
        discountText: string;
        discountSubtext: string;
        bgImage: string;
      };
      collections?: Array<{ id: string | number, name: string, image: string }>;
      products?: Product[];
      customerReviews?: CustomerReview[];
      instagramStories?: InstagramStory[];
    };
  }
}
