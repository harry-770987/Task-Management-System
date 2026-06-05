import React from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          My Workspace
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Keep track of your projects, daily chores, and tasks.
        </p>
      </div>

      {/* Responsive Grid: Sidebar remains a fixed compact width, Task List takes the rest */}
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">
        {/* Create Task Form (Sticky & Compact) */}
        <div className="lg:sticky lg:top-6 w-full">
          <TaskForm />
        </div>

        {/* Task List (Flexible & Wider) */}
        <div className="w-full">
          <TaskList />
        </div>
      </div>
    </div>
  );
}

export default Home;
