export interface Product {
  id: string;
  title: string;
  description?: string;
  ai_generated_description?: string;
  ai_generated_story?: string;
  price: string;
  stock_quantity: number;
  materials?: string[];
  tags?: string[];
  images?: string[];
  ai_quality_score?: string;
  ai_authenticity_flag: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "buyer" | "artisan" | "admin";
}
