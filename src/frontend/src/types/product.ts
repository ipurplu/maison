export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  materials: string;
  sizes: string[];
  featured: boolean;
}

export type ProductCategory = "Women" | "Men" | "Kids" | "Sale" | "All";
