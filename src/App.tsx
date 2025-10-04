// ============================================
// MAIN APP COMPONENT
// ============================================
// This is like the "brain" of our entire app
// It controls what page we see and what's in our shopping cart

// Import React and the useState hook (hook = special function that adds features to our component)
import React, { useState } from 'react';

// Import our reusable components (these are like building blocks)
import { Navbar } from './components/Navbar'; // The top navigation bar
import { Footer } from './components/Footer'; // The bottom footer

// Import all our page components (each page is a different screen)
import { LandingPage } from './pages/LandingPage'; // Home page
import { ProductListingPage } from './pages/ProductListingPage'; // Shop page with all products
import { ProductDetailPage } from './pages/ProductDetailPage'; // Single product page
import { CartPage, CartItemData } from './pages/CartPage'; // Shopping cart page
import { LoginPage } from './pages/LoginPage'; // Login form page
import { SignupPage } from './pages/SignupPage'; // Registration form page
import { CheckoutPage } from './pages/CheckoutPage'; // Checkout page

// Import our product data and types
import { products, Product } from './data/products'; // All products and Product type definition

// This is our main App component - it's exported as default so other files can import it
export default function App() {
  
  // ============================================
  // STATE MANAGEMENT (The App's Memory)
  // ============================================
  // State is like the app's short-term memory - it remembers things while the app is running
  // When state changes, React automatically updates what the user sees
  
  // STATE 1: Which page are we currently showing?
  // useState creates a variable (currentPage) and a function to change it (setCurrentPage)
  // We start on 'home' page
  const [currentPage, setCurrentPage] = useState('home');
  
  // STATE 2: Which product did the user click on to view details?
  // We store the product's ID number (or null if no product is selected)
  // The <number | null> means it can be a number OR null (no value)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  
  // STATE 3: What items are in the shopping cart?
  // This is an array (list) of cart items, each containing a product and quantity
  // CartItemData[] means an array of CartItemData objects
  // We start with an empty array []
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);

  
  // ============================================
  // HELPER FUNCTIONS (Actions the App Can Do)
  // ============================================
  // These are like the "verbs" or "actions" of our app
  
  // FUNCTION 1: Navigate to a different page
  // When user clicks a link, this function runs
  const handleNavigate = (page: string) => {
    // Change the currentPage state to the new page
    setCurrentPage(page);
    
    // Scroll to top of page (0, 0 means x=0, y=0 which is top-left corner)
    window.scrollTo(0, 0);
  };

  // FUNCTION 2: View a specific product's details
  // When user clicks on a product, this function runs
  const handleViewDetails = (productId: number) => {
    // Remember which product was clicked (save its ID)
    setSelectedProductId(productId);
    
    // Change to the product detail page
    setCurrentPage('product-detail');
  };

  // FUNCTION 3: Add a product to the shopping cart
  // This is more complex - it checks if product is already in cart
  const handleAddToCart = (product: Product) => {
    // setCartItems can take a function that receives the previous state
    // prevItems = what was in the cart before
    setCartItems((prevItems) => {
      
      // Search through cart to see if this product is already there
      // .find() looks through the array and returns the first match
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id // Compare product IDs
      );

      // If we found the product already in the cart...
      if (existingItem) {
        // Use .map() to go through all items and update the matching one
        return prevItems.map((item) =>
          // If this is the product we want to update...
          item.product.id === product.id
            // Create a copy of the item with quantity increased by 1
            ? { ...item, quantity: item.quantity + 1 }
            // Otherwise, keep the item as is
            : item
        );
      } else {
        // Product is not in cart, so add it as a new item
        // [...prevItems] spreads (copies) all existing items
        // Then we add our new item with quantity: 1
        return [...prevItems, { product, quantity: 1 }];
      }
    });
  };

  // FUNCTION 4: Update the quantity of an item in cart
  // Used when user clicks +/- buttons on cart page
  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    // Safety check: don't allow quantity less than 1
    if (newQuantity < 1) return; // Exit function early if quantity is 0 or negative
    
    // Update the cart items
    setCartItems((prevItems) =>
      // .map() goes through each item in the cart
      prevItems.map((item) =>
        // If this is the item we want to update...
        item.product.id === productId
          // Create a copy of the item with the new quantity
          ? { ...item, quantity: newQuantity }
          // Otherwise, keep the item unchanged
          : item
      )
    );
  };

  // FUNCTION 5: Remove an item completely from cart
  // When user clicks the trash/delete button
  const handleRemoveItem = (productId: number) => {
    // .filter() creates a new array with only items that pass the test
    setCartItems((prevItems) =>
      // Keep only items that DON'T match the productId we want to remove
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  // FUNCTION 6: Clear all items from cart
  // Used after checkout or when user wants to empty cart
  const handleClearCart = () => {
    // Set cart to an empty array []
    setCartItems([]);
  };

  
  // ============================================
  // CALCULATED VALUES (Computed from State)
  // ============================================
  // These values are calculated based on our state
  // They automatically update when the state changes
  
  // CALCULATION 1: How many total items are in the cart?
  // .reduce() combines all array values into a single value
  // It starts at 0, then adds each item's quantity
  // Example: if cart has 2 items (quantity 3) and (quantity 2), total = 5
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity, // Add this item's quantity to running total
    0 // Start counting from 0
  );

  
  // CALCULATION 2: Get the full product object for the detail page
  // This is a "ternary" or "conditional" expression (condition ? ifTrue : ifFalse)
  const selectedProduct = selectedProductId // Do we have a selected product ID?
    ? products.find((p) => p.id === selectedProductId) || null // Yes: Find that product in our list
    : null; // No: Return null (nothing)

  
  // ============================================
  // RENDER THE CORRECT PAGE
  // ============================================
  // This function decides which page component to show
  // It's like a switchboard that routes to different screens
  
  const renderPage = () => {
    // switch statement checks currentPage and runs matching case
    switch (currentPage) {
      
      // If currentPage is 'home', show the landing page
      case 'home':
        return (
          <LandingPage
            featuredProducts={products.slice(0, 4)} // .slice(0, 4) gets first 4 items from array
            onAddToCart={handleAddToCart} // Pass down our add to cart function
            onViewDetails={handleViewDetails} // Pass down our view details function
            onNavigate={handleNavigate} // Pass down our navigation function
          />
        );

      // If currentPage is 'shop', show all products
      case 'shop':
        return (
          <ProductListingPage
            products={products} // Pass all products
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
          />
        );

      // If currentPage is 'product-detail', show single product
      case 'product-detail':
        return (
          <ProductDetailPage
            product={selectedProduct} // Pass the currently selected product
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        );

      // If currentPage is 'cart', show shopping cart
      case 'cart':
        return (
          <CartPage
            cartItems={cartItems} // Pass current cart items
            onUpdateQuantity={handleUpdateQuantity} // Pass quantity update function
            onRemoveItem={handleRemoveItem} // Pass remove item function
            onNavigate={handleNavigate}
          />
        );

      // If currentPage is 'login', show login form
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;

      // If currentPage is 'signup', show signup form
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} />;

      // If currentPage is 'checkout', show checkout page
      case 'checkout':
        return (
          <CheckoutPage
            cartItems={cartItems}
            onNavigate={handleNavigate}
            onClearCart={handleClearCart} // Pass clear cart function for after order
          />
        );

      // If currentPage doesn't match any case, show home page (fallback)
      default:
        return (
          <LandingPage
            featuredProducts={products.slice(0, 4)}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  
  // ============================================
  // RENDER THE APP (What User Sees)
  // ============================================
  // This return statement defines what gets displayed on screen
  // JSX (JavaScript XML) looks like HTML but it's actually JavaScript
  
  return (
    // Main container div
    // className is like class in HTML, but for React
    // "min-h-screen" = minimum height of full screen
    // "flex flex-col" = use flexbox layout in column direction (stack items vertically)
    <div className="min-h-screen flex flex-col">
      
      {/* Navbar component - always visible at top */}
      {/* We pass it data and functions via "props" (properties) */}
      <Navbar
        currentPage={currentPage} // Tell navbar which page is active
        onNavigate={handleNavigate} // Give navbar ability to navigate
        cartItemCount={cartItemCount} // Show cart count in navbar
      />

      {/* Main content area - this changes based on which page we're on */}
      {/* flex-1 = take up remaining space (pushes footer to bottom) */}
      <main className="flex-1">
        {renderPage()} {/* Call our renderPage function to show current page */}
      </main>

      {/* Footer component - always visible at bottom */}
      <Footer />
    </div>
  );
}
