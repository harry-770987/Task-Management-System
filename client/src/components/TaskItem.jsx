import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTaskStatus, deleteTask } from '../features/tasks/tasksSlice';

function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleStatusToggle = async () => {
    setIsUpdating(true);
    const newStatus = task.status === 'pending' ? 'done' : 'pending';
    try {
      await dispatch(updateTaskStatus({ id: task.id, status: newStatus })).unwrap();
    } catch (err) {
      alert(err || 'Failed to update task status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      try {
        await dispatch(deleteTask(task.id)).unwrap();
      } catch (err) {
        alert(err || 'Failed to delete task');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div
      className={`p-5 rounded-xl border transition-all duration-200 bg-white ${
        task.status === 'done'
          ? 'border-gray-200 bg-gray-50/50 opacity-75'
          : 'border-gray-200 hover:border-gray-300 shadow-sm'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Status Checkbox */}
        <div className="flex items-center h-6">
          <input
            type="checkbox"
            checked={task.status === 'done'}
            disabled={isUpdating}
            onChange={handleStatusToggle}
            className="w-5 h-5 text-indigo-650 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer disabled:cursor-not-allowed"
          />
        </div>

        {/* Task Details */}
        <div className="flex-grow min-w-0">
          <h4
            className={`text-base font-semibold text-gray-950 break-words ${
              task.status === 'done' ? 'line-through text-gray-400' : ''
            }`}
          >
            {task.title}
          </h4>
          
          {task.description && (
            <p
              className={`text-sm text-gray-500 mt-1.5 break-words whitespace-pre-line ${
                task.status === 'done' ? 'text-gray-400' : ''
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Metadata */}
          <div className="flex items-center gap-2 mt-4 text-xs text-gray-400 font-medium flex-wrap">
            <span>Created: {formatDate(task.created_at)}</span>
            
            <span className="w-1 h-1 rounded-full bg-gray-200"></span>
            
            {/* Status Badge */}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                task.status === 'done'
                  ? 'bg-green-50 text-green-750 border border-green-100'
                  : 'bg-yellow-50 text-yellow-800 border border-yellow-100'
              }`}
            >
              {task.status}
            </span>

            <span className="w-1 h-1 rounded-full bg-gray-200"></span>

            {/* Priority Badge */}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                task.priority === 'high'
                  ? 'bg-red-50 text-red-700 border border-red-100'
                  : task.priority === 'low'
                  ? 'bg-green-50 text-green-700 border border-green-100'
                  : 'bg-orange-50 text-orange-800 border border-orange-100' // medium
              }`}
            >
              {task.priority || 'medium'}
            </span>
          </div>
        </div>

        {/* Delete Button */}
        <div className="flex-shrink-0">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-1.5 text-gray-400 hover:text-red-650 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete Task"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
