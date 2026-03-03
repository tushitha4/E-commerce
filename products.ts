export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  inStock: boolean;
}

export const categories = [
  { id: 1, name: "Clothing", slug: "clothing", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop", description: "Curated fashion essentials for every occasion" },
  { id: 2, name: "Shoes", slug: "shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", description: "Step out in style with our premium footwear" },
  { id: 3, name: "Bags", slug: "bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop", description: "Carry your world in elegant bags" },
  { id: 4, name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop", description: "Complete your look with fine accessories" },
  { id: 5, name: "Watches", slug: "watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop", description: "Timeless pieces for every wrist" },
];

export const products: Product[] = [
  { id: 1, name: "Classic Wool Overcoat", price: 289, originalPrice: 350, category: "clothing", image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&h=600&fit=crop", rating: 4.8, reviews: 124, description: "A timeless wool overcoat crafted from premium Italian wool. Perfect for the colder months, this coat features a tailored silhouette with notch lapels and a double-breasted closure.", features: ["100% Italian Wool", "Double-breasted closure", "Notch lapels", "Two side pockets", "Fully lined"], inStock: true },
  { id: 2, name: "Leather Chelsea Boots", price: 195, category: "shoes", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&h=600&fit=crop", rating: 4.6, reviews: 89, description: "Handcrafted leather Chelsea boots with elastic side panels. These versatile boots pair perfectly with both casual and formal outfits.", features: ["Full-grain leather", "Elastic side panels", "Rubber sole", "Pull tab", "Cushioned insole"], inStock: true },
  { id: 3, name: "Canvas Tote Bag", price: 75, originalPrice: 95, category: "bags", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&h=600&fit=crop", rating: 4.5, reviews: 203, description: "A durable canvas tote bag with leather trim. Spacious enough for your daily essentials with a minimalist aesthetic.", features: ["Heavy-duty canvas", "Leather handles", "Interior zip pocket", "Magnetic snap closure", "Water-resistant lining"], inStock: true },
  { id: 4, name: "Minimalist Watch", price: 220, category: "watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop", rating: 4.9, reviews: 67, description: "A clean, minimalist timepiece with a Japanese quartz movement. The simple dial design makes it a versatile accessory.", features: ["Japanese quartz movement", "Sapphire crystal glass", "Genuine leather strap", "Water resistant 50m", "2-year warranty"], inStock: true },
  { id: 5, name: "Silk Scarf", price: 85, category: "accessories", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=600&fit=crop", rating: 4.7, reviews: 156, description: "A luxurious silk scarf with a hand-rolled hem. Features an original abstract print in warm earth tones.", features: ["100% Mulberry silk", "Hand-rolled edges", "Original print design", "70cm x 70cm", "Comes with gift box"], inStock: true },
  { id: 6, name: "Cashmere Sweater", price: 165, originalPrice: 210, category: "clothing", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop", rating: 4.8, reviews: 92, description: "Ultra-soft cashmere sweater with a relaxed fit. A wardrobe staple that provides warmth without bulk.", features: ["100% Cashmere", "Relaxed fit", "Ribbed cuffs", "Crew neck", "Dry clean only"], inStock: true },
  { id: 7, name: "Running Sneakers", price: 130, category: "shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop", rating: 4.4, reviews: 312, description: "Lightweight running sneakers with responsive cushioning. Designed for comfort during long runs.", features: ["Breathable mesh upper", "EVA midsole", "Rubber outsole", "Reflective details", "Removable insole"], inStock: true },
  { id: 8, name: "Leather Crossbody Bag", price: 145, category: "bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop", rating: 4.6, reviews: 178, description: "Compact leather crossbody bag with adjustable strap. Perfect for hands-free convenience.", features: ["Genuine leather", "Adjustable strap", "Multiple compartments", "Zip closure", "Brass hardware"], inStock: false },
  { id: 9, name: "Aviator Sunglasses", price: 120, category: "accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=600&fit=crop", rating: 4.3, reviews: 245, description: "Classic aviator sunglasses with polarized lenses and a lightweight metal frame.", features: ["Polarized lenses", "UV400 protection", "Metal frame", "Spring hinges", "Includes case"], inStock: true },
  { id: 10, name: "Chronograph Watch", price: 350, originalPrice: 420, category: "watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=600&fit=crop", rating: 4.9, reviews: 54, description: "A sophisticated chronograph with a stainless steel case and three sub-dials.", features: ["Swiss movement", "Stainless steel case", "Chronograph function", "Leather strap", "5-year warranty"], inStock: true },
  { id: 11, name: "Linen Blazer", price: 195, category: "clothing", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop", rating: 4.5, reviews: 78, description: "A breathable linen blazer perfect for warm-weather style.", features: ["100% Linen", "Two-button closure", "Patch pockets", "Half-lined", "Slim fit"], inStock: true },
  { id: 12, name: "Leather Belt", price: 65, category: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop", rating: 4.7, reviews: 189, description: "A classic leather belt with a brushed metal buckle. Versatile enough for casual and formal wear.", features: ["Full-grain leather", "Brushed nickel buckle", "35mm width", "Available in 5 sizes", "Handcrafted"], inStock: true },
];

export const testimonials = [
  { id: 1, name: "Sarah M.", text: "The quality of the products exceeded my expectations. The cashmere sweater is incredibly soft and warm.", rating: 5 },
  { id: 2, name: "James L.", text: "Fast shipping and excellent customer service. The leather boots are absolutely stunning.", rating: 5 },
  { id: 3, name: "Emma K.", text: "I've been shopping here for over a year now. The curated collection always has something I love.", rating: 4 },
  { id: 4, name: "Michael R.", text: "The minimalist watch I purchased is my go-to accessory. Great quality at a fair price.", rating: 5 },
];
