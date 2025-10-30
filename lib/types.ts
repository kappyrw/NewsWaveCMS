export type Category = 
  | "Politics" 
  | "Sports" 
  | "Technology" 
  | "Business" 
  | "Entertainment" 
  | "Health";

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  authorImage: string;
  image: string;
  publishedAt: Date;
  updatedAt: Date;
  featured: boolean;
  trending: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
}
