/**
 * Type definitions for WordPress GraphQL data
 */

export interface Author {
  name: string;
  slug?: string;
  avatar?: {
    url: string;
  };
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  author?: Author;
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  };
}

export interface Page {
  slug: string;
  title: string;
  content: string;
}

export interface WordPressPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content?: string;
  author?: {
    node: {
      name: string;
    };
  };
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  };
}

/**
 * E-Commerce Shop Types
 */

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  avatar?: string;
}

export interface ProductAttribute {
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  salePrice?: number;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  category: Category;
  attributes: {
    size?: ProductAttribute;
    color?: ProductAttribute;
  };
  rating: number;
  reviewCount: number;
  reviews: Review[];
  relatedIds: string[];
  inStock: boolean;
  stockCount: number;
  sku: string;
  weight?: string;
  dimensions?: string;
  materials?: string;
  brand?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedAttributes: {
    size?: string;
    color?: string;
  };
}

export interface WishlistItem {
  productId: string;
}

export interface ShopContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  addToCart: (product: Product, quantity: number, attributes: { size?: string; color?: string }, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, attributes: { size?: string; color?: string }) => void;
  updateQuantity: (productId: string, quantity: number, attributes: { size?: string; color?: string }) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

