export const categories = [
  "All",
  "Cakes",
  "Doughnuts",
  "Cupcakes",
  "Pastries",
  "Cookies",
] as const;

export type Category = (typeof categories)[number];