import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiUser, FiMail, FiLock, FiArrowRight, FiTarget } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData);
      toast.success('Account Initialized');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Initialization failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030303] text-white selection:bg-primary-500/30 overflow-hidden font-sans">
      
      {/* 1. Background Atmosphere: Deep Space Glow */}
      <div className="fixed inset-0 z-0">
        <div className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[140px]" />
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{ backgroundImage: `radial-gradient(#444 1px, transparent 1px)`, backgroundSize: '32px 32px' }} 
        />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 py-5">
        {/* Brand/Heading */}
        <div className="flex flex-col items-center mb-10 text-center">
         
          <h2 className="text-4xl font-bold tracking-tighter italic-none">Join the Flow.</h2>
          <p className="text-gray-500 text-sm mt-3 font-medium tracking-tight">Create your high-performance workspace.</p>
        </div>

        {/* The Card */}
        <div className="bg-[#0a0a0a] border border-white/5 p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          {/* Subtle top-light effect */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Name Field */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 ml-1">Full Name</label>
              <div className="relative group">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={16} />
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full bg-white/[0.03] border border-white/5 pl-12 pr-4 py-4 rounded-2xl text-sm focus:bg-white/[0.07] focus:border-primary-500/50 outline-none transition-all placeholder:text-gray-700"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 ml-1">Work Email</label>
              <div className="relative group">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={16} />
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full bg-white/[0.03] border border-white/5 pl-12 pr-4 py-4 rounded-2xl text-sm focus:bg-white/[0.07] focus:border-primary-500/50 outline-none transition-all placeholder:text-gray-700"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 ml-1">Secure Password</label>
              <div className="relative group">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={16} />
                <input
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  className="w-full bg-white/[0.03] border border-white/5 pl-12 pr-4 py-4 rounded-2xl text-sm focus:bg-white/[0.07] focus:border-primary-500/50 outline-none transition-all placeholder:text-gray-700"
                  placeholder="Min. 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-5 bg-white text-black text-[11px] font-black tracking-[0.2em] uppercase rounded-2xl hover:bg-primary-500 hover:text-white transition-all duration-300 disabled:opacity-50 overflow-hidden"
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <span className="relative z-10 flex items-center gap-2">
                  Register <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
              {/* Shimmer Effect */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </button>
          </form>

          {/* Social Proof/Divider */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-gray-500 font-medium">
              Member of a team?{' '}
              <Link to="/login" className="text-white font-bold hover:text-primary-400 transition-colors underline underline-offset-4 decoration-white/10">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Legal/Back Link */}
        <div className="mt-10 flex flex-col items-center gap-4">
           <Link to="/" className="text-[10px] uppercase tracking-[0.3em] text-gray-600 hover:text-gray-400 transition-colors">
             ← Return to Homepage
           </Link>
           <p className="text-[10px] text-gray-700 tracking-tighter">
             By clicking "Create Instance", you agree to our Terms of Service.
           </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;