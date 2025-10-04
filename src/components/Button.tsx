// ============================================
// BUTTON COMPONENT
// ============================================
// A reusable button that can have different styles
// This is like a template that we can use anywhere in our app

// Import React library
import React from 'react';

// Define what properties (props) this button can receive
// Interface is like a contract - it defines the shape of an object
interface ButtonProps {
  children: React.ReactNode; // The content inside button (text, icons, etc.)
  onClick?: () => void; // Function to run when clicked (? means optional)
  variant?: 'primary' | 'secondary' | 'outline'; // Button style options
  type?: 'button' | 'submit' | 'reset'; // HTML button type
  className?: string; // Additional Tailwind classes to add
  fullWidth?: boolean; // Should button be full width of container?
}

// Export our Button component so other files can use it
export function Button({ 
  children, // What's inside the button
  onClick, // What happens when clicked
  variant = 'primary', // Default to 'primary' style if not specified
  type = 'button', // Default to 'button' type
  className = '', // Default to empty string (no extra classes)
  fullWidth = false // Default to not full width
}: ButtonProps) {
  
  // Create an object with different styles for each variant
  // This makes it easy to switch between different button appearances
  const variantStyles = {
    primary: 'bg-black text-white hover:bg-gray-800', // Black button with white text
    secondary: 'bg-gray-200 text-black hover:bg-gray-300', // Gray button with black text
    outline: 'border-2 border-black bg-transparent text-black hover:bg-black hover:text-white' // Outlined button
  };

  // Return the actual button element
  return (
    <button
      type={type} // Set the button type
      onClick={onClick} // Attach click handler
      className={`
        px-6 py-3 rounded-lg transition-colors duration-200
        ${variantStyles[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      // Explanation of classes:
      // px-6 = padding left/right of 1.5rem (24px)
      // py-3 = padding top/bottom of 0.75rem (12px)
      // rounded-lg = large rounded corners
      // transition-colors = smooth color change animation
      // duration-200 = animation takes 200ms
      // ${variantStyles[variant]} = insert the styles for chosen variant
      // ${fullWidth ? 'w-full' : ''} = if fullWidth is true, add 'w-full' class
      // ${className} = add any custom classes passed as prop
    >
      {children} {/* Display whatever content was passed inside the button */}
    </button>
  );
}
