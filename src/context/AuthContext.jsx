import React, { createContext, useContext, useState, useEffect } from 'react';

// Create context
const AuthContext = createContext();

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Auth Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth status on app start
  useEffect(() => 
    const userData = localStorage.getItem('ticketapp_user');
    if (userData) 
      try {
        setUser(JSON.parse(userData));
     } catch (error) {
        console.log('Error parsing user data');
      }
  )
    setLoading(false);
   [];

  // Simple validation functions (self-contained)
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter valid email';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  // Login function
  const login = async (email, password) => {
    setLoading(true);
    
    // Validate inputs
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    
    if (emailError || passwordError) {
      setLoading(false);
      return { 
        success: false, 
        error: emailError || passwordError 
      };
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo authentication
      if (email === 'demo@ticketapp.com' && password === 'password123') {
        const userData = { 
          id: 1, 
          email: email, 
          name: 'Demo User' 
        };
        
        localStorage.setItem('ticketapp_session', 'demo-token');
        localStorage.setItem('ticketapp_user', JSON.stringify(userData));
        setUser(userData);
        
        setLoading(false);
        return { success: true };
      } else {
        setLoading(false);
        return { 
          success: false, 
          error: 'Invalid email or password' 
        };
      }
    } catch (error) {
      setLoading(false);
      return { 
        success: false, 
        error: 'Login failed. Please try again.' 
      };
    }
  };

  // Signup function
  const signup = async (name, email, password) => {
    setLoading(true);

    // Validate inputs
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    
    if (!name) {
      setLoading(false);
      return { success: false, error: 'Name is required' };
    }
    
    if (emailError || passwordError) {
      setLoading(false);
      return { 
        success: false, 
        error: emailError || passwordError 
      };
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userData = { 
        id: Date.now(), 
        name, 
        email 
      };
      
      localStorage.setItem('ticketapp_session', 'signup-token');
      localStorage.setItem('ticketapp_user', JSON.stringify(userData));
      setUser(userData);
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { 
        success: false, 
        error: 'Signup failed. Please try again.' 
      };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('ticketapp_session');
    localStorage.removeItem('ticketapp_user');
    setUser(null);
    window.location.href = '/';
  };

  // Context value
  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
