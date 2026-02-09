import { useState } from 'react';
import { FiX, FiHash, FiCalendar, FiAlertCircle, FiType, FiPlus } from 'react-icons/fi';
import { PRIORITY_OPTIONS } from '../../utils/constants';

const AddTaskModal = ({ isOpen, onClose, onSubmit, column, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    tags: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    onSubmit({ ...formData, tags, column: column._id });
    setFormData({ title: '', description: '', priority: 'medium', dueDate: '', tags: '' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop: Slightly less blur for better performance */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Slim Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          {/* Compact Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-500/10 rounded-lg">
                <FiPlus className="text-primary-500 animate-spin-slow" size={16} />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white">New Task</h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-mono">
                  Target: <span className="text-gray-300">{column?.name}</span>
                </p>
              </div>
            </div>
            <button 
              type="button"
              onClick={onClose} 
              className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-500"
            >
              <FiX size={18} />
            </button>
          </div>

          <div className="space-y-5">
            {/* Title: Direct and focused */}
            <div className="space-y-2">
              <input
                type="text"
                name="title"
                required
                autoFocus
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary-500/50 transition-all"
                placeholder="Task title..."
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            {/* Description: Tighter text area */}
            <textarea
              name="description"
              rows="2"
              className="w-full bg-transparent border-b border-white/5 px-1 py-2 text-sm text-gray-300 placeholder:text-gray-700 focus:outline-none focus:border-primary-500/30 transition-all resize-none"
              placeholder="Add details or technical notes..."
              value={formData.description}
              onChange={handleChange}
            />

            {/* Meta Grid: 2 columns for density */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  <FiAlertCircle size={10} /> Priority
                </label>
                <select
                  name="priority"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-300 outline-none focus:border-primary-500/50 appearance-none cursor-pointer"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  {PRIORITY_OPTIONS.map(option => (
                    <option key={option.value} value={option.value} className="bg-[#0A0A0A]">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  <FiCalendar size={10} /> Deadline
                </label>
                <input
                  type="date"
                  name="dueDate"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-300 outline-none focus:border-primary-500/50 color-scheme-dark"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Tags: Monospace for that dev feel */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-gray-500">
                <FiHash size={10} /> Meta Tags
              </label>
              <input
                type="text"
                name="tags"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-2 text-xs font-mono text-primary-400 placeholder:text-gray-700 outline-none"
                placeholder="bug, urgent, api..."
                value={formData.tags}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Footer Actions: Slimmer and integrated */}
          <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
            <span className="text-[9px] font-mono text-gray-600 hidden sm:block">
              ESC to cancel
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold text-gray-500 hover:text-white transition-colors"
              >
                Abort
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-white hover:bg-gray-200 text-black px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Deploying...' : 'Deploy Task'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          opacity: 0.4;
        }
        .color-scheme-dark {
          color-scheme: dark;
        }
        .animate-spin-slow {
          animation: spin 4s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AddTaskModal;