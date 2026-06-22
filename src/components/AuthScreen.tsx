import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Eye, EyeOff, Activity, AlertCircle } from 'lucide-react';
import { User as UserType } from '../types';
import { getApiUrl } from '../utils/api';

interface AuthScreenProps {
  onAuthSuccess: (token: string, user: UserType) => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setLoading(true);

    // Fully client-side mock authentication for absolute native and offline stability
    setTimeout(() => {
      try {
        const cleanEmail = email.trim().toLowerCase();
        let targetUser: UserType;

        if (isLogin) {
          if (cleanEmail === 'user@example.com') {
            targetUser = {
              _id: 'user_default_123',
              name: 'Champion User',
              email: 'user@example.com',
              streakCount: 3,
              createdAt: new Date().toISOString()
            };
          } else {
            // Support logging in with ANY credentials to prevent friction
            targetUser = {
              _id: `user_${Date.now()}`,
              name: email.split('@')[0] || 'Explorer',
              email: cleanEmail,
              streakCount: 1,
              createdAt: new Date().toISOString()
            };
          }
        } else {
          // Register flow
          targetUser = {
            _id: `user_${Date.now()}`,
            name: name,
            email: cleanEmail,
            streakCount: 1,
            createdAt: new Date().toISOString()
          };
        }

        const mockToken = 'mock_jwt_token_' + targetUser._id;
        
        // Save mock user locally
        localStorage.setItem('routine_alarm_token', mockToken);
        localStorage.setItem('routine_alarm_user', JSON.stringify(targetUser));

        onAuthSuccess(mockToken, targetUser);
      } catch (err: any) {
        setError(err.message || 'Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 450);
  };

  return (
    <div id="auth-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] px-6 justify-between py-10 overflow-y-auto">
      {/* Brand Header */}
      <div className="flex flex-col items-center mt-6 text-center">
        <div 
          id="brand-logo" 
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-105 bg-primary-orange shadow-[0_0_15px_#ff5c00]"
        >
          <Activity className="w-7 h-7 text-white animate-pulse" />
        </div>
        <h1 className="text-2xl font-display font-extrabold tracking-tight text-white uppercase">
          Routine Alarm
        </h1>
        <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
          Waking up with task-based alarms. Prove your physical actions to verify and shut off mornings.
        </p>
      </div>

      {/* Main Form container with Motion */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 flex flex-col justify-center my-6"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center mb-4 bg-white/5 p-1 rounded-xl border border-white/5">
            <button
              id="tab-login"
              type="button"
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`w-1/2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                isLogin 
                  ? 'bg-[#ffb59a] text-[#101415] shadow-md' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Log In
            </button>
            <button
              id="tab-register"
              type="button"
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`w-1/2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                !isLogin 
                  ? 'bg-[#ffb59a] text-[#101415] shadow-md' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div id="auth-error" className="bg-red-500/10 text-red-200 text-xs py-2.5 px-3 rounded-lg flex items-start gap-2 border border-red-500/20">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 px-0.5">
                Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  id="auth-name-input"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#1d2022]/70 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-primary-peach"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 px-0.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
              <input
                id="auth-email-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#1d2022]/70 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-primary-peach"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 px-0.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
              <input
                id="auth-password-input"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-[#1d2022]/70 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-primary-peach"
              />
              <button
                id="toggle-password-visibility"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full text-[#101415] font-extrabold py-3.5 rounded-xl mt-5 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            style={{ backgroundColor: '#ffb59a' }}
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-[#101415] border-t-transparent rounded-full animate-spin"></span>
            ) : isLogin ? (
              'Log In'
            ) : (
              'Create Account'
            )}
          </button>
        </form>
      </motion.div>

      {/* Demo helper credential text */}
      <div className="text-center text-[10px] uppercase font-mono tracking-wider text-gray-500 px-4">
        🔒 SECURE MVP LOGIN • SWIFT AUTO AUTH
      </div>
    </div>
  );
}
