export interface Product {
  id: number;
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
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface InstagramStory {
  id: number;
  imageUrl: string;
  username: string;
  likes: string;
}
