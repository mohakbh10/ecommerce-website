// ============================================
// LOGIN PAGE
// ============================================
// Simple login form (UI only - no real authentication)
// In a real app, this would send credentials to a backend server

// Import React and useState hook
import React, { useState } from 'react';

// Import Button component
import { Button } from '../components/Button';

// Import axios for HTTP requests
import axios from 'axios';

// Define what props this page receives
interface LoginPageProps {
  onNavigate: (page: string) => void; // Function to navigate to other pages
}
interface LoginResponse {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}
// Export the LoginPage component
export function LoginPage({ onNavigate }: LoginPageProps) {
  
  // ============================================
  // STATE: Track form input values
  // ============================================
  // We need to track what the user types in each input field
  
  // State for email input
  // Default to empty string ''
  const [email, setEmail] = useState('');
  
  // State for password input
  // Default to empty string ''
  const [password, setPassword] = useState('');

  // ============================================
  // HANDLE FORM SUBMISSION
  // ============================================
  // This function runs when user clicks "Sign In" button
  
  const handleSubmit = async (e: React.FormEvent) => {
    // e.preventDefault() stops the form from reloading the page
    // By default, HTML forms reload the page when submitted
    // We prevent that so we can handle it with JavaScript
    e.preventDefault();
    
    try {
      const res = await axios.post<LoginResponse>('http://localhost:5001/api/auth/login', {
        email,
        password
      });

      console.log(res.data);
      alert('Login successful!');
      // In real app: store token in localStorage/sessionStorage
      // localStorage.setItem('token', res.data.token);
      // ✅ Save token for future requests
      localStorage.setItem('token', res.data.token);

      // ✅ Optional: save user info if needed
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onNavigate('home'); // go to home page
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.error || 'Login failed');
    }
    // In a real app, you would:
    // 1. Send email and password to your backend API
    // 2. Backend checks if credentials are correct
    // 3. Backend sends back a token or session
    // 4. Save token and navigate to home page
  };

  // ============================================
  // RENDER THE PAGE
  // ============================================
  return (
    // Main container
    // min-h-screen = minimum height of full screen
    // bg-gray-50 = light gray background
    // py-16 = padding top and bottom
    <div className="min-h-screen bg-gray-50 py-16">
      
      {/* Centered container for login card */}
      {/* max-w-md = maximum width of 28rem (448px) */}
      {/* mx-auto = center horizontally */}
      {/* px-4 sm:px-6 lg:px-8 = responsive padding */}
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== LOGIN CARD ==================== */}
        {/* bg-white = white background */}
        {/* p-8 = padding all around */}
        {/* rounded-lg = rounded corners */}
        {/* shadow-lg = large drop shadow */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          
          {/* Card title */}
          {/* text-center = center the text */}
          {/* mb-8 = margin bottom */}
          <h2 className="text-center mb-8">Login to Your Account</h2>

          {/* ==================== LOGIN FORM ==================== */}
          {/* form element for semantic HTML */}
          {/* onSubmit triggers when form is submitted (button clicked or Enter pressed) */}
          {/* space-y-6 = vertical space between form fields */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* ==================== EMAIL INPUT FIELD ==================== */}
            <div>
              {/* Label for email input */}
              {/* htmlFor connects label to input (clicking label focuses input) */}
              {/* block = display as block element */}
              {/* mb-2 = margin bottom */}
              <label htmlFor="email" className="block mb-2">
                Email Address
              </label>
              
              {/* Email input field */}
              {/* id connects to label's htmlFor */}
              {/* type="email" = shows email keyboard on mobile, validates email format */}
              {/* value={email} = controlled input (React controls the value) */}
              {/* onChange runs every time user types */}
              {/* (e) => setEmail(e.target.value) updates state with what user typed */}
              {/* placeholder = gray text shown when input is empty */}
              {/* required = HTML5 validation (form won't submit if empty) */}
              {/* w-full = full width */}
              {/* px-4 py-3 = padding */}
              {/* border border-gray-300 = gray border */}
              {/* rounded-lg = rounded corners */}
              {/* focus:outline-none = remove default browser outline */}
              {/* focus:ring-2 focus:ring-black = show black ring when focused */}
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* ==================== PASSWORD INPUT FIELD ==================== */}
            <div>
              {/* Label */}
              <label htmlFor="password" className="block mb-2">
                Password
              </label>
              
              {/* Password input */}
              {/* type="password" = hides characters with dots ••••• */}
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* ==================== FORGOT PASSWORD LINK ==================== */}
            {/* text-right = align content to right */}
            <div className="text-right">
              {/* button element styled as a link */}
              {/* type="button" = prevents form submission when clicked */}
              {/* text-sm = small font */}
              {/* text-gray-600 = medium gray */}
              {/* hover:text-black = turn black on hover */}
              {/* transition-colors = smooth color change */}
              <button
                type="button"
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {/* ==================== SUBMIT BUTTON ==================== */}
            {/* type="submit" = submits the form when clicked */}
            {/* fullWidth = make button full width */}
            <Button type="submit" variant="primary" fullWidth>
              Sign In
            </Button>
          </form>

          {/* ==================== DIVIDER ==================== */}
          {/* relative = position context for children */}
          {/* my-8 = margin top and bottom */}
          <div className="relative my-8">
            
            {/* Horizontal line */}
            {/* absolute inset-0 = position absolute, fill entire parent */}
            {/* flex items-center = vertically center content */}
            <div className="absolute inset-0 flex items-center">
              {/* w-full = full width */}
              {/* border-t = border on top */}
              {/* border-gray-300 = light gray */}
              <div className="w-full border-t border-gray-300"></div>
            </div>
            
            {/* Text in middle of line */}
            {/* relative = position on top of line */}
            {/* flex justify-center = horizontally center */}
            {/* text-sm = small font */}
            <div className="relative flex justify-center text-sm">
              {/* px-2 = padding left and right (creates space around text) */}
              {/* bg-white = white background (covers the line) */}
              {/* text-gray-500 = medium gray text */}
              <span className="px-2 bg-white text-gray-500">
                Don't have an account?
              </span>
            </div>
          </div>

          {/* ==================== SIGN UP LINK/BUTTON ==================== */}
          <Button
            onClick={() => onNavigate('signup')} // Navigate to signup page
            variant="outline" // Outline button style
            fullWidth // Full width
          >
            Create Account
          </Button>
        </div>
      </div>
    </div>
  );
}
