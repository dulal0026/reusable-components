export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Mango Tree",
    category: "Fruit Trees",
    price: 850,
    stock: 24,
  },
  {
    id: 2,
    name: "Red Rose",
    category: "Flowering Plants",
    price: 450,
    stock: 0,
  },
  {
    id: 3,
    name: "Lemon Tree",
    category: "Fruit Trees",
    price: 650,
    stock: 32,
  },
  {
    id: 4,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 550,
    stock: 12,
  },
];