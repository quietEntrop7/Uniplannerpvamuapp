import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Trash2 } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';
import { ScheduleGrid } from '../components/ScheduleGrid';

export function History() {
  const navigate = useNavigate();
  const { pastSchedules } = usePlanner();

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/')} 
          className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-[#3e2b5e]" />
        </button>
        <h1 className="text-3xl font-bold text-[#3e2b5e]">Past Schedules</h1>
      </div>

      {pastSchedules.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-gray-900 mb-2">No schedules yet</h2>
          <p className="text-gray-500 mb-8">Create your first optimized schedule today.</p>
          <button 
            onClick={() => navigate('/onboarding')}
            className="px-8 py-3 bg-[#3e2b5e] text-white rounded-xl font-bold hover:bg-[#5c4a7e] transition-colors"
          >
            Create New Schedule
          </button>
        </div>
      ) : (
        <div className="grid gap-8">
          {pastSchedules.map((schedule, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-[#3e2b5e] text-white px-6 py-4 flex justify-between items-center">
                <div>
                  <span className="font-bold text-lg block">{schedule.label || "Optimized Schedule"}</span>
                  <span className="text-xs opacity-75">Saved on {new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex gap-2">
                   <span className="bg-[#ffcc00] text-[#3e2b5e] text-xs font-bold px-2 py-1 rounded">
                     {schedule.courses.length} Courses
                   </span>
                   <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded">
                     {schedule.activities.length} Activities
                   </span>
                </div>
              </div>
              <div className="p-6">
                <ScheduleGrid schedule={schedule} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
