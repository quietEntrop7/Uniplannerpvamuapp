import React from 'react';
import { useNavigate } from 'react-router';
import { Calendar, History, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { usePlanner } from '../context/PlannerContext';

export function Landing() {
  const navigate = useNavigate();
  const { resetFlow } = usePlanner();

  const handleStart = () => {
    resetFlow();
    navigate('/onboarding');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-b from-[#3e2b5e]/5 to-transparent rounded-3xl p-8 text-center relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#ffcc00] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#3e2b5e] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium text-[#3e2b5e] bg-purple-100 rounded-full">
          <span className="w-2 h-2 mr-2 bg-[#ffcc00] rounded-full animate-pulse"></span>
          PVAMU Edition
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-4 leading-tight">
          Hi! Welcome to <span className="text-[#3e2b5e]">UniPlanner</span>.
        </h1>
        
        <p className="text-xl text-gray-600 mb-12 max-w-lg mx-auto">
          Your personal AI schedule optimizer. Balance academics, work, and life perfectly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#3e2b5e] rounded-xl hover:bg-[#5c4a7e] transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3e2b5e]"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Create New Schedule
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/history')}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-bold text-[#3e2b5e] bg-white border-2 border-[#3e2b5e]/10 rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
          >
            <History className="w-5 h-5 mr-2" />
            View Past Schedules
          </motion.button>
        </div>
      </motion.div>

      {/* Feature grid */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full max-w-5xl"
      >
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-[#ffcc00]/20 rounded-lg flex items-center justify-center mb-4 text-[#3e2b5e]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Smart Validation</h3>
          <p className="text-gray-600 text-sm">Automatically validates against your degree plan to prevent errors.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-[#3e2b5e]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Time Optimization</h3>
          <p className="text-gray-600 text-sm">Balances classes with jobs and extracurriculars to avoid burnout.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-[#3e2b5e]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path></svg>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">AI Assistant</h3>
          <p className="text-gray-600 text-sm">Chat with the planner to tweak your schedule in real-time.</p>
        </div>
      </motion.div>
    </div>
  );
}
