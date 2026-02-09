import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { FiPlus, FiMoreHorizontal } from 'react-icons/fi';

const Column = ({ column, tasks, onAddTask, onTaskClick }) => {
  const { setNodeRef } = useDroppable({ id: column._id });
  const columnTasks = tasks.filter(task => task.column.toString() === column._id.toString());

  return (
    <div className="flex-shrink-0 w-[300px] flex flex-col max-h-full group">
      
      {/* Header: More contrast */}
      <div className="flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <div 
            className="w-2 h-2 rounded-full" 
            style={{ 
              backgroundColor: column.color,
              boxShadow: `0 0 10px ${column.color}` 
            }} 
          />
          <h3 className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-300">
            {column.name}
          </h3>
          <span className="text-[10px] font-mono text-gray-600">
            {columnTasks.length}
          </span>
        </div>
        
        <button
          onClick={() => onAddTask(column)}
          className="text-gray-600 hover:text-white transition-colors"
        >
          <FiPlus size={14} />
        </button>
      </div>

      {/* The "Well": Giving it a visible surface */}
      <div 
        ref={setNodeRef} 
        className="flex-1 flex flex-col gap-3 p-3 rounded-2xl bg-[#1d1d1d] border border-white/[0.05] shadow-inner min-h-[500px]"
      >
        <SortableContext 
          items={columnTasks.map(t => t._id)} 
          strategy={verticalListSortingStrategy}
        >
          {columnTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onClick={() => onTaskClick(task)}
            />
          ))}
        </SortableContext>

        {/* Action button that is always visible but subtle */}
        <button 
          onClick={() => onAddTask(column)}
          className="mt-auto py-3 border border-dashed border-white/[0.05] rounded-xl text-[9px] font-mono uppercase tracking-widest text-gray-600 hover:text-gray-400 hover:bg-white/[0.02] transition-all"
        >
          + Initialize
        </button>
      </div>
    </div>
  );
};

export default Column;