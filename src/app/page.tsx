'use client';

import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import vouchLogo from '@/assets/logos/vouch_logo.png';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sample Credentials
  const SAMPLE_ADMIN = { email: 'admin@vouch.com', password: 'admin123' };
  const SAMPLE_STUDENT = { email: 'student@vouch.com', password: 'student123' };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email format';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Mock network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      if (formData.email === SAMPLE_ADMIN.email && formData.password === SAMPLE_ADMIN.password) {
        router.push('/admin');
      } else if (formData.email === SAMPLE_STUDENT.email && formData.password === SAMPLE_STUDENT.password) {
        router.push('/student/home');
      } else {
        setErrors({ auth: 'Invalid email or password' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] relative overflow-hidden flex items-center justify-center font-sans">
      {/* Sleek background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#003DA5]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#FFC107]/5 rounded-full blur-[120px]" />
      
      {/* Main container */}
      <div className="w-full max-w-[1100px] mx-auto z-10 p-4 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side: Branding/Value Prop */}
        <div className="hidden md:flex flex-col flex-1 space-y-8">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
              <Image
                src={vouchLogo}
                alt="Vouch Logo"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">Vouch</span>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-5xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Verify with <span className="text-[#003DA5]">Confidence</span>.
            </h2>
            <p className="text-lg text-slate-500 max-w-md leading-relaxed">
              The most secure way to manage your academic credentials and professional identity.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-3">
            <p className="text-xs font-bold text-[#003DA5] uppercase tracking-wider">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Admin</p>
                <p className="text-xs font-medium text-slate-600">admin@vouch.com</p>
                <p className="text-xs font-medium text-slate-600">admin123</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Student</p>
                <p className="text-xs font-medium text-slate-600">student@vouch.com</p>
                <p className="text-xs font-medium text-slate-600">student123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="w-full max-w-[440px]">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 relative">
            
            <div className="md:hidden flex justify-center mb-8">
               <Image
                src={vouchLogo}
                alt="Vouch Logo"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>

            <div className="mb-10 text-center md:text-left">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
              <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {errors.auth && (
                <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold p-4 rounded-2xl flex items-center">
                  {errors.auth}
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#003DA5] transition-colors" />
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 bg-slate-50/50 border rounded-2xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#003DA5]/5 focus:bg-white ${
                      errors.email
                        ? 'border-red-200'
                        : 'border-slate-100 focus:border-[#003DA5]/30'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold text-slate-700">
                    Password
                  </label>
                  <Link
                    href="#"
                    className="text-xs font-bold text-[#003DA5] hover:underline underline-offset-4"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#003DA5] transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-12 py-4 bg-slate-50/50 border rounded-2xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#003DA5]/5 focus:bg-white ${
                      errors.password
                        ? 'border-red-200'
                        : 'border-slate-100 focus:border-[#003DA5]/30'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center ml-1">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-200 transition-all checked:bg-[#003DA5] checked:border-[#003DA5] focus:outline-none"
                    />
                    <svg
                      className="absolute h-3.5 w-3.5 pointer-events-none hidden peer-checked:block left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-sm text-slate-500 font-medium group-hover:text-slate-700 transition-colors">
                    Keep me signed in
                  </span>
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group w-full bg-[#003DA5] hover:bg-[#002B7A] text-white font-bold py-4 rounded-2xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#003DA5]/10 active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Sign In</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </button>
            </form>

            <div className="text-center mt-10">
              <p className="text-slate-500 text-sm font-medium">
                New to Vouch?{' '}
                <Link
                  href="/signup"
                  className="text-[#003DA5] font-bold hover:text-[#002B7A] transition-colors ml-1"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
          
          {/* Footer links */}
          <div className="mt-8 flex justify-center space-x-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link href="#" className="hover:text-slate-600 transition-colors">Privacy</Link>
            <span>•</span>
            <Link href="#" className="hover:text-slate-600 transition-colors">Terms</Link>
            <span>•</span>
            <Link href="#" className="hover:text-slate-600 transition-colors">Help</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
