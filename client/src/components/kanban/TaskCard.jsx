import { useSortable as useSortableDnd } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiClock, FiPaperclip, FiChevronRight } from 'react-icons/fi';
import { format } from 'date-fns';

const TaskCard = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortableDnd({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  // Helper for priority-specific glows
  const getPriorityTheme = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400 border-red-500/20 bg-red-500/5';
      case 'medium': return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
      default: return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
    }
  };

  const theme = getPriorityTheme(task.priority);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`group relative p-4 rounded-xl border border-white/[0.05] bg-[#111111]/80 backdrop-blur-sm cursor-pointer hover:border-white/20 hover:bg-[#161616] transition-all duration-200 select-none shadow-lg`}
    >
      {/* Priority Indicator Line */}
      <div className={`absolute left-0 top-4 bottom-4 w-[2px] rounded-full ${theme.split(' ')[1].replace('border-', 'bg-').split('/')[0]}`} />

      <div className="flex flex-col gap-2">
        {/* Header Section */}
        <div className="flex justify-between items-start gap-3">
          <h4 className="text-sm font-semibold text-gray-200 leading-tight group-hover:text-white transition-colors">
            {task.title}
          </h4>
          <FiChevronRight className="text-gray-700 group-hover:text-gray-400 transition-colors mt-0.5 shrink-0" size={14} />
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-[12px] text-gray-500 line-clamp-2 leading-relaxed font-light">
            {task.description}
          </p>
        )}

        {/* Tags - Monospace / Industrial */}
        {task.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {task.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-[9px] font-mono uppercase tracking-wider bg-white/[0.03] text-gray-400 px-2 py-0.5 rounded-md border border-white/[0.05]">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Metadata Footer */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.03]">
          <div className="flex items-center gap-3">
            {task.dueDate && (
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-600 group-hover:text-gray-400 transition-colors">
                <FiClock size={12} />
                <span>{format(new Date(task.dueDate), 'dd.MM.yy')}</span>
              </div>
            )}
            {task.attachments?.length > 0 && (
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-600">
                <FiPaperclip size={12} />
                <span>{task.attachments.length}</span>
              </div>
            )}
          </div>

          {/* Avatars */}
          {task.assignedTo?.length > 0 && (
            <div className="flex -space-x-1.5">
              {task.assignedTo.slice(0, 2).map((user) => (
                <img
                  key={user._id}
                  src={user.avatar}
                  alt={user.name}
                  className="h-5 w-5 rounded-full border border-[#111] ring-1 ring-white/10 grayscale hover:grayscale-0 transition-all"
                  title={user.name}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;