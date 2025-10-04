// ============================================
// PRODUCT DETAIL PAGE
// ============================================
// This page shows detailed information about a SINGLE product
// User can select quantity and add to cart from here

// Import React and useState hook
import React, { useState } from 'react';

// Import Product type
import { Product } from '../data/products';

// Import our custom Button component
import { Button } from '../components/Button';

// Import ArrowLeft icon for back button
import { ArrowLeft } from 'lucide-react';

// Define what props this page receives
interface ProductDetailPageProps {
  product: Product | null; // The product to display (null if not found)
  onAddToCart: (product: Product) => void; // Function to add product to cart
  onNavigate: (page: string) => void; // Function to navigate to other pages
}

// Export the ProductDetailPage component
export function ProductDetailPage({ 
  product, // The product to display
  onAddToCart, // Add to cart function
  onNavigate // Navigation function
}: ProductDetailPageProps) {
  
  // ============================================
  // STATE: Track quantity user wants to add
  // ============================================
  // Default to 1 (minimum order quantity)
  // User can increase/decrease this with +/- buttons
  const [quantity, setQuantity] = useState(1);

  // ============================================
  // ERROR HANDLING: If product not found
  // ============================================
  // This happens if user navigates to detail page without selecting a product
  // We show an error message and button to go back to shop
  
  // if (!product) means "if product is null or undefined"
  if (!product) {
    return (
      // Error page layout
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Error message */}
          {/* text-gray-600 = medium gray text */}
          <p className="text-gray-600">Product not found</p>
          
          {/* Back to Shop button */}
          {/* mt-4 = margin top */}
          <Button
            onClick={() => onNavigate('shop')} // Go back to shop page
            variant="outline" // Use outline button style
            className="mt-4"
          >
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  // ============================================
  // HANDLE ADD TO CART WITH QUANTITY
  // ============================================
  // This function adds the product to cart multiple times based on quantity
  // For example, if quantity is 3, it calls onAddToCart 3 times
  
  const handleAddToCart = () => {
    // for loop runs from 0 to quantity (not including quantity)
    // i < quantity means "while i is less than quantity"
    // i++ means "increase i by 1 each time"
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product); // Add product to cart (once per loop)
    }
  };

  // ============================================
  // RENDER THE PAGE
  // ============================================
  return (
    // Main container
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== BACK BUTTON ==================== */}
        {/* button element */}
        {/* onClick navigates back to shop page */}
        {/* flex = use flexbox */}
        {/* items-center = vertically center items */}
        {/* gap-2 = space between icon and text */}
        {/* text-gray-600 = medium gray text */}
        {/* hover:text-black = turn black on hover */}
        {/* mb-6 = margin bottom */}
        {/* transition-colors = smooth color change animation */}
        <button
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2 text-gray-600 hover:text-black mb-6 transition-colors"
        >
          {/* Arrow icon */}
          {/* w-5 h-5 = size of 1.25rem (20px) */}
          <ArrowLeft className="w-5 h-5" />
          Back to Shop {/* Button text */}
        </button>

        {/* ==================== PRODUCT DETAILS CARD ==================== */}
        {/* bg-white = white background */}
        {/* rounded-lg = large rounded corners */}
        {/* shadow-lg = large drop shadow */}
        {/* overflow-hidden = crop anything outside borders */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          
          {/* Grid layout: 2 columns (image on left, info on right) */}
          {/* grid = use CSS grid */}
          {/* grid-cols-1 = 1 column on mobile (stacked) */}
          {/* lg:grid-cols-2 = 2 columns on large screens (side by side) */}
          {/* gap-8 = space between columns */}
          {/* p-8 = padding all around */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            
            {/* ==================== LEFT COLUMN: PRODUCT IMAGE ==================== */}
            <div>
              {/* Product image */}
              {/* w-full = width 100% */}
              {/* h-96 = height of 24rem (384px) */}
              {/* object-cover = crop image to fit without distortion */}
              {/* rounded-lg = rounded corners */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            {/* ==================== RIGHT COLUMN: PRODUCT INFO ==================== */}
            {/* flex flex-col = flexbox in column direction (stack items vertically) */}
            <div className="flex flex-col">
              
              {/* Category Badge */}
              {/* mb-2 = margin bottom */}
              <div className="mb-2">
                {/* span = inline container */}
                {/* inline-block = allow padding/margin on inline element */}
                {/* bg-gray-200 = light gray background */}
                {/* text-gray-700 = dark gray text */}
                {/* px-3 py-1 = padding horizontal and vertical */}
                {/* rounded-full = pill shape (fully rounded) */}
                {/* text-sm = small font size */}
                <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {product.category} {/* Display category like "Audio" */}
                </span>
              </div>

              {/* Product Name */}
              {/* mb-4 = margin bottom */}
              <h1 className="mb-4">{product.name}</h1>
              
              {/* Product Price */}
              {/* mb-6 = margin bottom */}
              <div className="mb-6">
                {/* text-3xl = extra large text (1.875rem or 30px) */}
                <span className="text-3xl">${product.price}</span>
              </div>

              {/* Product Description */}
              {/* text-gray-600 = medium gray text */}
              {/* mb-8 = margin bottom */}
              <p className="text-gray-600 mb-8">
                {product.description}
              </p>

              {/* ==================== QUANTITY SELECTOR ==================== */}
              {/* mb-6 = margin bottom */}
              <div className="mb-6">
                {/* Label */}
                {/* block = display as block element (takes full width) */}
                {/* mb-2 = margin bottom */}
                <label className="block mb-2">Quantity</label>
                
                {/* Quantity controls container */}
                {/* flex = use flexbox */}
                {/* items-center = vertically center */}
                {/* gap-3 = space between items */}
                <div className="flex items-center gap-3">
                  
                  {/* Decrease button (-) */}
                  {/* Math.max(1, quantity - 1) ensures quantity never goes below 1 */}
                  {/* Math.max returns the larger of two numbers */}
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
                  >
                    - {/* Minus symbol */}
                  </button>
                  
                  {/* Quantity display */}
                  {/* w-12 = width of 3rem (48px) */}
                  {/* text-center = center the number */}
                  <span className="w-12 text-center">{quantity}</span>
                  
                  {/* Increase button (+) */}
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
                  >
                    + {/* Plus symbol */}
                  </button>
                </div>
              </div>

              {/* ==================== ADD TO CART BUTTON ==================== */}
              {/* fullWidth prop makes button take full width */}
              {/* .toFixed(2) formats number to 2 decimal places */}
              {/* product.price * quantity calculates total price */}
              <Button
                onClick={handleAddToCart} // Call our handleAddToCart function
                variant="primary" // Black button
                fullWidth // Full width
              >
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </Button>

              {/* ==================== PRODUCT FEATURES LIST ==================== */}
              {/* mt-8 = margin top */}
              {/* pt-8 = padding top */}
              {/* border-t = border on top */}
              {/* border-gray-200 = light gray border */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                
                {/* Section title */}
                {/* mb-4 = margin bottom */}
                <h3 className="mb-4">Features</h3>
                
                {/* Features list */}
                {/* ul = unordered list */}
                {/* space-y-2 = vertical space between list items */}
                {/* text-gray-600 = medium gray text */}
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Premium quality materials</li>
                  <li>✓ 1-year manufacturer warranty</li>
                  <li>✓ Free shipping on orders over $50</li>
                  <li>✓ 30-day return policy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
