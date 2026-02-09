import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiMail, FiLock, FiArrowRight, FiCommand } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(formData);
      toast.success('Access Granted');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030303] text-white selection:bg-primary-500/30 overflow-hidden font-sans">
      
      {/* 1. Background Atmosphere */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
        <div 
          className="absolute inset-0 opacity-[0.1]" 
          style={{ backgroundImage: `radial-gradient(#444 1px, transparent 1px)`, backgroundSize: '32px 32px' }} 
        />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo/Brand */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl mb-6 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <FiCommand className="text-black text-2xl" />
          </div>
          <h2 className="text-3xl font-bold tracking-tighter">Authorize Access</h2>
          <p className="text-gray-500 text-sm mt-2 font-medium tracking-tight">Enter your credentials to enter the workspace</p>
        </div>

        {/* The Card */}
        <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          {/* Subtle top-light effect */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 ml-1">Identity</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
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
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">Security Key</label>
                <Link to="#" className="text-[10px] uppercase tracking-widest text-primary-500 hover:text-primary-400 font-bold">Forgot?</Link>
              </div>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input
                  name="password"
                  type="password"
                  required
                  className="w-full bg-white/[0.03] border border-white/5 pl-12 pr-4 py-4 rounded-2xl text-sm focus:bg-white/[0.07] focus:border-primary-500/50 outline-none transition-all placeholder:text-gray-700"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-4 bg-white text-black text-xs font-black tracking-[0.2em] uppercase rounded-2xl hover:bg-primary-500 hover:text-white transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  Login <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>

          {/* Footer inside card */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-gray-500 font-medium tracking-tight">
              New operative?{' '}
              <Link to="/register" className="text-white font-bold hover:text-primary-400 transition-colors underline underline-offset-4 decoration-white/10">
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Minimal Bottom Link */}
        <Link to="/" className="block mt-10 text-center text-[10px] uppercase tracking-[0.3em] text-gray-600 hover:text-gray-400 transition-colors">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Login;