import productSofa from "@/assets/product-sofa.jpg";
import productDiningTable from "@/assets/product-dining-table.jpg";
import productBed from "@/assets/product-bed.jpg";
import productCoffeeTable from "@/assets/product-coffee-table.jpg";
import productTvStand from "@/assets/product-tv-stand.jpg";
import productDesk from "@/assets/product-desk.jpg";
import productBookshelf from "@/assets/product-bookshelf.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  material: string;
  color: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specifications: Record<string, string>;
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "milano-3-seater",
    name: "Milano 3-Seater Leather Sofa",
    price: 85000,
    originalPrice: 95000,
    category: "Living Room",
    material: "Genuine Leather",
    color: "Brown",
    rating: 4.8,
    reviews: 124,
    image: productSofa,
    description: "Luxurious 3-seater sofa crafted from genuine leather with solid hardwood frame. Features deep cushioning for ultimate comfort and elegant tufted detailing.",
    specifications: {
      "Dimensions": "220cm x 90cm x 85cm",
      "Weight": "65kg",
      "Frame": "Solid Hardwood",
      "Upholstery": "Top Grain Leather",
      "Cushion Fill": "High-density foam",
      "Seating Capacity": "3 persons",
    },
    inStock: true,
    badge: "Best Seller",
  },
  {
    id: "nairobi-dining-set",
    name: "Nairobi 6-Seater Dining Set",
    price: 72000,
    category: "Dining",
    material: "Solid Wood",
    color: "Natural",
    rating: 4.6,
    reviews: 89,
    image: productDiningTable,
    description: "Beautiful 6-seater dining set made from solid mahogany wood. Perfect for family dinners and entertaining guests. Includes table and 6 matching chairs.",
    specifications: {
      "Table Dimensions": "180cm x 90cm x 76cm",
      "Chair Dimensions": "45cm x 50cm x 95cm",
      "Material": "Solid Mahogany",
      "Finish": "Natural lacquer",
      "Chairs Included": "6",
    },
    inStock: true,
  },
  {
    id: "safari-queen-bed",
    name: "Safari Queen Bed Frame",
    price: 55000,
    originalPrice: 62000,
    category: "Bedroom",
    material: "Solid Wood",
    color: "Natural",
    rating: 4.9,
    reviews: 203,
    image: productBed,
    description: "Stunning queen-size bed frame crafted from solid hardwood with a minimalist Scandinavian design. Features a beautiful headboard and sturdy construction.",
    specifications: {
      "Dimensions": "160cm x 200cm x 100cm",
      "Headboard Height": "100cm",
      "Material": "Solid Hardwood",
      "Finish": "Natural oil",
      "Mattress Size": "Queen (160x200cm)",
      "Weight Capacity": "300kg",
    },
    inStock: true,
    badge: "Top Rated",
  },
  {
    id: "mara-coffee-table",
    name: "Mara Wooden Coffee Table",
    price: 18500,
    category: "Living Room",
    material: "Solid Wood",
    color: "Natural",
    rating: 4.7,
    reviews: 156,
    image: productCoffeeTable,
    description: "Elegant coffee table with organic sculptural legs. Made from solid hardwood with a natural finish that highlights the wood grain.",
    specifications: {
      "Dimensions": "120cm x 60cm x 42cm",
      "Material": "Solid Hardwood",
      "Finish": "Natural lacquer",
      "Weight": "18kg",
    },
    inStock: true,
  },
  {
    id: "kilimani-tv-stand",
    name: "Kilimani TV Stand Console",
    price: 35000,
    category: "Living Room",
    material: "Wood & Metal",
    color: "Natural/Black",
    rating: 4.5,
    reviews: 78,
    image: productTvStand,
    description: "Modern TV stand with ample storage. Features two side cabinets, center drawer, and open shelf for media devices. Supports TVs up to 65 inches.",
    specifications: {
      "Dimensions": "180cm x 45cm x 55cm",
      "Material": "Oak wood, Metal legs",
      "Max TV Size": "65 inches",
      "Storage": "2 cabinets, 1 drawer, 1 open shelf",
    },
    inStock: true,
    badge: "New",
  },
  {
    id: "westlands-office-desk",
    name: "Westlands Office Desk",
    price: 28000,
    originalPrice: 32000,
    category: "Office",
    material: "Wood & Metal",
    color: "Walnut/Black",
    rating: 4.6,
    reviews: 92,
    image: productDesk,
    description: "Sleek office desk with solid wood top and hairpin metal legs. Features a built-in cable organizer and small storage compartment.",
    specifications: {
      "Dimensions": "140cm x 70cm x 75cm",
      "Top Material": "Solid Walnut",
      "Legs": "Black powder-coated steel",
      "Weight Capacity": "80kg",
    },
    inStock: true,
  },
  {
    id: "karen-bookshelf",
    name: "Karen Modern Bookshelf",
    price: 42000,
    category: "Living Room",
    material: "Solid Wood",
    color: "Natural",
    rating: 4.8,
    reviews: 67,
    image: productBookshelf,
    description: "Contemporary asymmetric bookshelf with multiple compartments. A statement piece that combines storage with artistic design.",
    specifications: {
      "Dimensions": "100cm x 35cm x 190cm",
      "Material": "Solid Oak",
      "Shelves": "6 shelves + 4 compartments",
      "Wall Mounting": "Optional",
    },
    inStock: true,
    badge: "Featured",
  },
  {
    id: "lavington-wardrobe",
    name: "Lavington 3-Door Wardrobe",
    price: 68000,
    category: "Bedroom",
    material: "Solid Wood",
    color: "Walnut",
    rating: 4.7,
    reviews: 45,
    image: productBookshelf,
    description: "Spacious 3-door wardrobe with hanging rail, shelves, and drawers. Perfect for organizing your entire wardrobe in style.",
    specifications: {
      "Dimensions": "150cm x 60cm x 200cm",
      "Material": "Solid Walnut",
      "Doors": "3",
      "Internal": "Hanging rail, 4 shelves, 3 drawers",
    },
    inStock: true,
  },
];

export const categories = [
  "Living Room",
  "Bedroom",
  "Dining",
  "Office",
  "Outdoor",
] as const;

export const formatPrice = (price: number) =>
  `KSh ${price.toLocaleString()}`;

export const getWhatsAppLink = (productName: string, quantity = 1) => {
  const message = encodeURIComponent(
    `Hello J&B Furniture, I would like to order:\n\nProduct: ${productName}\nQuantity: ${quantity}\nDelivery location: \n\nPlease confirm availability and total cost. Thank you!`
  );
  return `https://wa.me/254700000000?text=${message}`;
};

export const getWhatsAppCartLink = (items: { name: string; quantity: number; price: number }[]) => {
  const itemsList = items
    .map((item) => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
    .join("\n");
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = encodeURIComponent(
    `Hello J&B Furniture, I would like to order:\n\n${itemsList}\n\nTotal: ${formatPrice(total)}\nDelivery location: \n\nPlease confirm availability. Thank you!`
  );
  return `https://wa.me/254700000000?text=${message}`;
};
