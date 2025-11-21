import { Product, Category } from "./types";

// Categories
export const categories: Category[] = [
  { id: "1", name: "Men's Wear", slug: "mens-wear" },
  { id: "2", name: "Women's Wear", slug: "womens-wear" },
  { id: "3", name: "Footwear", slug: "footwear" },
  { id: "4", name: "Accessories", slug: "accessories" },
];

// Mock Products
export const products: Product[] = [
  {
    id: "1",
    slug: "premium-tech-hoodie",
    name: "Premium Tech Fleece Hoodie",
    price: 89.99,
    salePrice: 69.99,
    shortDescription: "Ultra-soft premium hoodie with modern fit. Perfect blend of comfort and style.",
    fullDescription: `
      <h3>Ultimate Comfort Meets Style</h3>
      <p>The Premium Tech Fleece Hoodie is your go-to piece for everyday wear. Made with our proprietary tech fleece fabric that keeps you warm without the bulk.</p>
      <h4>Features:</h4>
      <ul>
        <li>Premium cotton-polyester blend for maximum comfort</li>
        <li>Modern slim fit design</li>
        <li>Kangaroo pocket with hidden phone compartment</li>
        <li>Ribbed cuffs and hem for perfect fit</li>
        <li>Machine washable</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash cold, tumble dry low. Do not bleach.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=800&fit=crop",
    ],
    category: categories[0], // Men's Wear
    attributes: {
      size: {
        name: "Size",
        options: ["S", "M", "L", "XL", "XXL"],
      },
      color: {
        name: "Color",
        options: ["Black", "Navy", "Gray", "Forest Green"],
      },
    },
    rating: 4.8,
    reviewCount: 127,
    reviews: [
      {
        id: "r1",
        author: "Alex Chen",
        rating: 5,
        date: "2024-12-15",
        content: "Best hoodie I've ever owned! The fit is perfect and the fabric quality is incredible.",
        avatar: "https://i.pravatar.cc/150?img=12",
      },
      {
        id: "r2",
        author: "Sarah K.",
        rating: 4,
        date: "2024-12-10",
        content: "Great quality and very comfortable. Runs slightly large so consider sizing down.",
        avatar: "https://i.pravatar.cc/150?img=45",
      },
    ],
    relatedIds: ["2", "3", "5"],
    inStock: true,
    stockCount: 45,
    sku: "MTH-001",
    weight: "0.6kg",
    dimensions: "N/A",
    materials: "70% Cotton, 30% Polyester",
    brand: "Aura Clothing",
  },
  {
    id: "2",
    slug: "classic-denim-jacket",
    name: "Classic Denim Jacket",
    price: 129.99,
    shortDescription: "Timeless denim jacket with modern updates. A wardrobe essential.",
    fullDescription: `
      <h3>Timeless Style Redefined</h3>
      <p>Our Classic Denim Jacket brings together vintage appeal with modern construction. Built to last and look better with age.</p>
      <h4>Features:</h4>
      <ul>
        <li>100% premium denim fabric</li>
        <li>Button closure with adjustable waist tabs</li>
        <li>Multiple pockets for functionality</li>
        <li>Reinforced stitching at stress points</li>
        <li>Classic fit that never goes out of style</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash cold inside out, hang dry recommended.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=800&fit=crop",
    ],
    category: categories[0], // Men's Wear
    attributes: {
      size: {
        name: "Size",
        options: ["S", "M", "L", "XL", "XXL"],
      },
      color: {
        name: "Wash",
        options: ["Light Blue", "Dark Blue", "Black"],
      },
    },
    rating: 4.5,
    reviewCount: 89,
    reviews: [],
    relatedIds: ["1", "5"],
    inStock: true,
    stockCount: 23,
    sku: "MDJ-001",
    weight: "0.8kg",
    dimensions: "N/A",
    materials: "100% Cotton Denim",
    brand: "Aura Clothing",
  },
  {
    id: "3",
    slug: "athletic-joggers",
    name: "Performance Athletic Joggers",
    price: 64.99,
    salePrice: 49.99,
    shortDescription: "Moisture-wicking joggers perfect for workout or casual wear.",
    fullDescription: `
      <h3>Move in Comfort</h3>
      <p>Our Performance Athletic Joggers combine style with functionality. Whether you're hitting the gym or relaxing at home, these joggers have you covered.</p>
      <h4>Features:</h4>
      <ul>
        <li>Moisture-wicking fabric keeps you dry</li>
        <li>Tapered fit with elastic cuffs</li>
        <li>Secure zip pockets</li>
        <li>Elastic waistband with drawstring</li>
        <li>Lightweight and breathable</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash cold, tumble dry low.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&h=800&fit=crop",
    ],
    category: categories[0], // Men's Wear
    attributes: {
      size: {
        name: "Size",
        options: ["S", "M", "L", "XL", "XXL"],
      },
      color: {
        name: "Color",
        options: ["Black", "Navy", "Gray", "Olive"],
      },
    },
    rating: 4.7,
    reviewCount: 201,
    reviews: [],
    relatedIds: ["1", "7"],
    inStock: true,
    stockCount: 67,
    sku: "MAJ-001",
    weight: "0.4kg",
    dimensions: "N/A",
    materials: "88% Polyester, 12% Spandex",
    brand: "Aura Clothing",
  },
  {
    id: "4",
    slug: "essential-white-tee",
    name: "Essential White T-Shirt (3-Pack)",
    price: 49.99,
    shortDescription: "Premium basics that every wardrobe needs. Soft, durable, and perfectly fitted.",
    fullDescription: `
      <h3>The Perfect Basic</h3>
      <p>Our Essential White T-Shirts are anything but basic. Made from premium cotton with attention to detail in every stitch.</p>
      <h4>Features:</h4>
      <ul>
        <li>100% premium combed cotton</li>
        <li>Pre-shrunk for perfect fit</li>
        <li>Reinforced shoulder seams</li>
        <li>Classic crew neck</li>
        <li>3-pack value</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash warm, tumble dry medium.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop",
    ],
    category: categories[0], // Men's Wear
    attributes: {
      size: {
        name: "Size",
        options: ["S", "M", "L", "XL", "XXL"],
      },
    },
    rating: 4.9,
    reviewCount: 456,
    reviews: [],
    relatedIds: ["1", "5"],
    inStock: true,
    stockCount: 234,
    sku: "MET-001",
    weight: "0.3kg",
    materials: "100% Premium Combed Cotton",
    brand: "Aura Clothing",
  },
  {
    id: "5",
    slug: "slim-fit-chinos",
    name: "Slim Fit Chino Pants",
    price: 79.99,
    salePrice: 59.99,
    shortDescription: "Versatile chinos that transition from office to weekend with ease.",
    fullDescription: `
      <h3>Versatile Elegance</h3>
      <p>Our Slim Fit Chinos offer the perfect balance of style and comfort. Dress them up or down for any occasion.</p>
      <h4>Features:</h4>
      <ul>
        <li>Stretch cotton blend for comfort</li>
        <li>Slim fit through hip and thigh</li>
        <li>Front slant pockets and back welt pockets</li>
        <li>Belt loops</li>
        <li>Wrinkle-resistant fabric</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash cold, tumble dry low or hang dry.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&h=800&fit=crop",
    ],
    category: categories[0], // Men's Wear
    attributes: {
      size: {
        name: "Waist x Length",
        options: ["30x30", "32x30", "32x32", "34x30", "34x32", "36x32"],
      },
      color: {
        name: "Color",
        options: ["Khaki", "Navy", "Charcoal", "Olive"],
      },
    },
    rating: 4.6,
    reviewCount: 312,
    reviews: [],
    relatedIds: ["1", "2"],
    inStock: true,
    stockCount: 156,
    sku: "MCP-001",
    weight: "0.5kg",
    materials: "97% Cotton, 3% Elastane",
    brand: "Aura Clothing",
  },
  {
    id: "6",
    slug: "floral-midi-dress",
    name: "Floral Print Midi Dress",
    price: 89.99,
    shortDescription: "Elegant floral midi dress perfect for any occasion. Feminine and flattering fit.",
    fullDescription: `
      <h3>Effortless Elegance</h3>
      <p>This beautiful floral midi dress combines timeless design with modern comfort. The perfect piece for any season.</p>
      <h4>Features:</h4>
      <ul>
        <li>Lightweight breathable fabric</li>
        <li>Flattering A-line silhouette</li>
        <li>Hidden side zip closure</li>
        <li>Fully lined</li>
        <li>Midi length hits below knee</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Hand wash cold or dry clean. Hang dry.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=800&fit=crop",
    ],
    category: categories[1], // Women's Wear
    attributes: {
      size: {
        name: "Size",
        options: ["XS", "S", "M", "L", "XL"],
      },
      color: {
        name: "Pattern",
        options: ["Blue Floral", "Pink Floral", "Yellow Floral"],
      },
    },
    rating: 4.8,
    reviewCount: 178,
    reviews: [],
    relatedIds: ["8", "10"],
    inStock: true,
    stockCount: 34,
    sku: "WFD-001",
    weight: "0.3kg",
    materials: "100% Rayon, Polyester Lining",
    brand: "Aura Clothing",
  },
  {
    id: "7",
    slug: "running-sneakers",
    name: "CloudStep Running Sneakers",
    price: 119.99,
    salePrice: 99.99,
    shortDescription: "Lightweight running shoes with superior cushioning and support.",
    fullDescription: `
      <h3>Run on Clouds</h3>
      <p>Our CloudStep Running Sneakers feature advanced cushioning technology that makes every step feel effortless.</p>
      <h4>Features:</h4>
      <ul>
        <li>Responsive foam midsole</li>
        <li>Breathable mesh upper</li>
        <li>Padded collar and tongue</li>
        <li>Durable rubber outsole</li>
        <li>Reflective details for visibility</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Wipe clean with damp cloth. Air dry only.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop",
    ],
    category: categories[2], // Footwear
    attributes: {
      size: {
        name: "US Size",
        options: ["7", "8", "9", "10", "11", "12", "13"],
      },
      color: {
        name: "Color",
        options: ["Black/White", "Navy/Orange", "Gray/Lime"],
      },
    },
    rating: 4.9,
    reviewCount: 445,
    reviews: [],
    relatedIds: ["3", "9"],
    inStock: true,
    stockCount: 89,
    sku: "FRS-001",
    weight: "0.6kg",
    materials: "Mesh Upper, Foam Midsole, Rubber Outsole",
    brand: "Aura Footwear",
  },
  {
    id: "8",
    slug: "leather-crossbody-bag",
    name: "Genuine Leather Crossbody Bag",
    price: 149.99,
    shortDescription: "Elegant leather crossbody bag with multiple compartments. Timeless style.",
    fullDescription: `
      <h3>Luxury Meets Functionality</h3>
      <p>Crafted from genuine leather, this crossbody bag is designed to last while keeping you organized in style.</p>
      <h4>Features:</h4>
      <ul>
        <li>100% genuine leather construction</li>
        <li>Adjustable crossbody strap</li>
        <li>Multiple interior pockets</li>
        <li>Secure zip closure</li>
        <li>Gold-tone hardware</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Wipe with soft cloth. Use leather conditioner regularly.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=800&fit=crop",
    ],
    category: categories[3], // Accessories
    attributes: {
      color: {
        name: "Color",
        options: ["Black", "Brown", "Tan", "Burgundy"],
      },
    },
    rating: 4.7,
    reviewCount: 234,
    reviews: [],
    relatedIds: ["6", "10"],
    inStock: true,
    stockCount: 45,
    sku: "ALB-001",
    weight: "0.5kg",
    dimensions: "25cm x 18cm x 8cm",
    materials: "Genuine Leather, Cotton Lining",
    brand: "Aura Accessories",
  },
  {
    id: "9",
    slug: "athletic-socks-pack",
    name: "Performance Athletic Socks (6-Pack)",
    price: 29.99,
    shortDescription: "Moisture-wicking athletic socks with arch support and cushioning.",
    fullDescription: `
      <h3>Comfort from Ground Up</h3>
      <p>Our Performance Athletic Socks keep your feet comfortable and dry during any activity.</p>
      <h4>Features:</h4>
      <ul>
        <li>Moisture-wicking fabric</li>
        <li>Arch compression support</li>
        <li>Reinforced heel and toe</li>
        <li>Cushioned sole</li>
        <li>6-pack value</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Machine wash warm, tumble dry low.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&h=800&fit=crop",
    ],
    category: categories[3], // Accessories
    attributes: {
      size: {
        name: "Size",
        options: ["S (6-8)", "M (9-11)", "L (12-14)"],
      },
      color: {
        name: "Color Mix",
        options: ["Black/Gray", "White/Black", "Assorted Colors"],
      },
    },
    rating: 4.6,
    reviewCount: 567,
    reviews: [],
    relatedIds: ["7", "3"],
    inStock: true,
    stockCount: 345,
    sku: "AAS-001",
    weight: "0.2kg",
    materials: "75% Polyester, 20% Cotton, 5% Spandex",
    brand: "Aura Accessories",
  },
  {
    id: "10",
    slug: "classic-sunglasses",
    name: "Classic Aviator Sunglasses",
    price: 79.99,
    salePrice: 59.99,
    shortDescription: "Timeless aviator sunglasses with UV protection. Icon style.",
    fullDescription: `
      <h3>Iconic Style</h3>
      <p>Our Classic Aviator Sunglasses offer timeless style with modern lens technology for superior eye protection.</p>
      <h4>Features:</h4>
      <ul>
        <li>100% UV protection</li>
        <li>Polarized lenses</li>
        <li>Durable metal frame</li>
        <li>Comfortable nose pads</li>
        <li>Includes protective case</li>
      </ul>
      <h4>Care Instructions:</h4>
      <p>Clean with microfiber cloth. Store in case when not in use.</p>
    `,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&h=800&fit=crop",
    ],
    category: categories[3], // Accessories
    attributes: {
      color: {
        name: "Frame/Lens",
        options: ["Gold/Brown", "Silver/Gray", "Black/Black"],
      },
    },
    rating: 4.5,
    reviewCount: 289,
    reviews: [],
    relatedIds: ["8", "6"],
    inStock: true,
    stockCount: 123,
    sku: "ASG-001",
    weight: "0.15kg",
    materials: "Metal Frame, Polarized Glass Lenses",
    brand: "Aura Accessories",
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getRelatedProducts(productId: string): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return product.relatedIds
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category.slug === categorySlug);
}

export function getAllProducts(): Product[] {
  return products;
}
