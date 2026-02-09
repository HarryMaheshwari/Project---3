import { Link } from 'react-router-dom';
import { FiUsers, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { format } from 'date-fns';

const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projects/${project._id}`}
      className="group block bg-[#0D0D0D] border border-white/[0.06] rounded-2xl p-6 transition-all duration-200 hover:bg-[#121212] hover:border-white/20 shadow-xl"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <FiArrowRight 
          size={18} 
          className="text-gray-600 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" 
        />
      </div>
      
      <p className="text-gray-400 text-sm mb-6 line-clamp-2 font-light leading-relaxed">
        {project.description || 'No description provided.'}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-white/[0.04]">
        <div className="flex items-center gap-4 text-[12px] text-gray-500">
          <div className="flex items-center gap-1.5">
            <FiUsers size={14} className="text-gray-600" />
            <span>{project.members?.length || 0}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiCalendar size={14} className="text-gray-600" />
            <span>{format(new Date(project.createdAt), 'MMM d, yyyy')}</span>
          </div>
        </div>

        {/* Clean Avatar Stack */}
        <div className="flex -space-x-2">
          {project.members?.slice(0, 3).map((member) => (
            <img
              key={member._id}
              src={member.avatar}
              alt={member.name}
              className="h-7 w-7 rounded-full border-2 border-[#0D0D0D] bg-[#1a1a1a] object-cover"
              title={member.name}
            />
          ))}
          {project.members?.length > 3 && (
            <div className="h-7 w-7 rounded-full border-2 border-[#0D0D0D] bg-white/5 flex items-center justify-center text-[10px] font-medium text-gray-500">
              +{project.members.length - 3}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;