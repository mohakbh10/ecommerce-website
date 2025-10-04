// ============================================
// NAVBAR COMPONENT
// ============================================
// The navigation bar at the top of every page
// Shows logo, menu links, cart icon, and login button

// Import React library
import React from 'react';

// Import icons from lucide-react (icon library)
// ShoppingCart = shopping cart icon
// User = user/person icon for login
import { ShoppingCart, User } from 'lucide-react';

// Define what props this component needs
interface NavbarProps {
  currentPage: string; // Which page is currently active
  onNavigate: (page: string) => void; // Function to change pages
  cartItemCount: number; // How many items in cart (for the badge)
}

// Export the Navbar component
export function Navbar({ currentPage, onNavigate, cartItemCount }: NavbarProps) {
  
  // Create an array of navigation links
  // Each link has a display name and a page identifier
  const navLinks = [
    { name: 'Home', page: 'home' }, // First link
    { name: 'Shop', page: 'shop' }, // Second link
  ];

  // Return the navbar JSX
  return (
    // nav = semantic HTML5 element for navigation
    // bg-white = white background
    // border-b = border on bottom
    // border-gray-200 = light gray border color
    // sticky top-0 = stick to top when scrolling
    // z-50 = layer priority (high number = on top)
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      
      {/* Container to center content and add padding */}
      {/* max-w-7xl = maximum width of 80rem */}
      {/* mx-auto = margin left and right auto (centers it) */}
      {/* px-4 sm:px-6 lg:px-8 = responsive padding (4 on small, 6 on medium, 8 on large screens) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main navbar row */}
        {/* flex = use flexbox layout */}
        {/* justify-between = space items apart (logo left, icons right) */}
        {/* items-center = vertically center items */}
        {/* h-16 = height of 4rem (64px) */}
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Brand Name */}
          {/* cursor-pointer = show hand cursor on hover */}
          <div 
            className="cursor-pointer"
            onClick={() => onNavigate('home')} // Navigate to home when clicked
          >
            <h2>TechStore</h2> {/* Brand name */}
          </div>

          {/* Navigation Links (hidden on mobile, visible on medium+ screens) */}
          {/* hidden = hide on mobile */}
          {/* md:flex = show with flexbox on medium screens and up */}
          {/* space-x-8 = horizontal space between children */}
          <div className="hidden md:flex space-x-8">
            
            {/* Loop through navLinks array and create a button for each */}
            {/* .map() creates a new array by transforming each item */}
            {navLinks.map((link) => (
              <button
                key={link.page} // Unique key for React to track items
                onClick={() => onNavigate(link.page)} // Navigate when clicked
                className={`
                  px-3 py-2 transition-colors
                  ${currentPage === link.page 
                    ? 'text-black border-b-2 border-black' 
                    : 'text-gray-600 hover:text-black'
                  }
                `}
                // If this link's page matches currentPage, it's active (black with underline)
                // Otherwise, it's inactive (gray, turns black on hover)
              >
                {link.name} {/* Display link text like "Home" or "Shop" */}
              </button>
            ))}
          </div>

          {/* Right side: Cart and Login icons */}
          {/* flex = flexbox layout */}
          {/* items-center = vertically center */}
          {/* space-x-4 = horizontal spacing between items */}
          <div className="flex items-center space-x-4">
            
            {/* Cart Icon Button */}
            {/* relative = position context for absolute badge */}
            <button
              onClick={() => onNavigate('cart')} // Go to cart page when clicked
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {/* Shopping cart icon */}
              {/* w-6 h-6 = width and height of 1.5rem (24px) */}
              <ShoppingCart className="w-6 h-6" />
              
              {/* Cart count badge - only show if there are items */}
              {/* This uses conditional rendering with && (AND operator) */}
              {/* If cartItemCount > 0 is true, show the span */}
              {cartItemCount > 0 && (
                // absolute = position relative to parent
                // -top-1 -right-1 = nudge up and right to overlap icon
                // bg-black = black background
                // text-white = white text
                // rounded-full = make it a circle
                // w-5 h-5 = size
                // flex items-center justify-center = center content
                // text-xs = extra small font
                <span className="absolute -top-1 -right-1 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartItemCount} {/* Show the number */}
                </span>
              )}
            </button>

            {/* Login Icon Button */}
            <button
              onClick={() => onNavigate('login')} // Go to login page
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {/* User icon */}
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links (visible only on small screens) */}
        {/* md:hidden = hide on medium screens and up */}
        {/* flex = use flexbox */}
        {/* space-x-4 = horizontal spacing */}
        {/* pb-3 = padding bottom */}
        <div className="md:hidden flex space-x-4 pb-3">
          
          {/* Same navigation links but for mobile */}
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => onNavigate(link.page)}
              className={`
                px-3 py-1 transition-colors
                ${currentPage === link.page 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-600'
                }
              `}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
