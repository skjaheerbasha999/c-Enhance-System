import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const res = await login(email, password, rememberMe);
    if (!res.success) {
      setError(res.message);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main font-sans relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      
      {/* Back button */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-text-muted hover:text-text-main text-sm font-semibold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="max-w-md w-full relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-teal-600 dark:bg-teal-500 text-white shadow-sm mb-3">
            <span className="font-bold text-lg font-display text-white">S²</span>
          </div>
          <h1 className="text-2xl font-bold text-text-main font-display leading-tight">
            Welcome back
          </h1>
          <p className="mt-1 text-xs text-text-muted">
            Login to S² Enhance System to access your metrics
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-xl p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {error && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-lg text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-3">
              
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-sm text-text-main placeholder-text-muted focus:border-teal-600 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">
                    Password
                  </label>
                  <a href="#" className="text-xs text-teal-600 dark:text-teal-400 font-bold hover:underline" onClick={(e) => e.preventDefault()}>
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg pl-10 pr-10 py-2.5 text-sm text-text-main placeholder-text-muted focus:border-teal-600 focus:outline-none transition-colors"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-main cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center pt-1">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs text-text-muted select-none cursor-pointer">
                Remember me on this device
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors cursor-pointer shadow-sm focus:outline-none mt-2"
            >
              <span>Login to Dashboard</span>
            </button>

          </form>

          <div className="mt-6 text-center text-xs text-text-muted">
            Don’t have an account?{' '}
            <Link to="/signup" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">
              Get Started
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
