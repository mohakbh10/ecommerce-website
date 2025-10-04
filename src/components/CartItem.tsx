// ============================================
// CART ITEM COMPONENT
// ============================================
// Displays a single item in the shopping cart
// Shows product info with quantity controls and remove button

// Import React library
import React from 'react';

// Import icons from lucide-react
// Trash2 = trash can icon for delete
// Plus = plus icon for increasing quantity
// Minus = minus icon for decreasing quantity
import { Trash2, Plus, Minus } from 'lucide-react';

// Import Product type from data file
import { Product } from '../data/products';

// Define what props this component receives
interface CartItemProps {
  product: Product; // The product data
  quantity: number; // How many of this product in cart
  onUpdateQuantity: (productId: number, newQuantity: number) => void; // Function to change quantity
  onRemove: (productId: number) => void; // Function to remove item
}

// Export the CartItem component
export function CartItem({ product, quantity, onUpdateQuantity, onRemove }: CartItemProps) {
  
  // Calculate the total price for this line item
  // Multiply product price by quantity
  // Example: $100 × 3 = $300
  const totalPrice = product.price * quantity;

  // Return the cart item JSX
  return (
    // Main container
    // flex = use flexbox layout
    // gap-4 = space between children
    // bg-white = white background
    // p-4 = padding all around
    // rounded-lg = large rounded corners
    // shadow-md = medium drop shadow
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow-md">
      
      {/* Product Image */}
      {/* img tag to display the image */}
      {/* w-24 h-24 = square size of 6rem (96px) */}
      {/* object-cover = crop image to fit square without distortion */}
      {/* rounded-md = medium rounded corners */}
      <img
        src={product.image}
        alt={product.name}
        className="w-24 h-24 object-cover rounded-md"
      />

      {/* Product Details Container */}
      {/* flex-1 = take up remaining space (grow to fill) */}
      <div className="flex-1">
        
        {/* Product Name */}
        {/* mb-1 = small margin bottom */}
        <h3 className="mb-1">{product.name}</h3>
        
        {/* Product Price (per unit) */}
        {/* text-gray-600 = medium gray text */}
        {/* mb-2 = margin bottom */}
        <p className="text-gray-600 mb-2">
          ${product.price} {/* Show individual item price */}
        </p>

        {/* Quantity Controls */}
        {/* flex = use flexbox */}
        {/* items-center = vertically center */}
        {/* gap-3 = space between items */}
        <div className="flex items-center gap-3">
          
          {/* Decrease Quantity Button (Minus) */}
          {/* button element */}
          {/* onClick calls onUpdateQuantity with current quantity minus 1 */}
          {/* p-1 = small padding */}
          {/* hover:bg-gray-100 = light gray background on hover */}
          {/* rounded = rounded corners */}
          {/* transition-colors = smooth color change */}
          {/* disabled = button is disabled if quantity is 1 or less (can't go below 1) */}
          <button
            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            disabled={quantity <= 1} // Prevent going below 1
          >
            {/* Minus icon */}
            {/* w-4 h-4 = small size (1rem or 16px) */}
            <Minus className="w-4 h-4" />
          </button>
          
          {/* Quantity Display */}
          {/* span = inline container */}
          {/* w-8 = width of 2rem (32px) */}
          {/* text-center = center the text */}
          <span className="w-8 text-center">{quantity}</span>
          
          {/* Increase Quantity Button (Plus) */}
          {/* onClick calls onUpdateQuantity with current quantity plus 1 */}
          <button
            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            {/* Plus icon */}
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Side: Remove Button and Total Price */}
      {/* flex flex-col = flexbox in column direction (stack vertically) */}
      {/* items-end = align items to right */}
      {/* justify-between = space items apart (button top, price bottom) */}
      <div className="flex flex-col items-end justify-between">
        
        {/* Remove Item Button */}
        {/* onClick calls onRemove to delete this item from cart */}
        {/* p-2 = padding */}
        {/* hover:bg-red-50 = light red background on hover */}
        {/* rounded = rounded corners */}
        {/* text-red-600 = red text color */}
        {/* transition-colors = smooth color change */}
        <button
          onClick={() => onRemove(product.id)}
          className="p-2 hover:bg-red-50 rounded text-red-600 transition-colors"
        >
          {/* Trash icon */}
          {/* w-5 h-5 = size of 1.25rem (20px) */}
          <Trash2 className="w-5 h-5" />
        </button>
        
        {/* Total Price for this line item */}
        {/* mt-2 = margin top */}
        {/* .toFixed(2) = format number to 2 decimal places (e.g., 299.99) */}
        <p className="mt-2">${totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
}
