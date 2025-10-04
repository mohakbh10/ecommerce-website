// ============================================
// CHECKOUT PAGE
// ============================================
// Final step before placing an order
// Shows cart summary and collects shipping information

// Import React and useState hook
import React, { useState } from 'react';

// Import Button component
import { Button } from '../components/Button';

// Import CartItemData type
import { CartItemData } from './CartPage';

// Define what props this page receives
interface CheckoutPageProps {
  cartItems: CartItemData[]; // Items in the shopping cart
  onNavigate: (page: string) => void; // Function to navigate to other pages
  onClearCart: () => void; // Function to empty the cart after order
}

// Export the CheckoutPage component
export function CheckoutPage({ cartItems, onNavigate, onClearCart }: CheckoutPageProps) {
  
  // ============================================
  // STATE: Track shipping form inputs
  // ============================================
  // Use one object to store all shipping information
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '', // Customer's full name
    email: '', // Customer's email
    address: '', // Street address
    city: '', // City name
    zipCode: '', // Postal/ZIP code
    country: '' // Country
  });

  // ============================================
  // CALCULATE ORDER TOTALS
  // ============================================
  // Calculate subtotal, shipping, tax, and grand total
  
  // Subtotal = sum of (price × quantity) for all items
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product.price * item.quantity), 
    0
  );
  
  // Shipping = FREE if subtotal > $50, otherwise $9.99
  // Ternary operator: condition ? ifTrue : ifFalse
  const shipping = subtotal > 50 ? 0 : 9.99;
  
  // Tax = 10% of subtotal
  const tax = subtotal * 0.1;
  
  // Total = subtotal + shipping + tax
  const total = subtotal + shipping + tax;

  // ============================================
  // HANDLE INPUT CHANGES
  // ============================================
  // Update shippingInfo when user types in any field
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.target.name = the input's name attribute
    // e.target.value = what user typed
    
    setShippingInfo({
      ...shippingInfo, // Keep existing data
      [e.target.name]: e.target.value // Update the field that changed
    });
  };

  // ============================================
  // HANDLE ORDER SUBMISSION
  // ============================================
  // Place the order and clear cart
  
  const handleSubmit = (e: React.FormEvent) => {
    // Prevent page reload
    e.preventDefault();
    
    // Show success message (in real app, would send order to backend)
    alert('Order placed successfully! (This is a demo)');
    
    // Clear all items from cart
    onClearCart();
    
    // Navigate back to home page
    onNavigate('home');
    
    // In a real app, you would:
    // 1. Send order data to backend API
    // 2. Backend processes payment
    // 3. Backend creates order in database
    // 4. Backend sends confirmation email
    // 5. Show order confirmation page
  };

  // ============================================
  // EMPTY CART REDIRECT
  // ============================================
  // If cart is empty, user shouldn't be on checkout page
  // Redirect them back to shop
  
  // cartItems.length === 0 means "if cart has no items"
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Empty cart message */}
          <h2 className="mb-4">Your cart is empty</h2>
          
          {/* Back to shop button */}
          <Button onClick={() => onNavigate('shop')} variant="primary">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER THE CHECKOUT PAGE
  // ============================================
  return (
    // Main container
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== PAGE TITLE ==================== */}
        <h1 className="mb-8">Checkout</h1>

        {/* ==================== TWO-COLUMN LAYOUT ==================== */}
        {/* grid = CSS grid layout */}
        {/* grid-cols-1 = 1 column on mobile */}
        {/* lg:grid-cols-3 = 3 columns on large screens */}
        {/* gap-8 = space between columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ==================== LEFT COLUMN: SHIPPING FORM ==================== */}
          {/* lg:col-span-2 = take up 2 of 3 columns */}
          <div className="lg:col-span-2">
            
            {/* Form card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              
              {/* Form title */}
              <h3 className="mb-6">Shipping Information</h3>

              {/* ==================== SHIPPING FORM ==================== */}
              {/* space-y-4 = vertical space between fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* ==================== FULL NAME FIELD ==================== */}
                <div>
                  <label htmlFor="fullName" className="block mb-2">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={shippingInfo.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* ==================== EMAIL FIELD ==================== */}
                <div>
                  <label htmlFor="email" className="block mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={shippingInfo.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* ==================== ADDRESS FIELD ==================== */}
                <div>
                  <label htmlFor="address" className="block mb-2">
                    Street Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={shippingInfo.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* ==================== CITY AND ZIP CODE ROW ==================== */}
                {/* grid grid-cols-2 = 2 columns side by side */}
                {/* gap-4 = space between columns */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* City field */}
                  <div>
                    <label htmlFor="city" className="block mb-2">
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={shippingInfo.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  
                  {/* ZIP code field */}
                  <div>
                    <label htmlFor="zipCode" className="block mb-2">
                      Zip Code
                    </label>
                    <input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      value={shippingInfo.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>

                {/* ==================== COUNTRY FIELD ==================== */}
                <div>
                  <label htmlFor="country" className="block mb-2">
                    Country
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={shippingInfo.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* ==================== MOBILE SUBMIT BUTTON ==================== */}
                {/* lg:hidden = hide on large screens (only show on mobile) */}
                <div className="lg:hidden">
                  <Button type="submit" variant="primary" fullWidth>
                    Place Order - ${total.toFixed(2)}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* ==================== RIGHT COLUMN: ORDER SUMMARY ==================== */}
          {/* lg:col-span-1 = take up 1 of 3 columns */}
          <div className="lg:col-span-1">
            
            {/* Summary card */}
            {/* sticky top-24 = stick to top when scrolling */}
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              
              {/* Section title */}
              <h3 className="mb-6">Order Summary</h3>

              {/* ==================== CART ITEMS LIST ==================== */}
              {/* space-y-3 = vertical space between items */}
              {/* mb-6 = margin bottom */}
              {/* max-h-64 = maximum height (allows scrolling if many items) */}
              {/* overflow-y-auto = show scrollbar if content exceeds max height */}
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                
                {/* Loop through cart items */}
                {cartItems.map((item) => (
                  // flex justify-between = space items apart
                  // text-sm = small font
                  <div key={item.product.id} className="flex justify-between text-sm">
                    
                    {/* Product name and quantity */}
                    {/* text-gray-600 = medium gray */}
                    <span className="text-gray-600">
                      {item.product.name} x {item.quantity}
                    </span>
                    
                    {/* Line item total */}
                    {/* .toFixed(2) = 2 decimal places */}
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* ==================== PRICE BREAKDOWN ==================== */}
              {/* space-y-3 = vertical space */}
              {/* mb-6 = margin bottom */}
              {/* border-t = border on top */}
              {/* pt-4 = padding top */}
              <div className="space-y-3 mb-6 border-t pt-4">
                
                {/* Subtotal row */}
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                {/* Shipping row */}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {/* If shipping is 0, show "FREE", otherwise show price */}
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                
                {/* Tax row */}
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                {/* Total row */}
                {/* border-t = border on top */}
                {/* pt-3 = padding top */}
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span>Total</span>
                    {/* text-2xl = large text */}
                    <span className="text-2xl">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* ==================== DESKTOP SUBMIT BUTTON ==================== */}
              {/* hidden lg:block = hide on mobile, show on large screens */}
              <div className="hidden lg:block">
                <Button
                  onClick={(e: any) => {
                    // Programmatically submit the form
                    // document.querySelector finds the first form element on page
                    const form = document.querySelector('form');
                    if (form) {
                      form.requestSubmit(); // Trigger form submission
                    }
                  }}
                  variant="primary"
                  fullWidth
                >
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
