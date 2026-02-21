import React from 'react';
import { Outlet, Link } from 'react-router';
import { Calendar, History, Settings } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';

export function Layout() {
  const { userProfile } = usePlanner();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      <header className="bg-[#3e2b5e] text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-[#ffcc00] p-1.5 rounded-lg group-hover:bg-[#ffdd4d] transition-colors">
              <Calendar className="h-6 w-6 text-[#3e2b5e]" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-[#ffcc00] transition-colors">
              UniPlanner <span className="text-[#ffcc00] font-normal text-sm ml-1">PVAMU</span>
            </span>
          </Link>

          <nav className="flex space-x-6">
            <Link to="/history" className="flex items-center space-x-1 hover:text-[#ffcc00] transition-colors text-sm font-medium">
              <History className="h-4 w-4" />
              <span>History</span>
            </Link>
          </nav>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} UniPlanner (PVAMU Edition). Improving student success.</p>
        </div>
      </footer>
    </div>
  );
}
