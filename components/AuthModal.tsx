import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User, ArrowRight, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (isOpen) {
        setMode(initialMode);
        setError(null);
        setSuccess(null);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Basic Validation
    if (mode === 'signup') {
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setIsLoading(false);
            return;
        }
        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters");
            setIsLoading(false);
            return;
        }
    }
    
    // Simulate API Network Delay to make it feel smooth/real
    setTimeout(() => {
      
      // --- HIDDEN ADMIN/ROLE LOGIC ---
      // This is not shown to the user in the UI anymore.
      // Logic: 
      // 1. Email contains 'admin' -> Role: Admin
      // 2. Email contains 'pharmacy' -> Role: Pharmacy
      // 3. Default -> Role: MR
      
      let role: 'MR' | 'Pharmacy' | 'Admin' = 'MR';
      
      if (formData.email.toLowerCase().includes('admin')) {
          role = 'Admin';
      } else if (formData.email.toLowerCase().includes('pharmacy')) {
          role = 'Pharmacy';
      }

      // Determine Name
      const userName = formData.name || (role === 'Admin' ? 'System Administrator' : role === 'Pharmacy' ? 'City Pharmacy' : 'John Doe');

      login({
        name: userName,
        email: formData.email,
        role: role
      });

      setSuccess("Authenticated successfully!");
      
      setTimeout(() => {
          setIsLoading(false);
          // Navigate based on role
          if (role === 'Admin') {
              navigate('/admin');
          } else {
              navigate('/dashboard');
          }
      }, 500);

    }, 1500);
  };

  const switchMode = (newMode: 'login' | 'signup') => {
      setMode(newMode);
      setError(null);
      setSuccess(null);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-[480px] bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-fade-in-up flex flex-col">
        
        {/* Header Section */}
        <div className="relative h-32 bg-slate-900 overflow-hidden flex items-center justify-center">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
            
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 z-20"
            >
                <X size={20} />
            </button>

            <div className="text-center z-10">
                <h2 className="text-2xl font-bold text-white mb-1">
                    {mode === 'login' ? 'Welcome Back' : 'Join PharmaMed'}
                </h2>
                <p className="text-slate-400 text-sm">
                    {mode === 'login' ? 'Access your dashboard' : 'Start your digital journey'}
                </p>
            </div>
        </div>

        {/* Tab Switcher (Login vs Signup) */}
        <div className="px-8 -mt-6 relative z-20">
            <div className="bg-white p-1.5 rounded-xl shadow-lg border border-slate-100 flex">
                <button 
                    type="button"
                    onClick={() => switchMode('login')}
                    className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${mode === 'login' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
                >
                    Log In
                </button>
                <button 
                    type="button"
                    onClick={() => switchMode('signup')}
                    className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${mode === 'signup' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
                >
                    Create Account
                </button>
            </div>
        </div>

        {/* Form Body */}
        <div className="p-8 pt-6">
            
            {/* Error / Success Messages */}
            {error && (
                <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-2 animate-fade-in-up">
                    <AlertCircle size={16} /> {error}
                </div>
            )}
            {success && (
                <div className="mb-6 p-3 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl text-sm flex items-center gap-2 animate-fade-in-up">
                    <CheckCircle2 size={16} /> {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Full Name - Only for Signup */}
            {mode === 'signup' && (
                <div className="animate-fade-in-up">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Full Name</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User size={18} className="text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                        </div>
                        <input 
                        type="text" 
                        required={mode === 'signup'}
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 font-medium"
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                </div>
            )}

            <div className="animate-fade-in-up animation-delay-200">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Email Address</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail size={18} className="text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    </div>
                    <input 
                        type="email" 
                        required
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 font-medium"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
            </div>

            <div className="animate-fade-in-up animation-delay-400">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Password</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock size={18} className="text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    </div>
                    <input 
                        type="password" 
                        required
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 font-medium"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                </div>
            </div>

            {/* Confirm Password - Only for Signup */}
            {mode === 'signup' && (
                <div className="animate-fade-in-up">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Confirm Password</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CheckCircle2 size={18} className="text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                        </div>
                        <input 
                        type="password" 
                        required={mode === 'signup'}
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 font-medium"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                        />
                    </div>
                </div>
            )}

            {mode === 'login' && (
                <div className="flex justify-end">
                    <button type="button" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
                        Forgot Password?
                    </button>
                </div>
            )}

            <Button 
                type="submit" 
                className="w-full py-4 h-auto text-base flex items-center justify-center gap-2 mt-4 shadow-xl shadow-blue-500/20" 
                disabled={isLoading}
            >
                {isLoading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <ArrowRight size={18} />
                </>
                )}
            </Button>

            </form>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8 text-center">
             <p className="text-xs text-slate-400">
                By continuing, you agree to PharmaMed's <span className="underline cursor-pointer hover:text-slate-600">Terms</span> and <span className="underline cursor-pointer hover:text-slate-600">Privacy Policy</span>.
             </p>
        </div>
      </div>
    </div>
  );
};