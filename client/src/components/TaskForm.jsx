import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/tasks/tasksSlice';

function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Client-Side Validation
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }
    
    if (title.length > 100) {
      setError('Title cannot exceed 100 characters');
      return;
    }

    if (description.length > 500) {
      setError('Description cannot exceed 500 characters');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // 2. Dispatch the Redux action including priority
      await dispatch(addTask({ 
        title: title.trim(), 
        description: description.trim(), 
        priority 
      })).unwrap();
      
      // 3. Clear inputs on success
      setTitle('');
      setDescription('');
      setPriority('medium');
    } catch (err) {
      // Handle server errors
      setError(err || 'Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Create New Task</h3>
      
      {/* Error Alert Box */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}

      {/* Title input */}
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Clean the kitchen"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-900 transition-all"
          maxLength={100}
        />
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-400">Required</span>
          <span className="text-xs text-gray-400">{title.length}/100 characters</span>
        </div>
      </div>

      {/* Description Textarea */}
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
          Description (Optional)
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the task details..."
          rows="3"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-900 transition-all resize-none"
          maxLength={500}
        ></textarea>
        <p className="text-xs text-gray-400 mt-1 text-right">
          {description.length}/500 characters
        </p>
      </div>

      {/* Priority Dropdown */}
      <div className="mb-5">
        <label htmlFor="priority" className="block text-sm font-semibold text-gray-700 mb-1">
          Priority
        </label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-900 bg-white transition-all cursor-pointer"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-2.5 px-4 text-white font-semibold rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
          isSubmitting
            ? 'bg-indigo-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800'
        }`}
      >
        {isSubmitting ? 'Creating Task...' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;
