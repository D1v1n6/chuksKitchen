import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "red-velvet-cake",
    name: "Red Velvet Cake",
    description:
      "Soft red velvet sponge layered with smooth cream cheese frosting.",
    category: "Cakes",
    image: "",
    variants: [
      { id: "red-velvet-6", name: "6 inch", price: 25000 },
      { id: "red-velvet-8", name: "8 inch", price: 35000 },
      { id: "red-velvet-10", name: "10 inch", price: 50000 },
    ],
    featured: true,
    available: true,
  },

  {
    id: "chocolate-cake",
    name: "Chocolate Cake",
    description:
      "Rich chocolate sponge finished with smooth chocolate frosting.",
    category: "Cakes",
    image: "",
    variants: [
      { id: "chocolate-6", name: "6 inch", price: 24000 },
      { id: "chocolate-8", name: "8 inch", price: 34000 },
      { id: "chocolate-10", name: "10 inch", price: 48000 },
    ],
    featured: true,
    available: true,
  },

  {
    id: "glazed-doughnut",
    name: "Glazed Doughnut",
    description: "Soft, fluffy doughnut finished with a sweet glazed coating.",
    category: "Doughnuts",
    image: "",
    variants: [
      { id: "glazed-single", name: "Single", price: 1000 },
      { id: "glazed-6", name: "Box of 6", price: 5500 },
      { id: "glazed-12", name: "Box of 12", price: 10000 },
    ],
    featured: true,
    available: true,
  },

  {
    id: "chocolate-doughnut",
    name: "Chocolate Doughnut",
    description:
      "Soft doughnut coated with chocolate glaze and finished with sprinkles.",
    category: "Doughnuts",
    image: "",
    variants: [
      { id: "chocolate-doughnut-single", name: "Single", price: 1200 },
      { id: "chocolate-doughnut-6", name: "Box of 6", price: 6500 },
      { id: "chocolate-doughnut-12", name: "Box of 12", price: 12000 },
    ],
    available: true,
  },

  {
    id: "vanilla-cupcake",
    name: "Vanilla Cupcake",
    description: "Soft vanilla cupcake with a light, sweet frosting.",
    category: "Cupcakes",
    image: "",
    variants: [
      { id: "single", name: "Single", price: 1500 },
      { id: "box-6", name: "Box of 6", price: 8000 },
      { id: "box-12", name: "Box of 12", price: 15000 },
    ],
    featured: true,
    available: true,
  },

  {
    id: "meat-pie",
    name: "Meat Pie",
    description:
      "Golden, flaky pastry filled with seasoned minced meat and vegetables.",
    category: "Pastries",
    image: "",
    variants: [
      { id: "meat-pie-single", name: "Single", price: 1500 },
      { id: "meat-pie-6", name: "Pack of 6", price: 8500 },
      { id: "meat-pie-12", name: "Pack of 12", price: 16000 },
    ],
    available: true,
  },

  {
    id: "sausage-roll",
    name: "Sausage Roll",
    description:
      "Buttery pastry wrapped around a well-seasoned sausage filling.",
    category: "Pastries",
    image: "",
    variants: [
      { id: "sausage-roll-single", name: "Single", price: 1000 },
      { id: "sausage-roll-6", name: "Pack of 6", price: 5500 },
      { id: "sausage-roll-12", name: "Pack of 12", price: 10000 },
    ],
    available: true,
  },

  {
    id: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies",
    description:
      "Soft-baked cookies packed with chocolate chips and a buttery flavour.",
    category: "Cookies",
    image: "",
    variants: [
      { id: "cookies-3", name: "Pack of 3", price: 2500 },
      { id: "cookies-6", name: "Pack of 6", price: 4500 },
      { id: "cookies-12", name: "Pack of 12", price: 8500 },
    ],
    available: true,
  },
];
