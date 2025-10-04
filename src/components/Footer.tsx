// ============================================
// FOOTER COMPONENT
// ============================================
// The footer shown at the bottom of every page
// Contains company info, links, and contact details

// Import React library
import React from 'react';

// Export the Footer component (doesn't need any props)
export function Footer() {
  
  // Return the footer JSX
  return (
    // footer = semantic HTML5 element for page footer
    // bg-gray-900 = very dark gray background
    // text-white = white text
    // mt-auto = margin-top auto (pushes footer to bottom when using flex)
    <footer className="bg-gray-900 text-white mt-auto">
      
      {/* Container for centering content */}
      {/* max-w-7xl = maximum width of 80rem */}
      {/* mx-auto = center horizontally */}
      {/* px-4 sm:px-6 lg:px-8 = responsive horizontal padding */}
      {/* py-12 = vertical padding of 3rem (48px) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Grid layout for footer columns */}
        {/* grid = enable CSS grid */}
        {/* grid-cols-1 = 1 column on mobile */}
        {/* md:grid-cols-3 = 3 columns on medium screens and up */}
        {/* gap-8 = space between grid items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* COLUMN 1: Company Info */}
          <div>
            <h3 className="mb-4">TechStore</h3> {/* Company name */}
            {/* mb-4 = margin bottom */}
            
            {/* Company description */}
            {/* text-gray-400 = light gray text */}
            <p className="text-gray-400">
              Your one-stop shop for the latest tech products and gadgets.
            </p>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4> {/* Section title */}
            
            {/* Unordered list of links */}
            {/* space-y-2 = vertical space between list items */}
            {/* text-gray-400 = light gray text */}
            <ul className="space-y-2 text-gray-400">
              <li>About Us</li> {/* List item */}
              <li>Contact</li>
              <li>Shipping Info</li>
              <li>Returns</li>
            </ul>
          </div>

          {/* COLUMN 3: Contact Info */}
          <div>
            <h4 className="mb-4">Contact</h4> {/* Section title */}
            
            {/* Contact information list */}
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@techstore.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Tech Street, CA 94000</li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        {/* border-t = border on top */}
        {/* border-gray-800 = dark gray border */}
        {/* mt-8 = margin top */}
        {/* pt-8 = padding top */}
        {/* text-center = center text */}
        {/* text-gray-400 = light gray text */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          {/* &copy; is HTML entity for copyright symbol © */}
          <p>&copy; 2025 TechStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
