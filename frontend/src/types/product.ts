export type ProductVariant = {
  id: string;
  name: string;
  price: number;
};

export type Product = {
  _id: string;
  name: string;
  description: string;
  category: string;
  image?: string;
  variants: ProductVariant[];
  available: boolean;
};