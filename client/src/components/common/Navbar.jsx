import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiLogOut, FiLayout, FiChevronDown, FiPlus } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    // 1. Floating Container with Padding
    <div className="fixed top-0 w-full z-50 px-6 pt-4 pointer-events-none">
      <nav className="max-w-7xl mx-auto h-14 flex justify-between items-center px-4 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/5 rounded-2xl pointer-events-auto transition-all duration-300 hover:border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        
        {/* Logo - Minimalist approach */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center rotate-[-10deg] group-hover:rotate-0 transition-transform duration-300 shadow-lg shadow-primary-900/20">
            <FiLayout className="text-white text-lg" />
          </div>
          <span className="text-white font-bold tracking-tight text-lg hidden sm:block">
            Task<span className="text-gray-400 font-light">Flow</span>
          </span>
        </Link>

        {/* Right Actions */}
        {!user ? (
          <div className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="px-4 py-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-primary-500 hover:text-white transition-all active:scale-95"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Action Button - Modern Apps often have a "Quick Create" */}
            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors hidden sm:block">
              <FiPlus size={20} />
            </button>

            <div className="h-4 w-[1px] bg-white/10 mx-2 hidden sm:block" />

            {/* Profile Dropdown Simulation */}
            <div className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="relative">
                <img
                  src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`}
                  className="h-7 w-7 rounded-lg object-cover grayscale group-hover:grayscale-0 transition-all"
                  alt="avatar"
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-[#0a0a0a] rounded-full" />
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-bold text-white leading-none">{user.name}</p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter leading-none">Pro Plan</p>
              </div>
              <FiChevronDown className="text-gray-500 group-hover:text-white transition-colors mr-1" size={14} />
            </div>

            {/* Logout - Integrated into a small icon button */}
            <button
              onClick={handleLogout}
              className="p-2.5 text-gray-500 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
              title="Logout"
            >
              <FiLogOut size={18} />
            </button>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;