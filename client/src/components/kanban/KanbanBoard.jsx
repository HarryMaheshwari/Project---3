import { useState } from 'react';
import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core';
import Column from './Column';
import AddTaskModal from './AddTaskModal';
import TaskDetail from '../task/TaskDetail';
import { taskService } from '../../services/taskService';
import toast from 'react-hot-toast';

const KanbanBoard = ({ project, tasks, setTasks }) => {
  const [activeTask, setActiveTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [addTaskModal, setAddTaskModal] = useState({ isOpen: false, column: null });
  const [loading, setLoading] = useState(false);

  const handleDragStart = (event) => {
    const task = tasks.find(t => t._id === event.active.id);
    setActiveTask(task);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      return;
    }

    const taskId = active.id;
    const newColumnId = over.id;

    const task = tasks.find(t => t._id === taskId);
    if (!task || task.column === newColumnId) {
      setActiveTask(null);
      return;
    }

    try {
      // Optimistic update
      setTasks(tasks.map(t => 
        t._id === taskId ? { ...t, column: newColumnId } : t
      ));

      await taskService.moveTask(taskId, { column: newColumnId });
      toast.success('Task moved successfully');
    } catch (error) {
      toast.error('Failed to move task');
      // Revert on error
      setTasks(tasks.map(t => 
        t._id === taskId ? { ...t, column: task.column } : t
      ));
    }

    setActiveTask(null);
  };

  const handleAddTask = async (taskData) => {
    setLoading(true);
    try {
      const newTask = await taskService.createTask({
        ...taskData,
        project: project._id
      });
      setTasks([...tasks, newTask]);
      setAddTaskModal({ isOpen: false, column: null });
      toast.success('Task created successfully');
    } catch (error) {
      toast.error('Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (taskId, updatedData) => {
    try {
      const updatedTask = await taskService.updateTask(taskId, updatedData);
      setTasks(tasks.map(t => t._id === taskId ? updatedTask : t));
      toast.success('Task updated successfully');
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(taskId);
      setTasks(tasks.filter(t => t._id !== taskId));
      setSelectedTask(null);
      toast.success('Task deleted successfully');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  return (
    <>
      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {project.columns.map((column) => (
            <Column
              key={column._id}
              column={column}
              tasks={tasks}
              onAddTask={(col) => setAddTaskModal({ isOpen: true, column: col })}
              onTaskClick={setSelectedTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="bg-white p-4 rounded-lg shadow-lg border-2 border-primary-500 opacity-90">
              <h4 className="font-medium">{activeTask.title}</h4>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <AddTaskModal
        isOpen={addTaskModal.isOpen}
        onClose={() => setAddTaskModal({ isOpen: false, column: null })}
        onSubmit={handleAddTask}
        column={addTaskModal.column}
        loading={loading}
      />

      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      )}
    </>
  );
};

export default KanbanBoard;
