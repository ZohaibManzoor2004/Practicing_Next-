export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discount: number;
  presentation: number;
  thumbnail: string;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  company: string;
  images: string[];
};

export type Category = {
  slug: number;
  name: string;
  email: string;
};

export type User = {
  id: number;
  name: string;
};
