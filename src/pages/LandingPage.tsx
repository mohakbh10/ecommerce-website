// ============================================
// LANDING PAGE (HOME PAGE)
// ============================================
// This is the first page users see when they visit the site
// Contains: Hero banner, featured products, and features section

// Import React library
import React from 'react';

// Import Product type from data file
import { Product } from '../data/products';

// Import our custom components
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';

// Define what props this page receives from App.tsx
interface LandingPageProps {
  featuredProducts: Product[]; // Array of products to display (usually first 4)
  onAddToCart: (product: Product) => void; // Function to add product to cart
  onViewDetails: (productId: number) => void; // Function to view product details
  onNavigate: (page: string) => void; // Function to navigate to other pages
}

// Export the LandingPage component
export function LandingPage({ 
  featuredProducts, // Receive featured products
  onAddToCart, // Receive add to cart function
  onViewDetails, // Receive view details function
  onNavigate // Receive navigation function
}: LandingPageProps) {
  
  // Return the page JSX
  return (
    // Main container div
    // min-h-screen = minimum height of full screen
    <div className="min-h-screen">
      
      {/* ==================== HERO SECTION ==================== */}
      {/* section = semantic HTML5 element for a section of content */}
      {/* bg-gradient-to-r = background gradient from left to right */}
      {/* from-gray-900 to-gray-700 = gradient from dark gray to lighter gray */}
      {/* text-white = white text color */}
      {/* py-20 = padding top and bottom of 5rem (80px) */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        
        {/* Container for centering content */}
        {/* max-w-7xl = maximum width of 80rem (1280px) */}
        {/* mx-auto = margin left and right auto (centers it) */}
        {/* px-4 sm:px-6 lg:px-8 = responsive horizontal padding */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* text-center = center all text inside */}
          <div className="text-center">
            
            {/* Main Headline */}
            {/* mb-6 = margin bottom of 1.5rem (24px) */}
            <h1 className="mb-6">
              Welcome to TechStore
            </h1>
            
            {/* Subheadline / Description */}
            {/* text-xl = extra large text (1.25rem or 20px) */}
            {/* mb-8 = margin bottom of 2rem (32px) */}
            {/* text-gray-300 = light gray text */}
            {/* max-w-2xl = maximum width of 42rem (672px) */}
            {/* mx-auto = center horizontally */}
            <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Discover the latest and greatest tech products at unbeatable prices. 
              From headphones to laptops, we've got everything you need.
            </p>
            
            {/* Call-to-Action Button */}
            <Button
              onClick={() => onNavigate('shop')} // Navigate to shop page when clicked
              variant="primary" // Use primary button style
              className="bg-white text-black hover:bg-gray-200" // Override colors to white button
            >
              Shop Now {/* Button text */}
            </Button>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED PRODUCTS SECTION ==================== */}
      {/* py-16 = padding top and bottom of 4rem (64px) */}
      {/* bg-gray-50 = very light gray background */}
      <section className="py-16 bg-gray-50">
        
        {/* Container for centering content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          {/* text-center = center the text */}
          {/* mb-12 = margin bottom of 3rem (48px) */}
          <h2 className="text-center mb-12">
            Featured Products
          </h2>

          {/* Product Grid */}
          {/* grid = use CSS grid layout */}
          {/* grid-cols-1 = 1 column on mobile */}
          {/* sm:grid-cols-2 = 2 columns on small screens (640px+) */}
          {/* lg:grid-cols-4 = 4 columns on large screens (1024px+) */}
          {/* gap-6 = space between grid items of 1.5rem (24px) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Loop through featuredProducts array */}
            {/* .map() transforms each product into a ProductCard component */}
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id} // Unique key for React (required for lists)
                product={product} // Pass the product data
                onAddToCart={onAddToCart} // Pass add to cart function
                onViewDetails={onViewDetails} // Pass view details function
              />
            ))}
          </div>

          {/* View All Products Button */}
          {/* text-center = center content */}
          {/* mt-12 = margin top of 3rem (48px) */}
          <div className="text-center mt-12">
            <Button
              onClick={() => onNavigate('shop')} // Navigate to shop page
              variant="outline" // Use outline button style (border only)
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* ==================== FEATURES SECTION ==================== */}
      {/* py-16 = padding top and bottom */}
      <section className="py-16">
        
        {/* Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Grid for 3 feature cards */}
          {/* grid-cols-1 = 1 column on mobile (stacked vertically) */}
          {/* md:grid-cols-3 = 3 columns on medium screens (768px+) */}
          {/* gap-8 = space between items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* FEATURE CARD 1: Free Shipping */}
            {/* text-center = center all content */}
            {/* p-6 = padding all around of 1.5rem (24px) */}
            <div className="text-center p-6">
              
              {/* Icon Circle */}
              {/* w-16 h-16 = square of 4rem (64px) */}
              {/* bg-black = black background */}
              {/* text-white = white text (for emoji) */}
              {/* rounded-full = make it a perfect circle */}
              {/* flex items-center justify-center = center content inside */}
              {/* mx-auto = center the circle horizontally */}
              {/* mb-4 = margin bottom */}
              {/* text-2xl = large text size for emoji */}
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🚚 {/* Truck emoji for shipping */}
              </div>
              
              {/* Feature Title */}
              {/* mb-2 = margin bottom */}
              <h3 className="mb-2">Free Shipping</h3>
              
              {/* Feature Description */}
              {/* text-gray-600 = medium gray text */}
              <p className="text-gray-600">
                Free shipping on all orders over $50
              </p>
            </div>

            {/* FEATURE CARD 2: Secure Payment */}
            <div className="text-center p-6">
              {/* Icon Circle */}
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🔒 {/* Lock emoji for security */}
              </div>
              
              {/* Feature Title */}
              <h3 className="mb-2">Secure Payment</h3>
              
              {/* Feature Description */}
              <p className="text-gray-600">
                100% secure payment processing
              </p>
            </div>

            {/* FEATURE CARD 3: Easy Returns */}
            <div className="text-center p-6">
              {/* Icon Circle */}
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ↩️ {/* Return arrow emoji */}
              </div>
              
              {/* Feature Title */}
              <h3 className="mb-2">Easy Returns</h3>
              
              {/* Feature Description */}
              <p className="text-gray-600">
                30-day return policy on all products
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
