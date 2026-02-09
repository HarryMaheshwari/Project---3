import { useState, useEffect } from 'react';
import { FiPlus, FiGrid, FiActivity, FiArrowRight, FiCommand, FiTrendingUp } from 'react-icons/fi';
import { projectService } from '../services/projectService';
import ProjectCard from '../components/project/ProjectCard';
import CreateProject from '../components/project/CreateProject';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModal, setCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (error) {
      toast.error('Initialization Failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (projectData) => {
    setCreating(true);
    try {
      const newProject = await projectService.createProject(projectData);
      setProjects([newProject, ...projects]);
      setCreateModal(false);
      toast.success('Instance Deployed');
    } catch (error) {
      toast.error('Deployment Failed');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-[#030303]">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500 blur-[80px] opacity-20 animate-pulse rounded-full" />
          <LoadingSpinner size="large" />
        </div>
        <p className="mt-8 text-gray-500 font-bold tracking-[0.4em] uppercase text-[10px] animate-pulse">Syncing Workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-primary-500/30 overflow-x-hidden font-sans">
      
      {/* Background Atmosphere - Matching Home Page */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-900/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute inset-0 opacity-[0.1]" 
          style={{ backgroundImage: `radial-gradient(#444 1px, transparent 1px)`, backgroundSize: '30px 30px' }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32">
        
        {/* Breadcrumb System */}
        <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">
          <FiCommand className="text-primary-500" />
          <span>System</span>
          <span className="text-white/10">/</span>
          <span className="text-white">Workspace</span>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none">
              ACTIVE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 italic">INSTANCES.</span>
            </h1>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-ping" />
                  <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase">{projects.length} Total Nodes</span>
               </div>
               <p className="text-gray-500 text-sm font-medium tracking-tight">Real-time status of your engineering pipeline.</p>
            </div>
          </div>
          
          <button
            onClick={() => setCreateModal(true)}
            className="group relative overflow-hidden bg-white text-black px-10 py-5 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            <div className="relative flex items-center justify-center space-x-3 font-black text-xs tracking-[0.2em] uppercase">
              <FiPlus size={18} strokeWidth={3} />
              <span>Deploy New Project</span>
            </div>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
          </button>
        </div>

        {/* Main Content Area */}
        {projects.length === 0 ? (
          <div className="relative group p-[1px] rounded-[3rem] bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#080808] rounded-[3rem] py-32 text-center relative overflow-hidden">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <FiTrendingUp className="h-10 w-10 text-primary-500" />
                </div>
                <h3 className="text-4xl font-bold tracking-tighter mb-4 text-white">The Void is Empty.</h3>
                <p className="text-gray-500 mb-12 max-w-sm mx-auto text-lg leading-relaxed">
                  Your workspace is currently offline. Initialize your first project node to begin.
                </p>
                <button
                  onClick={() => setCreateModal(true)}
                  className="bg-primary-600 text-white px-12 py-5 rounded-full hover:bg-primary-500 transition-all font-black text-xs tracking-widest uppercase shadow-[0_0_40px_rgba(37,99,235,0.2)]"
                >
                  Create First Instance
                </button>
              </div>
              {/* Decorative background for empty state */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-900/10 via-transparent to-transparent opacity-50" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <div key={project._id} className="group relative">
                {/* Modern "Aura" Glow on hover */}
                <div className="absolute -inset-1 bg-primary-500/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-700" />
                <div className="relative">
                  <ProjectCard project={project} />
                </div>
              </div>
            ))}
          </div>
        )}

        <CreateProject
          isOpen={createModal}
          onClose={() => setCreateModal(false)}
          onSubmit={handleCreateProject}
          loading={creating}
        />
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

export default Dashboard;