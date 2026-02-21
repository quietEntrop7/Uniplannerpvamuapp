import React from 'react';
import { Schedule } from '../context/PlannerContext';

export function ScheduleGrid({ schedule, compact = false }: { schedule: Schedule, compact?: boolean }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const startHour = 8;
  const endHour = 18;
  const totalHours = endHour - startHour;
  const hourHeight = compact ? 24 : 40;
  const totalHeight = totalHours * hourHeight;

  return (
    <div className="w-full overflow-hidden bg-white rounded-lg border border-gray-200">
      <div className="grid grid-cols-6 border-b border-gray-100 bg-gray-50/50">
        <div className="py-2 text-center text-xs font-medium text-gray-400">Time</div>
        {days.map(d => (
          <div key={d} className="py-2 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">{d}</div>
        ))}
      </div>

      <div className="relative grid grid-cols-6" style={{ height: totalHeight }}>
        {/* Time Labels */}
        <div className="border-r border-gray-100 bg-gray-50/30">
          {Array.from({ length: totalHours }).map((_, i) => {
            const h = startHour + i;
            return (
              <div 
                key={h} 
                className="text-[10px] text-gray-400 text-right pr-2 border-b border-dashed border-gray-100 last:border-0 box-border"
                style={{ height: hourHeight, lineHeight: `${hourHeight}px` }}
              >
                {h > 12 ? h - 12 : h}{h >= 12 ? 'pm' : 'am'}
              </div>
            );
          })}
        </div>

        {/* Day Columns */}
        {days.map((day, dayIdx) => (
          <div key={day} className={`relative border-r border-gray-100 last:border-0 ${dayIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/20'}`}>
            {/* Grid Lines */}
            {Array.from({ length: totalHours }).map((_, i) => (
              <div 
                key={i} 
                className="border-b border-dashed border-gray-100 w-full box-border"
                style={{ height: hourHeight }}
              />
            ))}

            {/* Courses */}
            {schedule.courses.filter(c => c.days.includes(day)).map((course, idx) => {
              const start = parseInt(course.startTime.split(':')[0]);
              const top = (start - startHour) * hourHeight;
              
              return (
                <div 
                  key={`c-${idx}`}
                  className="absolute left-1 right-1 rounded border-l-4 border-[#3e2b5e] bg-purple-100 p-1 overflow-hidden hover:z-10 hover:shadow-lg transition-all cursor-help"
                  style={{ top, height: hourHeight - 2 }}
                  title={`${course.name} (${course.startTime})`}
                >
                  <div className="font-bold text-[#3e2b5e] text-[10px] leading-tight truncate">{course.code}</div>
                  {!compact && <div className="text-[9px] text-purple-800 leading-tight truncate">{course.location || 'Rm 101'}</div>}
                </div>
              );
            })}

            {/* Activities */}
            {schedule.activities.filter(a => a.days.includes(day)).map((act, idx) => {
              const start = parseInt(act.startTime.split(':')[0]);
              // Handle activities outside 8-18 range roughly
              if (start < startHour || start >= endHour) return null;
              
              const top = (start - startHour) * hourHeight;
              const colorClass = act.type === 'Extracurricular' ? 'bg-orange-100 border-orange-500 text-orange-900' :
                                act.type === 'Club' ? 'bg-blue-100 border-blue-500 text-blue-900' : 
                                'bg-green-100 border-green-500 text-green-900';

              return (
                <div 
                  key={`a-${idx}`}
                  className={`absolute left-1 right-1 rounded border-l-4 p-1 overflow-hidden hover:z-10 hover:shadow-lg transition-all ${colorClass}`}
                  style={{ top, height: hourHeight - 2 }}
                  title={`${act.name} (${act.startTime})`}
                >
                  <div className="font-bold text-[10px] leading-tight truncate">{act.name}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
