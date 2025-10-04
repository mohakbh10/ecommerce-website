// ============================================
// SIGNUP PAGE (REGISTRATION PAGE)
// ============================================
// Simple registration form (UI only - no real authentication)
// In a real app, this would create a new user account

// Import React and useState hook
import React, { useState } from 'react';

// Import Button component
import { Button } from '../components/Button';

// Import axios for HTTP requests
import axios from 'axios';
import api from '../api';
// Define what props this page receives
interface SignupPageProps {
  onNavigate: (page: string) => void; // Function to navigate to other pages
}
interface SignupResponse {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}
// Export the SignupPage component
export function SignupPage({ onNavigate }: SignupPageProps) {
  
  // ============================================
  // STATE: Track all form input values
  // ============================================
  // Instead of creating separate state for each field,
  // we use ONE object to store all form data
  
  // This is more organized and easier to manage
  const [formData, setFormData] = useState({
    name: '', // User's full name
    email: '', // User's email address
    password: '', // User's password
    confirmPassword: '' // Password confirmation (must match password)
  });

  // ============================================
  // HANDLE FORM SUBMISSION
  // ============================================
  // This function runs when user clicks "Create Account" button
  
  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent page reload
    e.preventDefault();
    
    // Validation: Check if passwords match
    // !== means "not equal to"
    if (formData.password !== formData.confirmPassword) {
      // If passwords don't match, show error and exit function
      alert('Passwords do not match!');
      return; // Exit function early (don't continue)
    }
    try {
      const res = await axios.post<SignupResponse>('http://localhost:5001/api/auth/signup', {
        fullName: formData.name,
        email: formData.email,
        password: formData.password
      });

      console.log(res.data);
      // Save token and user info like login
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      alert('Signup successful!');
      onNavigate('login'); // go to login page
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.error || 'Signup failed');
    }
    
    // In a real app, you would:
    // 1. Send formData to your backend API
    // 2. Backend creates new user in database
    // 3. Backend sends back confirmation
    // 4. Navigate to login page or home page
  };

  // ============================================
  // HANDLE INPUT CHANGES
  // ============================================
  // This function runs every time user types in ANY input field
  // It updates the formData state with the new value
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.target = the input element that triggered this event
    // e.target.name = the "name" attribute of the input
    // e.target.value = what the user typed
    
    setFormData({
      ...formData, // Keep all existing form data (spread operator)
      [e.target.name]: e.target.value // Update only the field that changed
    });
    
    // Example: If user types in email input:
    // e.target.name = "email"
    // e.target.value = "john@example.com"
    // Result: { ...formData, email: "john@example.com" }
  };

  // ============================================
  // RENDER THE PAGE
  // ============================================
  return (
    // Main container
    <div className="min-h-screen bg-gray-50 py-16">
      
      {/* Centered container */}
      {/* max-w-md = maximum width of 28rem (448px) */}
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== SIGNUP CARD ==================== */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          
          {/* Card title */}
          <h2 className="text-center mb-8">Create Your Account</h2>

          {/* ==================== SIGNUP FORM ==================== */}
          {/* space-y-6 = vertical space between form fields */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* ==================== NAME INPUT FIELD ==================== */}
            <div>
              {/* Label */}
              <label htmlFor="name" className="block mb-2">
                Full Name
              </label>
              
              {/* Name input */}
              {/* name="name" = this is how we identify which field changed */}
              {/* value={formData.name} = controlled input (React controls value) */}
              {/* onChange={handleChange} = call handleChange function when user types */}
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* ==================== EMAIL INPUT FIELD ==================== */}
            <div>
              {/* Label */}
              <label htmlFor="email" className="block mb-2">
                Email Address
              </label>
              
              {/* Email input */}
              {/* type="email" = validates email format */}
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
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
              {/* type="password" = hides characters */}
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* ==================== CONFIRM PASSWORD INPUT FIELD ==================== */}
            <div>
              {/* Label */}
              <label htmlFor="confirmPassword" className="block mb-2">
                Confirm Password
              </label>
              
              {/* Confirm password input */}
              {/* This must match the password field */}
              {/* We check this in handleSubmit */}
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* ==================== SUBMIT BUTTON ==================== */}
            {/* type="submit" = submits form */}
            <Button type="submit" variant="primary" fullWidth>
              Sign Up
            </Button>
          </form>

          {/* ==================== DIVIDER ==================== */}
          <div className="relative my-8">
            {/* Horizontal line */}
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            
            {/* Text in middle */}
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Already have an account?
              </span>
            </div>
          </div>

          {/* ==================== LOGIN LINK/BUTTON ==================== */}
          <Button
            onClick={() => onNavigate('login')} // Navigate to login page
            variant="outline" // Outline button style
            fullWidth // Full width
          >
            Sign In
          </Button>
        </div>
      </div>
    </div>
  );
}
