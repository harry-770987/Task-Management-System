import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      {/* Width updated to max-w-7xl to match the Home page layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold text-indigo-600 tracking-wide">
              TaskFlow
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors">
              Tasks
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
