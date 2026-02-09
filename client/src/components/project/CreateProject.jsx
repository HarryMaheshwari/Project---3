import { useState } from 'react';
import { FiX, FiLayers, FiActivity } from 'react-icons/fi';

const CreateProject = ({ isOpen, onClose, onSubmit, loading }) => {
  const [formData, setFormData] = useState({ title: '', description: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ title: '', description: '' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in zoom-in duration-300">
        
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

        <div className="p-8 md:p-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary-500 mb-1">
                <FiActivity className="animate-pulse" />
                <span></span>
              </div>
              <h2 className="text-3xl font-bold tracking-tighter text-white">
                Create <span className="text-gray-500">Project</span>
              </h2>
            </div>
            <button 
              onClick={onClose} 
              className="p-2.5 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors"
            >
              <FiX size={18} className="text-gray-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">
                <FiLayers size={12} /> Project Identity
              </label>
              <input
                type="text"
                name="title"
                required
                autoFocus
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-5 py-3.5 text-white outline-none focus:border-primary-500/50 focus:bg-white/[0.05] transition-all placeholder:text-gray-700"
                placeholder="Naming the objective..."
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1 block">
                Brief / Parameters
              </label>
              <textarea
                name="description"
                rows="3"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-5 py-3.5 text-sm text-gray-300 outline-none focus:border-primary-500/50 focus:bg-white/[0.05] transition-all resize-none placeholder:text-gray-700"
                placeholder="Define the scope and technical goals..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-6 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-white text-black px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                {loading ? 'Executing...' : 'Deploy Project'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;