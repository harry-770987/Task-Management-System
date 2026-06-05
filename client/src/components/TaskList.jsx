import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, setFilter } from '../features/tasks/tasksSlice';
import TaskItem from './TaskItem';

function TaskList() {
  const dispatch = useDispatch();
  const { tasks, status, error, filter } = useSelector((state) => state.tasks);

  // Fetch tasks on mount and when filter changes
  useEffect(() => {
    dispatch(fetchTasks(filter));
  }, [dispatch, filter]);

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  return (
    <div className="space-y-6">
      {/* Filters and Count Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm gap-4 flex-wrap">
        <span className="text-sm font-semibold text-gray-500">
          Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </span>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          {/* Changed tabs from completed to done to match backend */}
          {['all', 'pending', 'done'].map((tab) => (
            <button
              key={tab}
              onClick={() => handleFilterChange(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all capitalize ${
                filter === tab
                  ? 'bg-white text-indigo-650 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab === 'all' ? 'All' : tab === 'pending' ? 'Pending' : 'Done'}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Spinner */}
      {status === 'loading' && (
        <div className="flex flex-col justify-center items-center py-12 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="animate-spin rounded-full h-9 w-9 border-t-2 border-b-2 border-indigo-600"></div>
          <span className="text-sm font-medium text-gray-500 mt-3">Loading tasks...</span>
        </div>
      )}

      {/* Error Alert Box */}
      {status === 'failed' && (
        <div className="p-5 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100 text-center shadow-sm">
          <p className="font-semibold">Error fetching tasks</p>
          <p className="mt-1 text-xs text-red-650">{error}</p>
          <button
            onClick={() => dispatch(fetchTasks(filter))}
            className="mt-3 inline-flex items-center px-3 py-1.5 border border-red-200 text-xs font-semibold rounded-lg text-red-700 bg-white hover:bg-red-50 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Task Grid Rendering */}
      {status !== 'loading' && status !== 'failed' && (
        <>
          {tasks.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200 border-dashed p-8 shadow-sm">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
              <h3 className="mt-4 text-sm font-semibold text-gray-900">No tasks found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {filter === 'all'
                  ? 'Get started by creating a new task!'
                  : `You have no ${filter} tasks right now.`}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TaskList;
