// ============================================
// PRODUCT DATA FILE
// ============================================
// This file contains all our mock (fake) product data
// In a real app, this would come from a database or API

// ============================================
// PRODUCT TYPE DEFINITION
// ============================================
// This defines what a Product object looks like
// It's like a blueprint or template for product data

// Export so other files can import and use this type
export interface Product {
  id: number; // Unique number to identify each product
  name: string; // Product name (text)
  price: number; // Price in dollars (number with decimals)
  description: string; // Detailed description of the product
  image: string; // URL (web address) of the product image
  category: string; // Category like "Audio", "Electronics", etc.
}

// ============================================
// PRODUCT DATA ARRAY
// ============================================
// This is an array (list) of all our products
// Each object in the array follows the Product interface structure

// Export so other files can import this data
export const products: Product[] = [
  
  // Product 1: Headphones
  {
    id: 1, // Unique ID
    name: "Premium Wireless Headphones", // Product name
    price: 299.99, // Price in dollars
    description: "High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.", // Full description
    image: "https://images.unsplash.com/photo-1713618651165-a3cf7f85506c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFkcGhvbmVzfGVufDF8fHx8MTc1OTQ1NjMzMHww&ixlib=rb-4.1.0&q=80&w=1080", // Image URL from Unsplash
    category: "Audio" // Category
  },
  
  // Product 2: Earbuds
  {
    id: 2,
    name: "Wireless Earbuds Pro",
    price: 199.99,
    description: "Compact wireless earbuds with crystal-clear sound and all-day battery life. Water-resistant and comfortable for extended wear.",
    image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzU5NTUxNTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Audio"
  },
  
  // Product 3: Smart Watch
  {
    id: 3,
    name: "Smart Watch Ultra",
    price: 399.99,
    description: "Advanced smartwatch with fitness tracking, heart rate monitoring, and GPS. Stay connected and healthy with style.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc1OTQ3OTg5OHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Wearables"
  },
  
  // Product 4: Camera
  {
    id: 4,
    name: "Professional Camera Kit",
    price: 1299.99,
    description: "Complete camera kit for professional photography. Includes lens, tripod, and accessories for stunning shots.",
    image: "https://images.unsplash.com/photo-1512025316832-8658f04f8a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzU5NTU3ODI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Cameras"
  },
  
  // Product 5: Laptop
  {
    id: 5,
    name: "Ultra-Slim Laptop",
    price: 1499.99,
    description: "Powerful laptop with sleek design, long battery life, and high-performance processor. Perfect for work and play.",
    image: "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NTk1MDM3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Computers"
  },
  
  // Product 6: Smartphone
  {
    id: 6,
    name: "Flagship Smartphone",
    price: 999.99,
    description: "Latest flagship smartphone with advanced camera system, 5G connectivity, and stunning display.",
    image: "https://images.unsplash.com/photo-1636308093602-b1f355e8720d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlfGVufDF8fHx8MTc1OTUzMzM2NHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Phones"
  },
  
  // Product 7: Tablet
  {
    id: 7,
    name: "Pro Tablet",
    price: 799.99,
    description: "Versatile tablet for creativity and productivity. Perfect for drawing, note-taking, and entertainment.",
    image: "https://images.unsplash.com/photo-1672239069328-dd1535c0d78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2V8ZW58MXx8fHwxNzU5NTYzMzA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Tablets"
  },
  
  // Product 8: Speaker
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    price: 149.99,
    description: "Powerful portable speaker with 360-degree sound. Waterproof and perfect for outdoor adventures.",
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyfGVufDF8fHx8MTc1OTU2MzIyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Audio"
  }
];

// ============================================
// HOW TO USE THIS DATA
// ============================================
// In other files, import like this:
// import { products, Product } from './data/products';
//
// Then you can:
// - Loop through products: products.map(product => ...)
// - Find a product: products.find(p => p.id === 1)
// - Filter products: products.filter(p => p.category === 'Audio')
