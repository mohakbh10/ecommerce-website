// ============================================
// PRODUCT LISTING PAGE (SHOP PAGE)
// ============================================
// This page shows ALL products in a grid
// Includes category filtering so users can filter by category

// Import React and useState hook
import React, { useState } from 'react';

// Import Product type
import { Product } from '../data/products';

// Import ProductCard component
import { ProductCard } from '../components/ProductCard';

// Define what props this page receives
interface ProductListingPageProps {
  products: Product[]; // Array of all products to display
  onAddToCart: (product: Product) => void; // Function to add product to cart
  onViewDetails: (productId: number) => void; // Function to view product details
}

// Export the ProductListingPage component
export function ProductListingPage({ 
  products, // All products
  onAddToCart, // Add to cart function
  onViewDetails // View details function
}: ProductListingPageProps) {
  
  // ============================================
  // STATE: Track which category filter is selected
  // ============================================
  // Default to 'All' to show all products initially
  // string type means it stores text like 'All', 'Audio', 'Computers', etc.
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // ============================================
  // GET UNIQUE CATEGORIES FROM PRODUCTS
  // ============================================
  // We want to create filter buttons for each category
  
  // Step 1: products.map(p => p.category) creates array of all categories
  //         Example: ['Audio', 'Audio', 'Wearables', 'Computers', 'Audio']
  // Step 2: new Set(...) removes duplicates
  //         Example: Set { 'Audio', 'Wearables', 'Computers' }
  // Step 3: [...] spreads the Set back into an array
  // Step 4: ['All', ...] adds 'All' option at the beginning
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // ============================================
  // FILTER PRODUCTS BY SELECTED CATEGORY
  // ============================================
  // This creates a new array of products that match the filter
  
  // Ternary operator (condition ? ifTrue : ifFalse)
  // If selectedCategory is 'All', show all products
  // Otherwise, filter to show only products matching the category
  const filteredProducts = selectedCategory === 'All'
    ? products // Show all products
    : products.filter(p => p.category === selectedCategory); // Show only matching products

  // ============================================
  // RENDER THE PAGE
  // ============================================
  return (
    // Main container
    // min-h-screen = minimum height of full screen
    // bg-gray-50 = light gray background
    // py-8 = padding top and bottom
    <div className="min-h-screen bg-gray-50 py-8">
      
      {/* Container for centering content */}
      {/* max-w-7xl = maximum width */}
      {/* mx-auto = center horizontally */}
      {/* px-4 sm:px-6 lg:px-8 = responsive padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== PAGE HEADER ==================== */}
        {/* mb-8 = margin bottom */}
        <div className="mb-8">
          {/* Page Title */}
          {/* mb-4 = margin bottom */}
          <h1 className="mb-4">Our Products</h1>
          
          {/* Page Description */}
          {/* text-gray-600 = medium gray text */}
          <p className="text-gray-600">
            Browse our complete collection of tech products
          </p>
        </div>

        {/* ==================== CATEGORY FILTER BUTTONS ==================== */}
        {/* mb-8 = margin bottom */}
        {/* flex = use flexbox layout */}
        {/* flex-wrap = allow buttons to wrap to next line on small screens */}
        {/* gap-3 = space between buttons */}
        <div className="mb-8 flex flex-wrap gap-3">
          
          {/* Loop through categories array and create a button for each */}
          {categories.map((category) => (
            <button
              key={category} // Unique key for React
              onClick={() => setSelectedCategory(category)} // Update selected category when clicked
              className={`
                px-4 py-2 rounded-lg transition-colors
                ${selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
                }
              `}
              // If this category is selected:
              //   - bg-black = black background
              //   - text-white = white text
              // If not selected:
              //   - bg-white = white background
              //   - text-gray-700 = dark gray text
              //   - hover:bg-gray-100 = light gray on hover
            >
              {category} {/* Display category name */}
            </button>
          ))}
        </div>

        {/* ==================== PRODUCT GRID ==================== */}
        {/* grid = use CSS grid layout */}
        {/* grid-cols-1 = 1 column on mobile */}
        {/* sm:grid-cols-2 = 2 columns on small screens */}
        {/* lg:grid-cols-3 = 3 columns on large screens */}
        {/* xl:grid-cols-4 = 4 columns on extra large screens */}
        {/* gap-6 = space between grid items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Loop through filtered products and create a ProductCard for each */}
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id} // Unique key for React
              product={product} // Pass product data
              onAddToCart={onAddToCart} // Pass add to cart function
              onViewDetails={onViewDetails} // Pass view details function
            />
          ))}
        </div>

        {/* ==================== EMPTY STATE MESSAGE ==================== */}
        {/* Only show this if there are no products in the filtered list */}
        {/* && is the AND operator - both sides must be true */}
        {/* If filteredProducts.length === 0 is true, show the div */}
        {filteredProducts.length === 0 && (
          // text-center = center text
          // py-12 = padding top and bottom
          <div className="text-center py-12">
            {/* text-gray-500 = medium gray text */}
            <p className="text-gray-500">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
