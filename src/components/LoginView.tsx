import React, { useState } from 'react';
import { Mail, Lock, User, ShieldAlert, ArrowRight, AppWindow, ShieldCheck } from 'lucide-react';

interface LoginViewProps {
  onSuccess: (name: string) => void;
  onNavigateToGuest: () => void;
}

export default function LoginView({ onSuccess, onNavigateToGuest }: LoginViewProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorErrorMsg('Please fill in all fields');
      return;
    }
    setErrorErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Retrieve first part of email or use standard name
      const name = email.split('@')[0];
      const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
      onSuccess(capitalized || 'Alex Rivera');
    }, 1200);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setErrorErrorMsg('All fields are required');
      return;
    }
    if (password !== confirmPassword) {
      setErrorErrorMsg('Passwords do not match');
      return;
    }
    if (!agreeTerms) {
      setErrorErrorMsg('You must agree to the Terms of Service and Privacy Policy');
      return;
    }
    setErrorErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onSuccess(fullName);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row overflow-x-hidden font-sans bg-[#f7f9fb] text-[#191c1e]">
      
      {/* 1. Hero Visual Section (Desktop) / Background Ambient (Mobile) */}
      <div className="relative w-full md:w-1/2 lg:w-2/5 h-64 md:h-screen overflow-hidden flex flex-col justify-end p-8 md:p-12 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCwG8ljyXXirlRDtBXASdB2pMQziXOlw5nR9mpZAE6Brco04iYKX7lk_HHNQ8qp1a4sbDRgxjnWhz8v7L0ppVpKZcrFQt5rUIhRDhtuFQBsGWmcIxfiLLCThGUs2Yfz_rM20XRhU9OLO7ymS5nw32zkTgqZK7Nxmt9lfjSJ0XLeZbl0n-X_ChseFySZ_v0QtIGs60D27_RXxf4ty-B1IKPvwi40_EIPFKBO3T47I-F-Zz4iN98-Mt67')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003527]/90 via-[#003527]/40 to-transparent z-10" />
        
        {/* Branding Overlay */}
        <div className="relative z-20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 shadow-lg">
              <ShieldCheck className="text-[#b0f0d6] w-7 h-7" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Eco Guard</h1>
          </div>
          <p className="text-white/90 text-sm max-w-sm leading-relaxed hidden md:block">
            Join a global network of digital stewards dedicated to preserving our planet's biodiversity through technology, insight, and active field support.
          </p>
        </div>
      </div>

      {/* 2. Registration/Login Form Section */}
      <main className="w-full md:w-1/2 lg:w-3/5 flex items-center justify-center p-6 md:p-12 lg:p-16 bg-[#f7f9fb] relative z-30 -mt-8 md:mt-0 rounded-t-3xl md:rounded-none shadow-2xl">
        <div className="w-full max-w-md space-y-8">
          
          <header className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#003527]">
              {isRegister ? 'Begin your journey' : 'Welcome Back'}
            </h2>
            <p className="text-sm text-[#404944]">
              {isRegister 
                ? 'Create an account to track your environmental impact.' 
                : 'Protecting our planet, one observation at a time.'}
            </p>
          </header>

          {errorMsg && (
            <div className="p-3 bg-red-50 border-l-4 border-[#ba1a1a] text-[#ba1a1a] rounded text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          {isRegister ? (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#404944] px-1" htmlFor="fullName">Full Name</label>
                <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                  <input 
                    id="fullName"
                    type="text" 
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#404944] px-1" htmlFor="email">Email Address</label>
                <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                  <input 
                    id="email"
                    type="email" 
                    placeholder="steward@ecoguard.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                  />
                </div>
              </div>

              {/* Passwords Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#404944] px-1" htmlFor="password">Password</label>
                  <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                    <input 
                      id="password"
                      type="password" 
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#404944] px-1" htmlFor="confirmPassword">Confirm</label>
                  <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                    <input 
                      id="confirmPassword"
                      type="password" 
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                    />
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 py-2">
                <input 
                  id="terms" 
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-[#bfc9c3] text-[#003527] focus:ring-[#003527]/20" 
                />
                <label className="text-xs text-[#404944] leading-relaxed" htmlFor="terms">
                  I agree to the <a className="text-[#006591] font-semibold hover:underline" href="#terms">Terms of Service</a> and <a className="text-[#006591] font-semibold hover:underline" href="#privacy">Privacy Policy</a>
                </label>
              </div>

              {/* Create Account Button */}
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all duration-200 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#404944] px-1" htmlFor="email">Email Address</label>
                <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                  <input 
                    id="email"
                    type="email" 
                    placeholder="steward@ecoguard.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex justify-between items-center px-1">
                  <label className="block text-xs font-semibold text-[#404944]" htmlFor="password">Password</label>
                  <button type="button" className="text-xs font-medium text-[#006591] hover:underline">Forgot Password?</button>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-[#bfc9c3] bg-white transition-all focus-within:border-[#003527] focus-within:ring-2 focus-within:ring-[#003527]/10">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707974] w-5 h-5" />
                  <input 
                    id="password"
                    type="password" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent border-none py-3.5 pl-11 pr-4 focus:outline-none text-sm placeholder-[#707974]/50 text-[#191c1e]"
                  />
                </div>
              </div>

              {/* Login Button */}
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#003527] hover:bg-[#064e3b] text-white rounded-full font-bold flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-[#bfc9c3]/30"></div>
            <span className="flex-shrink mx-4 text-xs font-medium text-[#707974] uppercase tracking-widest">OR</span>
            <div className="flex-grow border-t border-[#bfc9c3]/30"></div>
          </div>

          {/* Biometric Login */}
          <button 
            type="button"
            onClick={() => onSuccess('Alex Rivera')}
            className="w-full h-12 border border-[#bfc9c3]/60 bg-white/50 hover:bg-[#eceef0]/50 rounded-full flex items-center justify-center gap-3 font-semibold text-sm text-[#404944] active:scale-98 transition-all duration-200"
          >
            <span className="w-5 h-5 flex items-center justify-center bg-[#b0f0d6] rounded-full text-[#003527] font-bold text-xs">🧬</span>
            <span>Biometric Login</span>
          </button>

          {/* Guest Mode and Switch between Signin/Signup */}
          <div className="flex flex-col gap-3 pt-2 text-center text-sm">
            <button 
              type="button"
              onClick={onNavigateToGuest}
              className="text-[#003527] font-bold hover:underline py-1.5 focus:outline-none"
            >
              Continue as Guest
            </button>
            <div className="text-[#404944]">
              {isRegister ? 'Already have an account? ' : 'New to Eco Guard? '}
              <button 
                type="button" 
                onClick={() => {
                  setIsRegister(!isRegister);
                  setErrorErrorMsg('');
                }}
                className="text-[#003527] font-bold hover:underline focus:outline-none ml-1"
              >
                {isRegister ? 'Login' : 'Register'}
              </button>
            </div>
          </div>

          {/* Footer Info */}
          <footer className="text-center pt-8 text-[11px] text-[#707974] opacity-60">
            © 2026 Eco Guard Initiative. All rights reserved.
          </footer>

        </div>
      </main>
    </div>
  );
}
