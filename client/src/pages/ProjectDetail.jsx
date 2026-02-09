import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiTrash2, FiActivity, FiCommand, FiUsers, FiClock } from 'react-icons/fi';
import { projectService } from '../services/projectService';
import { taskService } from '../services/taskService';
import { activityService } from '../services/activityService';
import KanbanBoard from '../components/kanban/KanbanBoard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showActivities, setShowActivities] = useState(false);

  useEffect(() => {
    loadProject();
    loadTasks();
    loadActivities();
  }, [id]);

  const loadProject = async () => {
    try {
      const data = await projectService.getProject(id);
      setProject(data);
    } catch (error) {
      toast.error('Connection Lost');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async () => {
    try {
      const data = await taskService.getTasks(id);
      setTasks(data);
    } catch (error) {
      toast.error('Task Sync Failed');
    }
  };

  const loadActivities = async () => {
    try {
      const data = await activityService.getActivities(id);
      setActivities(data);
    } catch (error) {
      console.error('Activity Feed Error:', error);
    }
  };

  const handleDeleteProject = async () => {
    if (!window.confirm('TERMINATE PROJECT? This action is irreversible.')) return;

    try {
      await projectService.deleteProject(id);
      toast.success('Project Terminated');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Termination Aborted');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#030303]">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-primary-500/30 font-sans">
      
      <nav className="sticky top-0 z-50 bg-[#030303]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-500 hover:text-white"
            >
              <FiArrowLeft size={20} />
            </button>
            
            <div className="h-8 w-[1px] bg-white/10" />

            <div>
              <h1 className="text-xl font-bold tracking-tight">{project.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowActivities(!showActivities)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${
                showActivities ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              <FiActivity size={14} />
              <span className="hidden md:inline">Telemetry</span>
            </button>

            <button
              onClick={handleDeleteProject}
              className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
              title="Terminate Project"
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1800px] mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="flex-1 overflow-hidden">
            <div className="mb-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
               <div className="flex items-center gap-6">
                  {project.members?.length > 0 && (
                    <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-2xl">
                       <FiUsers className="text-gray-500" size={14} />
                       <div className="flex -space-x-2">
                         {project.members.map((member) => (
                           <img key={member._id} src={member.avatar} alt={member.name} className="h-6 w-6 rounded-full border-2 border-[#030303]" title={member.name} />
                         ))}
                       </div>
                    </div>
                  )}
                  <p className="text-gray-500 text-sm max-w-md hidden md:block italic">"{project.description}"</p>
               </div>
            </div>

            <KanbanBoard project={project} tasks={tasks} setTasks={setTasks} />
          </div>

          {showActivities && (
            <aside className="w-full lg:w-96 flex flex-col h-fit lg:sticky lg:top-28 animate-in slide-in-from-right duration-300">
              <div className="bg-[#080808] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                    <FiClock className="text-primary-500" /> Live Feed
                  </h2>
                  <span className="w-2 h-2 bg-primary-500 rounded-full animate-ping" />
                </div>
                
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
                  {activities.length === 0 ? (
                    <p className="text-xs text-gray-600 font-mono italic">No events recorded in this cycle...</p>
                  ) : (
                    activities.map((activity) => (
                      <div key={activity._id} className="flex gap-4 group">
                        <img src={activity.user.avatar} alt="" className="h-7 w-7 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div className="flex-1 space-y-1">
                          <p className="text-[11px] leading-relaxed text-gray-400">
                            <span className="text-white font-bold">{activity.user.name.split(' ')[0]}</span>
                            <span className="mx-1 opacity-50 font-mono text-[9px]">
                              {activity.action.toUpperCase()}
                            </span>
                            <span className="text-gray-200">
                              {activity.task ? activity.task.title : activity.details?.title}
                            </span>
                          </p>
                          {activity.details?.from && (
                            <div className="text-[9px] font-mono text-gray-600 flex items-center gap-1">
                              {activity.details.from} <FiArrowLeft className="rotate-180" size={8} /> {activity.details.to}
                            </div>
                          )}
                          <p className="text-[9px] font-mono text-gray-700">
                            [{format(new Date(activity.createdAt), 'HH:mm:ss')}]
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;