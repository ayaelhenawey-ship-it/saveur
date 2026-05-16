import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 1,
    title: "Panadol Extra Strength 500mg",
    price: 12.99,
    category: "pain relief",
    description: "Fast-acting pain relief for headaches, muscle aches, and fever. Contains 500mg paracetamol per tablet.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Panadol",
    rating: { rate: 4.8, count: 320 },
  },
  {
    id: 2,
    title: "Vitamin C 1000mg Effervescent Tablets",
    price: 18.50,
    category: "vitamins",
    description: "Immune system booster with 1000mg Vitamin C. Dissolves in water for fast absorption.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Vitamin+C",
    rating: { rate: 4.6, count: 215 },
  },
  {
    id: 3,
    title: "Omega-3 Fish Oil 1000mg",
    price: 24.99,
    category: "supplements",
    description: "High-quality fish oil supplement supporting heart and brain health. 90 softgel capsules.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Omega-3",
    rating: { rate: 4.5, count: 189 },
  },
  {
    id: 4,
    title: "Antihistamine Allergy Relief 10mg",
    price: 9.99,
    category: "allergy",
    description: "Non-drowsy antihistamine for hay fever, allergic rhinitis, and skin allergies. 30 tablets.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Antihistamine",
    rating: { rate: 4.3, count: 143 },
  },
  {
    id: 5,
    title: "Multivitamin Daily Complete",
    price: 29.99,
    category: "vitamins",
    description: "Complete daily multivitamin with 23 essential vitamins and minerals for overall health.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Multivitamin",
    rating: { rate: 4.7, count: 412 },
  },
  {
    id: 6,
    title: "Ibuprofen Anti-Inflammatory 400mg",
    price: 8.99,
    category: "pain relief",
    description: "Effective anti-inflammatory and pain reliever for joint pain, back pain, and inflammation.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Ibuprofen",
    rating: { rate: 4.4, count: 267 },
  },
  {
    id: 7,
    title: "Probiotic Complex 10 Billion CFU",
    price: 34.99,
    category: "supplements",
    description: "Advanced probiotic formula with 10 billion CFU for digestive health and immune support.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Probiotic",
    rating: { rate: 4.6, count: 178 },
  },
  {
    id: 8,
    title: "Cough & Cold Relief Syrup 200ml",
    price: 11.99,
    category: "cold & flu",
    description: "Multi-symptom relief for cough, congestion, and sore throat. Suitable for adults.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Cough+Syrup",
    rating: { rate: 4.2, count: 95 },
  },
  {
    id: 9,
    title: "Blood Pressure Monitor Digital",
    price: 49.99,
    category: "medical devices",
    description: "Accurate upper arm blood pressure monitor with large display and memory function.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=BP+Monitor",
    rating: { rate: 4.9, count: 531 },
  },
  {
    id: 10,
    title: "Zinc & Vitamin D3 Immune Support",
    price: 15.99,
    category: "vitamins",
    description: "Powerful immune support combining Zinc 15mg and Vitamin D3 2000IU. 60 capsules.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Zinc+D3",
    rating: { rate: 4.5, count: 234 },
  },
  {
    id: 11,
    title: "Antacid Tablets Mint Flavour",
    price: 7.49,
    category: "digestive health",
    description: "Fast-acting relief from heartburn, indigestion, and acid reflux. Pleasant mint flavour.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Antacid",
    rating: { rate: 4.1, count: 88 },
  },
  {
    id: 12,
    title: "Magnesium Glycinate 400mg",
    price: 22.99,
    category: "supplements",
    description: "High-absorption magnesium for muscle relaxation, sleep quality, and stress relief.",
    image: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Magnesium",
    rating: { rate: 4.7, count: 305 },
  },
];

export const categories = [
  'all',
  'pain relief',
  'vitamins',
  'supplements',
  'allergy',
  'cold & flu',
  'digestive health',
  'medical devices',
];

export function getProducts(category?: string): Product[] {
  if (!category || category === 'all') return products;
  return products.filter(p => p.category === category);
}

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 4);
}