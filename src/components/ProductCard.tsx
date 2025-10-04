// ============================================
// PRODUCT CARD COMPONENT
// ============================================
// Displays a single product in a card format
// Used in grids on the shop page and home page

// Import React library
import React from 'react';

// Import the Product type from our data file
import { Product } from '../data/products';

// Import our custom Button component
import { Button } from './Button';

// Define what props this component receives
interface ProductCardProps {
  product: Product; // The product data to display
  onAddToCart: (product: Product) => void; // Function to add product to cart
  onViewDetails: (productId: number) => void; // Function to view product details
}

// Export the ProductCard component
export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  
  // Return the card JSX
  return (
    // Main card container
    // bg-white = white background
    // rounded-lg = large rounded corners
    // shadow-md = medium drop shadow
    // overflow-hidden = crop anything that goes outside borders
    // hover:shadow-xl = extra large shadow on hover (mouse over)
    // transition-shadow = smooth shadow animation
    // duration-300 = animation takes 300ms
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      
      {/* Product Image Container */}
      {/* cursor-pointer = show hand cursor (indicates it's clickable) */}
      {/* overflow-hidden = crop image if it gets too big */}
      <div 
        className="cursor-pointer overflow-hidden"
        onClick={() => onViewDetails(product.id)} // Navigate to detail page when clicked
      >
        {/* Product Image */}
        {/* img tag displays the image */}
        {/* src = source URL of the image */}
        {/* alt = alternative text for screen readers and if image fails to load */}
        {/* w-full = width 100% of container */}
        {/* h-64 = height of 16rem (256px) */}
        {/* object-cover = crop image to fit without distortion */}
        {/* hover:scale-105 = zoom in to 105% on hover */}
        {/* transition-transform = smooth zoom animation */}
        {/* duration-300 = animation takes 300ms */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info Container */}
      {/* p-4 = padding all around of 1rem (16px) */}
      <div className="p-4">
        
        {/* Product Name */}
        {/* mb-2 = margin bottom of 0.5rem (8px) */}
        {/* cursor-pointer = show hand cursor */}
        {/* hover:text-gray-600 = change text to gray on hover */}
        {/* transition-colors = smooth color change animation */}
        <h3 
          className="mb-2 cursor-pointer hover:text-gray-600 transition-colors"
          onClick={() => onViewDetails(product.id)} // Navigate to detail page
        >
          {product.name} {/* Display product name like "Premium Headphones" */}
        </h3>

        {/* Category Badge */}
        {/* text-gray-500 = medium gray text */}
        {/* mb-3 = margin bottom */}
        {/* text-sm = small font size */}
        <p className="text-gray-500 mb-3 text-sm">
          {product.category} {/* Display category like "Audio" or "Electronics" */}
        </p>

        {/* Price and Button Row */}
        {/* flex = use flexbox layout */}
        {/* items-center = vertically center items */}
        {/* justify-between = space items apart (price left, button right) */}
        <div className="flex items-center justify-between">
          
          {/* Price */}
          {/* span = inline container for text */}
          {/* text-2xl = large text (1.5rem or 24px) */}
          <span className="text-2xl">
            ${product.price} {/* Display price with $ symbol */}
          </span>
          
          {/* Add to Cart Button */}
          <Button
            onClick={() => onAddToCart(product)} // Call onAddToCart function when clicked
            variant="primary" // Use primary (black) button style
            className="text-sm px-4 py-2" // Extra classes: small text, custom padding
          >
            Add to Cart {/* Button text */}
          </Button>
        </div>
      </div>
    </div>
  );
}
