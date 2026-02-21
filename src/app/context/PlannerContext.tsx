import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Classification = 'Freshman' | 'Sophomore' | 'Junior' | 'Senior';
export type TimePreference = 'Morning' | 'Evening';

export interface Course {
  id: string;
  code: string; // e.g., MATH 2413
  name: string; // e.g., Calculus I
  credits: number;
  days: string[]; // e.g., ['Mon', 'Wed', 'Fri']
  startTime: string; // e.g., '08:00'
  endTime: string; // e.g., '08:50'
  location?: string;
}

export interface Activity {
  id: string;
  name: string;
  type: 'Extracurricular' | 'Job' | 'Club';
  days: string[];
  startTime: string;
  endTime: string;
}

export interface Schedule {
  id: string;
  label: string; // "Option A" or "Option B"
  courses: Course[];
  activities: Activity[];
  score?: number; // Internal scoring
}

export interface UserProfile {
  major: string;
  classification: Classification;
  semester: number;
  degreePlanUploaded: boolean;
}

export interface QuizAnswers {
  extracurriculars: string[];
  clubs: string[];
  jobs: string[];
  timePreference: TimePreference;
}

interface PlannerContextType {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  quizAnswers: QuizAnswers;
  setQuizAnswers: React.Dispatch<React.SetStateAction<QuizAnswers>>;
  generatedSchedules: Schedule[];
  setGeneratedSchedules: React.Dispatch<React.SetStateAction<Schedule[]>>;
  selectedScheduleId: string | null;
  setSelectedScheduleId: React.Dispatch<React.SetStateAction<string | null>>;
  pastSchedules: Schedule[];
  saveSchedule: (schedule: Schedule) => void;
  resetFlow: () => void;
}

const PlannerContext = createContext<PlannerContextType | undefined>(undefined);

export const PlannerProvider = ({ children }: { children: ReactNode }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    major: '',
    classification: 'Freshman',
    semester: 1,
    degreePlanUploaded: false,
  });

  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    extracurriculars: [],
    clubs: [],
    jobs: [],
    timePreference: 'Morning',
  });

  const [generatedSchedules, setGeneratedSchedules] = useState<Schedule[]>([]);
  const [selectedScheduleId, setSelectedScheduleId] = useState<string | null>(null);
  const [pastSchedules, setPastSchedules] = useState<Schedule[]>([]);

  // Load past schedules from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('uniplanner_history');
    if (saved) {
      try {
        setPastSchedules(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveSchedule = (schedule: Schedule) => {
    const newHistory = [schedule, ...pastSchedules];
    setPastSchedules(newHistory);
    localStorage.setItem('uniplanner_history', JSON.stringify(newHistory));
  };

  const resetFlow = () => {
    setUserProfile({
      major: '',
      classification: 'Freshman',
      semester: 1,
      degreePlanUploaded: false,
    });
    setQuizAnswers({
      extracurriculars: [],
      clubs: [],
      jobs: [],
      timePreference: 'Morning',
    });
    setGeneratedSchedules([]);
    setSelectedScheduleId(null);
  };

  return (
    <PlannerContext.Provider
      value={{
        userProfile,
        setUserProfile,
        quizAnswers,
        setQuizAnswers,
        generatedSchedules,
        setGeneratedSchedules,
        selectedScheduleId,
        setSelectedScheduleId,
        pastSchedules,
        saveSchedule,
        resetFlow,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
};

export const usePlanner = () => {
  const context = useContext(PlannerContext);
  if (context === undefined) {
    throw new Error('usePlanner must be used within a PlannerProvider');
  }
  return context;
};
