import { Link } from 'react-router-dom';
import { FiArrowRight, FiCommand, FiGrid, FiLayers, FiShield, FiZap, FiTarget } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-primary-500/30 overflow-x-hidden font-sans">
      {/* 1. Enhanced Background: Moving "Plasma" Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary-900/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[100px]" />
        
        {/* Modern Dot Grid */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ 
            backgroundImage: `radial-gradient(#444 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-44 pb-32">
        
        {/* Floating Nav Status */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md">
            <span className="text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase">MANAGEMENT MADE EASY WITH TASK FLOW</span>
          </div>
        </div>

        {/* Hero Section: Extreme Typography */}
        <header className="text-center mb-52">
          <h1 className="text-8xl md:text-[10rem] font-bold tracking-tighter leading-[0.8] mb-12">
            CONTROL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 italic">
              THE CHAOS.
            </span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed mb-16">
            A high-performance workspace designed for engineering teams that ship daily. 
            No bloat, just <span className="text-white">pure focus.</span>
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            {/* The Shimmer Button */}
            <Link to="/register" className="group relative overflow-hidden px-14 py-6 bg-white text-black font-black rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              <span className="relative z-10 flex items-center gap-3 text-sm tracking-widest">
                START MANAGING PROJECT <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </Link>

            <button className="text-gray-500 hover:text-white transition-colors text-sm font-bold tracking-widest flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-all">
                <FiZap />
              </div>
              Explore Plans
            </button>
          </div>
        </header>

        {/* Feature Bento: "Industrial" Style */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-40">
          
          {/* Main Card */}
          <div className="md:col-span-8 p-12 rounded-[2.5rem] bg-[#080808] border border-white/5 flex flex-col justify-between group hover:border-primary-500/30 transition-all overflow-hidden relative">
            <div className="max-w-md relative z-10">
               <FiGrid className="text-primary-500 mb-8" size={32} />
               <h3 className="text-4xl font-bold mb-4">Command Center</h3>
               <p className="text-gray-500 text-lg leading-relaxed">Manage your entire lifecycle via keyboard. 100% mouse-free workflow support for power users.</p>
            </div>
            {/* Visual Decoration */}
            <div className="absolute right-[-10%] bottom-[-10%] opacity-10 group-hover:opacity-20 transition-opacity">
               <FiTarget size={300} />
            </div>
          </div>

          {/* Side Card */}
          <div className="md:col-span-4 p-12 rounded-[2.5rem] bg-gradient-to-br from-[#111] to-[#080808] border border-white/5 flex flex-col justify-center text-center">
             <div className="text-6xl font-black text-white mb-2 tracking-tighter">50ms</div>
             <p className="text-xs uppercase tracking-widest font-bold text-gray-500">Global Sync Latency</p>
          </div>

          {/* Small Feature Cards */}
          {[{ i: <FiLayers />, t: "Versioning", d: "Time-travel through project history." },
            { i: <FiShield />, t: "Hardened", d: "Military-grade data encryption." },
            { i: <FiCommand />, t: "CLI Sync", d: "Push tasks directly from your terminal." }
          ].map((item, idx) => (
            <div key={idx} className="md:col-span-4 p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 hover:bg-white/[0.02] transition-colors group">
              <div className="text-primary-500 mb-6 group-hover:scale-110 transition-transform">{item.i}</div>
              <h3 className="text-xl font-bold mb-2">{item.t}</h3>
              <p className="text-gray-500 text-sm">{item.d}</p>
            </div>
          ))}
        </div>

        {/* Footer CTA: High Contrast */}
        <div className="relative rounded-[3rem] bg-white p-20 text-black overflow-hidden flex flex-col items-center text-center shadow-[0_0_100px_rgba(255,255,255,0.05)]">
           <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">READY TO SHIP?</h2>
           <p className="text-gray-600 mb-12 max-w-lg font-medium">Join 2,000+ engineering teams optimizing their delivery with TaskFlow.</p>
           <button className="px-12 py-5 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform tracking-widest text-xs">
              Start Now
           </button>
           {/* Subtle Light Effect on CTA */}
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50" />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default Home;