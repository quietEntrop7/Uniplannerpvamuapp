import { Schedule, UserProfile, QuizAnswers, Course, Activity } from '../context/PlannerContext';

// Mock Course Catalog
const COURSE_CATALOG: Record<string, Course> = {
  'MATH 2413': { id: 'math2413', code: 'MATH 2413', name: 'Calculus I', credits: 4, days: [], startTime: '', endTime: '' },
  'MCEG 1101': { id: 'mceg1101', code: 'MCEG 1101', name: 'Intro to Engr', credits: 1, days: [], startTime: '', endTime: '' },
  'MCEG 1102': { id: 'mceg1102', code: 'MCEG 1102', name: 'Engr Graphics', credits: 1, days: [], startTime: '', endTime: '' },
  'ELEG 1304': { id: 'eleg1304', code: 'ELEG 1304', name: 'Computer Apps', credits: 3, days: [], startTime: '', endTime: '' },
  'COMM 1003': { id: 'comm1003', code: 'COMM 1003', name: 'Fund of Speech', credits: 3, days: [], startTime: '', endTime: '' },
  'ENGL 1123': { id: 'engl1123', code: 'ENGL 1123', name: 'Freshman Comp I', credits: 3, days: [], startTime: '', endTime: '' },
  'HIST 1301': { id: 'hist1301', code: 'HIST 1301', name: 'US History I', credits: 3, days: [], startTime: '', endTime: '' },
  'POSC 2305': { id: 'posc2305', code: 'POSC 2305', name: 'American Govt', credits: 3, days: [], startTime: '', endTime: '' },
};

// Helper to assign times based on preference
const assignTime = (course: Course, preference: 'Morning' | 'Evening', daySet: 'MWF' | 'TR', slotIndex: number): Course => {
  const days = daySet === 'MWF' ? ['Mon', 'Wed', 'Fri'] : ['Tue', 'Thu'];
  let startHour = preference === 'Morning' ? 8 + slotIndex : 13 + slotIndex; // 8am start or 1pm start
  
  // Adjust for 24h format
  const startStr = `${startHour.toString().padStart(2, '0')}:00`;
  const endStr = `${startHour.toString().padStart(2, '0')}:50`; // 50 min classes

  return { ...course, days, startTime: startStr, endTime: endStr };
};

const getRandom = <T>(arr: T[]): T | null => {
  if (!arr || arr.length === 0 || arr[0] === 'N/A') return null;
  const filtered = arr.filter(x => x !== 'N/A');
  if (filtered.length === 0) return null;
  return filtered[Math.floor(Math.random() * filtered.length)];
};

export const generateSchedules = (profile: UserProfile, answers: QuizAnswers): Schedule[] => {
  const schedules: Schedule[] = [];

  // Define Baseline Courses (MCEG 1st Sem or Generic)
  let baseCourses: string[] = [];
  if (profile.major.includes('Mechanical') && (profile.semester === 1 || profile.classification === 'Freshman')) {
    baseCourses = ['MATH 2413', 'MCEG 1101', 'MCEG 1102', 'ELEG 1304', 'COMM 1003'];
  } else {
    // Generic Freshman
    baseCourses = ['MATH 2413', 'ENGL 1123', 'HIST 1301', 'POSC 2305', 'COMM 1003'];
  }

  // Create 2 variations
  for (let i = 0; i < 2; i++) {
    const isOptionA = i === 0;
    const label = isOptionA ? "Option A (Top)" : "Option B (Bottom)";
    
    // 1. Courses
    const courses: Course[] = baseCourses.map((code, idx) => {
      const template = COURSE_CATALOG[code];
      if (!template) return null;
      
      // Variation: Option A uses MWF heavy, Option B uses TR heavy
      const daySet = isOptionA ? (idx % 2 === 0 ? 'MWF' : 'TR') : (idx % 2 === 0 ? 'TR' : 'MWF');
      return assignTime(template, answers.timePreference, daySet, idx);
    }).filter(Boolean) as Course[];

    // 2. Activities (Max 1 Rule)
    const activities: Activity[] = [];
    
    // Pick 1 Extracurricular
    const extra = getRandom(answers.extracurriculars);
    if (extra) {
      activities.push({
        id: `extra-${i}`,
        name: extra,
        type: 'Extracurricular',
        days: ['Mon', 'Wed', 'Fri'], // Mock schedule
        startTime: '15:00',
        endTime: '17:00'
      });
    }

    // Pick 1 Club
    const club = getRandom(answers.clubs);
    if (club) {
      // Avoid overlap if possible, put on Tue/Thu
      activities.push({
        id: `club-${i}`,
        name: club,
        type: 'Club',
        days: ['Tue', 'Thu'],
        startTime: '17:00',
        endTime: '18:00'
      });
    }

    // Pick 1 Job
    const job = getRandom(answers.jobs);
    if (job) {
      activities.push({
        id: `job-${i}`,
        name: job,
        type: 'Job',
        days: ['Sat', 'Sun'], // Weekend job to avoid conflicts
        startTime: '09:00',
        endTime: '13:00'
      });
    }

    schedules.push({
      id: `schedule-${Date.now()}-${i}`,
      label,
      courses,
      activities
    });
  }

  return schedules;
};

// Chatbot Logic
export const refineSchedule = (currentSchedules: Schedule[], prompt: string): { schedules: Schedule[], changed: boolean } => {
  // Simple heuristic parsing
  const lower = prompt.toLowerCase();
  let anyChange = false;
  
  const newSchedules = currentSchedules.map(sch => {
    let newCourses = [...sch.courses];
    let newActivities = [...sch.activities];
    let changed = false;

    // Handle "No [Day]" requests
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const shortDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    
    days.forEach((day, index) => {
      if (lower.includes(`no ${day}`) || lower.includes(`no ${day}s`) || lower.includes(`free ${day}`)) {
        const d = shortDays[index];
        const initialCount = newCourses.length + newActivities.length;
        
        // Try to move courses instead of deleting them
        newCourses = newCourses.map(c => {
           if (c.days.includes(d)) {
             changed = true;
             // Swap pattern to avoid the conflict day
             if (c.days.includes('Mon') && c.days.includes('Wed') && c.days.includes('Fri')) {
                // It's MWF, move to TR
                if (d === 'Mon' || d === 'Wed' || d === 'Fri') {
                    return { ...c, days: ['Tue', 'Thu'] };
                }
             } else if (c.days.includes('Tue') && c.days.includes('Thu')) {
                // It's TR, move to MWF
                if (d === 'Tue' || d === 'Thu') {
                    return { ...c, days: ['Mon', 'Wed', 'Fri'] };
                }
             }
             
             // Fallback: Just remove the specific day if we can't easily swap
             const remainingDays = c.days.filter(day => day !== d);
             if (remainingDays.length > 0) return { ...c, days: remainingDays };
             return null; // Remove if no days left
           }
           return c;
        }).filter(Boolean) as Course[];

        // Activities are harder to move without conflict logic, so we filter them if they conflict
        newActivities = newActivities.filter(a => {
            if (a.days.includes(d)) {
                changed = true;
                return false;
            }
            return true;
        });
        
        if (newCourses.length + newActivities.length < initialCount) changed = true;
      }
    });

    if (lower.includes('practice at 3') || lower.includes('practice at 15:00')) {
      // Find extracurricular and move it
      newActivities = newActivities.map(a => {
        if (a.type === 'Extracurricular' && a.startTime !== '15:00') {
          changed = true;
          return { ...a, startTime: '15:00', endTime: '17:00' };
        }
        return a;
      });
    }
    
    // If morning person asked for evening or vice versa
    if (lower.includes('evening') || lower.includes('later') || lower.includes('afternoon')) {
       newCourses = newCourses.map(c => {
         const oldStart = parseInt(c.startTime.split(':')[0]);
         if (oldStart < 12) {
           const newStart = oldStart + 4; // Shift 4 hours later
           // Cap at 18:00
           if (newStart > 18) return c;
           
           changed = true;
           return { 
             ...c, 
             startTime: `${newStart}:00`, 
             endTime: `${newStart}:50` 
           };
         }
         return c;
       });
    }

    if (lower.includes('morning') || lower.includes('earlier')) {
        newCourses = newCourses.map(c => {
          const oldStart = parseInt(c.startTime.split(':')[0]);
          if (oldStart > 12) {
            const newStart = oldStart - 4; // Shift 4 hours earlier
            // Floor at 8:00
            if (newStart < 8) return c;
            
            changed = true;
            return { 
              ...c, 
              startTime: `${newStart.toString().padStart(2, '0')}:00`, 
              endTime: `${newStart.toString().padStart(2, '0')}:50` 
            };
          }
          return c;
        });
     }

    if (changed) anyChange = true;
    
    // Keep the SAME ID so the selection state in Planner.tsx persists
    return { ...sch, courses: newCourses, activities: newActivities, id: sch.id };
  });

  return { schedules: newSchedules, changed: anyChange };
};
