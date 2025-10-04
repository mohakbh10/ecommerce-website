// ============================================
// CART PAGE (SHOPPING CART)
// ============================================
// This page shows all items in the user's shopping cart
// Users can update quantities, remove items, and proceed to checkout

// Import React
import React from 'react';

// Import Product type
import { Product } from '../data/products';

// Import components
import { CartItem } from '../components/CartItem';
import { Button } from '../components/Button';

// Import shopping bag icon for empty cart state
import { ShoppingBag } from 'lucide-react';

// ============================================
// CART ITEM DATA TYPE
// ============================================
// Define what a cart item looks like
// It's a product PLUS a quantity

// Export so other files (like App.tsx) can use this type
export interface CartItemData {
  product: Product; // The actual product object
  quantity: number; // How many of this product in cart
}

// Define what props this page receives
interface CartPageProps {
  cartItems: CartItemData[]; // Array of items in cart
  onUpdateQuantity: (productId: number, newQuantity: number) => void; // Update item quantity
  onRemoveItem: (productId: number) => void; // Remove item from cart
  onNavigate: (page: string) => void; // Navigate to other pages
}

// Export the CartPage component
export function CartPage({ 
  cartItems, // Cart items array
  onUpdateQuantity, // Update quantity function
  onRemoveItem, // Remove item function
  onNavigate // Navigation function
}: CartPageProps) {
  
  // ============================================
  // CALCULATE TOTAL PRICE
  // ============================================
  // Add up the price of all items in cart
  
  // .reduce() combines all array values into a single value
  // It goes through each item and adds (price × quantity) to the running total
  // Starts counting from 0
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.product.price * item.quantity), // Add this item's total to sum
    0 // Start from 0
  );

  // ============================================
  // EMPTY CART STATE
  // ============================================
  // If cart is empty, show a different screen
  
  // cartItems.length === 0 means "if there are no items in the cart"
  if (cartItems.length === 0) {
    return (
      // Empty cart page layout
      // min-h-screen = minimum height of full screen
      // bg-gray-50 = light gray background
      // py-16 = padding top and bottom
      <div className="min-h-screen bg-gray-50 py-16">
        
        {/* Container */}
        {/* max-w-7xl = maximum width */}
        {/* mx-auto = center horizontally */}
        {/* px-4 sm:px-6 lg:px-8 = responsive padding */}
        {/* text-center = center all text */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Shopping bag icon */}
          {/* w-24 h-24 = large size (6rem or 96px) */}
          {/* mx-auto = center horizontally */}
          {/* text-gray-400 = light gray color */}
          {/* mb-4 = margin bottom */}
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-400 mb-4" />
          
          {/* Empty cart message */}
          {/* mb-4 = margin bottom */}
          <h2 className="mb-4">Your cart is empty</h2>
          
          {/* Subtext */}
          {/* text-gray-600 = medium gray text */}
          {/* mb-8 = margin bottom */}
          <p className="text-gray-600 mb-8">
            Add some products to get started!
          </p>
          
          {/* Continue shopping button */}
          <Button
            onClick={() => onNavigate('shop')} // Go to shop page
            variant="primary" // Black button
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER CART WITH ITEMS
  // ============================================
  return (
    // Main container
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== PAGE TITLE ==================== */}
        {/* mb-8 = margin bottom */}
        <h1 className="mb-8">Shopping Cart</h1>

        {/* ==================== TWO-COLUMN LAYOUT ==================== */}
        {/* grid = use CSS grid */}
        {/* grid-cols-1 = 1 column on mobile (stacked) */}
        {/* lg:grid-cols-3 = 3 columns on large screens */}
        {/* gap-8 = space between columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ==================== LEFT COLUMN: CART ITEMS LIST ==================== */}
          {/* lg:col-span-2 = take up 2 of 3 columns on large screens */}
          {/* space-y-4 = vertical space between items */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Loop through cartItems array and render a CartItem for each */}
            {cartItems.map((item) => (
              <CartItem
                key={item.product.id} // Unique key for React
                product={item.product} // Pass product data
                quantity={item.quantity} // Pass quantity
                onUpdateQuantity={onUpdateQuantity} // Pass update function
                onRemove={onRemoveItem} // Pass remove function
              />
            ))}
          </div>

          {/* ==================== RIGHT COLUMN: ORDER SUMMARY ==================== */}
          {/* lg:col-span-1 = take up 1 of 3 columns on large screens */}
          <div className="lg:col-span-1">
            
            {/* Order summary card */}
            {/* bg-white = white background */}
            {/* p-6 = padding all around */}
            {/* rounded-lg = rounded corners */}
            {/* shadow-md = medium shadow */}
            {/* sticky top-24 = stick to screen when scrolling (24 = 6rem from top) */}
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              
              {/* Section title */}
              {/* mb-6 = margin bottom */}
              <h3 className="mb-6">Order Summary</h3>

              {/* ==================== PRICE BREAKDOWN ==================== */}
              {/* space-y-3 = vertical space between rows */}
              {/* mb-6 = margin bottom */}
              <div className="space-y-3 mb-6">
                
                {/* Subtotal row */}
                {/* flex = use flexbox */}
                {/* justify-between = space items apart (label left, price right) */}
                {/* text-gray-600 = medium gray text */}
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  {/* .toFixed(2) formats to 2 decimal places */}
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                
                {/* Shipping row */}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {/* Ternary operator: if totalPrice > 50, show FREE, otherwise show $9.99 */}
                  <span>{totalPrice > 50 ? 'FREE' : '$9.99'}</span>
                </div>
                
                {/* Tax row (10% of subtotal) */}
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  {/* totalPrice * 0.1 = 10% tax */}
                  <span>${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
                
                {/* Total row */}
                {/* border-t = border on top */}
                {/* pt-3 = padding top */}
                {/* mt-3 = margin top */}
                <div className="border-t pt-3 mt-3">
                  {/* flex = flexbox */}
                  {/* justify-between = space apart */}
                  <div className="flex justify-between">
                    <span>Total</span>
                    {/* text-2xl = large text */}
                    {/* Calculate: subtotal + shipping (if needed) + tax */}
                    {/* totalPrice > 50 ? 0 : 9.99 means if over $50, shipping is $0, else $9.99 */}
                    <span className="text-2xl">
                      ${(totalPrice + (totalPrice > 50 ? 0 : 9.99) + totalPrice * 0.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* ==================== CHECKOUT BUTTON ==================== */}
              <Button
                onClick={() => onNavigate('checkout')} // Navigate to checkout page
                variant="primary" // Black button
                fullWidth // Full width
              >
                Proceed to Checkout
              </Button>

              {/* ==================== CONTINUE SHOPPING LINK ==================== */}
              {/* button styled as a text link */}
              {/* w-full = full width */}
              {/* mt-4 = margin top */}
              {/* text-center = center text */}
              {/* text-gray-600 = medium gray */}
              {/* hover:text-black = turn black on hover */}
              {/* transition-colors = smooth color change */}
              <button
                onClick={() => onNavigate('shop')}
                className="w-full mt-4 text-center text-gray-600 hover:text-black transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
