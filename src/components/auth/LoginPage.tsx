import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

export default function LoginPage() {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password, username, fullName);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[350px] space-y-4">
        {/* Main Box */}
        <div className="bg-white md:border border-gray-300 px-10 py-8 flex flex-col items-center">
          <h1 className="text-4xl font-logo mb-8 mt-2 tracking-normal">Instagram</h1>
          
          <form onSubmit={handleSubmit} className="w-full space-y-2">
            <div className="relative">
              <input
                type="text"
                placeholder={isLogin ? "Phone number, email or username" : "Email"}
                className="w-full bg-gray-50 border border-gray-300 rounded-[3px] px-2 py-[9px] text-xs outline-none focus:border-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {!isLogin && (
              <>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-gray-50 border border-gray-300 rounded-[3px] px-2 py-[9px] text-xs outline-none focus:border-gray-400"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Username"
                  className="w-full bg-gray-50 border border-gray-300 rounded-[3px] px-2 py-[9px] text-xs outline-none focus:border-gray-400"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full bg-gray-50 border border-gray-300 rounded-[3px] px-2 py-[9px] text-xs outline-none focus:border-gray-400 pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm font-semibold"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button
              disabled={loading}
              className="w-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold py-[7px] rounded-lg text-sm transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "Please wait..." : (isLogin ? "Log In" : "Sign Up")}
            </button>

            {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}

            {isLogin && (
              <p className="text-xs text-[#00376b] text-center mt-4 cursor-pointer">
                Forgot password?
              </p>
            )}
          </form>
        </div>

        {/* Switch Login/Signup Box */}
        <div className="bg-white md:border border-gray-300 py-6 text-center text-sm">
          {isLogin ? (
            <p>
              Dont have an account?{' '}
              <button 
                onClick={() => setIsLogin(false)}
                className="text-[#0095f6] font-semibold"
              >
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Have an account?{' '}
              <button 
                onClick={() => setIsLogin(true)}
                className="text-[#0095f6] font-semibold"
              >
                Log in
              </button>
            </p>
          )}
        </div>

        {/* Get App */}
        <div className="text-center space-y-4">
          <p className="text-sm">Get the app.</p>
          <div className="flex justify-center gap-2 h-10">
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym_f0n.png" alt="App Store" className="h-full" />
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yu/r/EHY6Q1aym27.png" alt="Google Play" className="h-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
