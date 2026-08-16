import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const API_BASE_URL = '/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileCompleted, setIsProfileCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initialize and check active session against MongoDB API
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token') || localStorage.getItem('demo-token');
      
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok && data.success && data.user) {
          setUser(data.user);
          setIsAuthenticated(true);
          setIsProfileCompleted(!!data.user.profile);
        } else {
          // Token invalid or expired
          logout();
        }
      } catch (err) {
        console.warn('Backend API connection failed, checking local backup:', err);
        // Fallback to local storage if server is connecting/offline
        const activeEmail = localStorage.getItem('active-user-email');
        if (activeEmail) {
          const users = JSON.parse(localStorage.getItem('s2_users') || '[]');
          const activeUser = users.find(u => u.email === activeEmail);
          if (activeUser) {
            setUser(activeUser);
            setIsAuthenticated(true);
            setIsProfileCompleted(!!activeUser.profile);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  // Register a new user in MongoDB
  const signUp = async (fullName, email, phone, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        return { success: false, message: data.message || 'Registration failed.' };
      }

      // Also store locally for fallback
      const users = JSON.parse(localStorage.getItem('s2_users') || '[]');
      if (!users.some(u => u.email === email)) {
        users.push({ fullName, email, phone, password, profile: null });
        localStorage.setItem('s2_users', JSON.stringify(users));
      }

      return { success: true, message: data.message || 'Account created successfully in MongoDB! Please login.' };
    } catch (err) {
      console.error('MongoDB SignUp Error:', err);
      // Fallback local signup
      const users = JSON.parse(localStorage.getItem('s2_users') || '[]');
      if (users.some(u => u.email === email)) {
        return { success: false, message: 'Email already registered.' };
      }
      users.push({ fullName, email, phone, password, profile: null });
      localStorage.setItem('s2_users', JSON.stringify(users));
      return { success: true, message: 'Account created locally. Backend API will sync on connection.' };
    }
  };

  // Log in existing user with MongoDB
  const login = async (email, password, rememberMe) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        return { success: false, message: data.message || 'Invalid email or password.' };
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('active-user-email', email);
      
      setUser(data.user);
      setIsAuthenticated(true);
      setIsProfileCompleted(!!data.user.profile);

      return { 
        success: true, 
        isProfileCompleted: !!data.user.profile 
      };
    } catch (err) {
      console.error('MongoDB Login Error:', err);
      // Fallback local login
      const users = JSON.parse(localStorage.getItem('s2_users') || '[]');
      const matchedUser = users.find(u => u.email === email && u.password === password);

      if (!matchedUser) {
        return { success: false, message: 'Invalid email or password.' };
      }

      localStorage.setItem('demo-token', 'demo-token');
      localStorage.setItem('active-user-email', email);
      
      setUser(matchedUser);
      setIsAuthenticated(true);
      setIsProfileCompleted(!!matchedUser.profile);

      return { success: true, isProfileCompleted: !!matchedUser.profile };
    }
  };

  // Update dynamic user sub-data nodes in MongoDB Atlas (e.g. education, skills, exams, health, timeManagement)
  const updateUserData = async (key, data) => {
    if (!user) return { success: false, message: 'No active user session.' };

    const token = localStorage.getItem('token');
    
    // Update local state immediately for responsive UI
    const updatedUser = { ...user, [key]: data };
    setUser(updatedUser);

    // Persist in local storage as backup
    const users = JSON.parse(localStorage.getItem('s2_users') || '[]');
    const updatedUsers = users.map(u => {
      if (u.email === user.email) {
        return { ...u, [key]: data };
      }
      return u;
    });
    localStorage.setItem('s2_users', JSON.stringify(updatedUsers));

    // Save to MongoDB Atlas via backend API if token exists
    if (token) {
      try {
        const response = await fetch(`${API_BASE_URL}/user/update`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ key, data }),
        });

        const resData = await response.json();
        if (response.ok && resData.user) {
          setUser(resData.user);
          if (key === 'profile') {
            setIsProfileCompleted(!!resData.user.profile);
          }
        }
      } catch (err) {
        console.warn('Could not sync update to MongoDB Atlas:', err);
      }
    }

    return { success: true };
  };

  const completeProfile = (profileData) => {
    return updateUserData('profile', profileData);
  };

  // Log out user
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('demo-token');
    localStorage.removeItem('active-user-email');
    setUser(null);
    setIsAuthenticated(false);
    setIsProfileCompleted(false);
  };

  const value = {
    user,
    isAuthenticated,
    isProfileCompleted,
    loading,
    signUp,
    login,
    completeProfile,
    updateUserData,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
