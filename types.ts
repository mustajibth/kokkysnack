
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image_url: string;
  created_at: string;
}

export enum View {
  HOME = 'home',
  PRODUCTS = 'products',
  ABOUT = 'about',
  CONTACT = 'contact',
  ADMIN = 'admin'
}

export interface Category {
  id: string;
  name: string;
}

export const CATEGORIES: Category[] = [
  { id: 'tradisional', name: 'Tradisional' },
  { id: 'modern', name: 'Modern' },
  { id: 'pedas', name: 'Pedas' },
  { id: 'manis', name: 'Manis' },
];
