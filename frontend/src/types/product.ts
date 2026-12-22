export type ProductVariant = {
  id: string;
  name: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  variants: ProductVariant[];
  featured?: boolean;
  available: boolean;
};