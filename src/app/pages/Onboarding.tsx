import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Check, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { usePlanner, Classification, TimePreference } from '../context/PlannerContext';

const MAJORS = [
  'Mechanical Engineering', 'Computer Science', 'Electrical Engineering', 
  'Chemical Engineering', 'Civil Engineering', 'Architecture', 
  'Nursing', 'Business', 'Psychology', 'Biology'
];

const CLASSIFICATIONS: Classification[] = ['Freshman', 'Sophomore', 'Junior', 'Senior'];
const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
const EXTRACURRICULARS = ['Football', 'Basketball', 'Track', 'Band', 'Choir', 'Cheerleading', 'N/A'];
const CLUBS = ['Robotics', 'NSBE', 'ASME', 'IEEE', 'SGA', 'ACM', 'N/A'];
const JOBS = ['Sodexo', 'Chick-fil-A', 'The Zone', 'Teacher Assistant', 'Library', 'N/A'];
const TIME_PREFS: TimePreference[] = ['Morning', 'Evening'];

export function Onboarding() {
  const navigate = useNavigate();
  const { 
    userProfile, setUserProfile, 
    quizAnswers, setQuizAnswers,
    setGeneratedSchedules
  } = usePlanner();

  const [step, setStep] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock PDF parsing
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate processing delay
    setTimeout(() => {
      setIsUploading(false);
      setUserProfile(prev => ({ ...prev, degreePlanUploaded: true }));
      setStep(1);
    }, 1500);
  };

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleMultiSelect = (category: 'extracurriculars' | 'clubs' | 'jobs', value: string) => {
    setQuizAnswers(prev => {
      const current = prev[category];
      if (value === 'N/A') {
        return { ...prev, [category]: ['N/A'] };
      }
      
      let newSelection = [...current];
      if (newSelection.includes('N/A')) {
        newSelection = [];
      }

      if (newSelection.includes(value)) {
        newSelection = newSelection.filter(item => item !== value);
      } else {
        newSelection.push(value);
      }
      
      return { ...prev, [category]: newSelection };
    });
  };

  // Mock Schedule Generation Logic (moved from Step 8 to here for preparation)
  const generateAndNavigate = () => {
    // This logic will be handled in the Planner page based on context, 
    // or we can pre-generate here. Let's pre-generate simple mocks here or just navigate.
    // The prompt says "Once confirmed, generate 2 different schedule options."
    // I'll navigate to /planner and let Planner component handle the generation on mount if empty.
    navigate('/planner');
  };

  const renderStep = () => {
    switch (step) {
      case 0: // Upload
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-[#3e2b5e]">First, let's get your Degree Plan</h2>
            <p className="mb-8 text-gray-600">Please upload your official degree plan (PDF or Image). We use this to validate your courses.</p>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#3e2b5e]/30 rounded-2xl p-12 cursor-pointer hover:bg-purple-50 transition-colors flex flex-col items-center justify-center"
            >
              {isUploading ? (
                <Loader2 className="w-12 h-12 text-[#3e2b5e] animate-spin mb-4" />
              ) : (
                <Upload className="w-12 h-12 text-[#3e2b5e] mb-4" />
              )}
              <span className="font-medium text-gray-700">
                {isUploading ? "Analyzing Degree Plan..." : "Click to Upload Degree Plan"}
              </span>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileUpload}
              />
            </div>
            {userProfile.degreePlanUploaded && (
              <p className="mt-4 text-green-600 flex items-center justify-center font-medium">
                <Check className="w-4 h-4 mr-1" /> Upload Complete
              </p>
            )}
          </div>
        );

      case 1: // Major
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-[#3e2b5e]">What is your major?</h2>
            <select 
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3e2b5e] focus:border-transparent outline-none bg-white"
              value={userProfile.major}
              onChange={(e) => setUserProfile({...userProfile, major: e.target.value})}
            >
              <option value="">Select Major</option>
              {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <button 
              onClick={handleNext}
              disabled={!userProfile.major}
              className="mt-8 w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-xl bg-[#3e2b5e] text-white font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 2: // Classification
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-[#3e2b5e]">What is your classification?</h2>
            <div className="space-y-3">
              {CLASSIFICATIONS.map(c => (
                <button
                  key={c}
                  onClick={() => {
                    setUserProfile({...userProfile, classification: c});
                    handleNext();
                  }}
                  className={`w-full p-4 text-left rounded-xl border transition-all ${
                    userProfile.classification === c 
                    ? 'border-[#3e2b5e] bg-purple-50 text-[#3e2b5e] font-bold ring-1 ring-[#3e2b5e]' 
                    : 'border-gray-200 hover:border-purple-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        );

      case 3: // Semester
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-[#3e2b5e]">What is your nth semester?</h2>
            <select 
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3e2b5e] outline-none bg-white"
              value={userProfile.semester}
              onChange={(e) => setUserProfile({...userProfile, semester: Number(e.target.value)})}
            >
              {SEMESTERS.map(s => <option key={s} value={s}>{s}{getOrdinal(s)} Semester</option>)}
            </select>
            <button 
              onClick={handleNext}
              className="mt-8 w-full py-3 rounded-xl bg-[#3e2b5e] text-white font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 4: // Extracurriculars
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-[#3e2b5e]">What extracurriculars are you in?</h2>
            <p className="text-gray-500 mb-6 text-sm">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {EXTRACURRICULARS.map(item => (
                <button
                  key={item}
                  onClick={() => handleMultiSelect('extracurriculars', item)}
                  className={`p-3 text-sm rounded-lg border transition-all ${
                    quizAnswers.extracurriculars.includes(item)
                    ? 'bg-[#3e2b5e] text-white border-[#3e2b5e]' 
                    : 'bg-white border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="mt-8 w-full py-3 rounded-xl bg-[#3e2b5e] text-white font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 5: // Clubs
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-[#3e2b5e]">What clubs would you want to join?</h2>
            <p className="text-gray-500 mb-6 text-sm">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {CLUBS.map(item => (
                <button
                  key={item}
                  onClick={() => handleMultiSelect('clubs', item)}
                  className={`p-3 text-sm rounded-lg border transition-all ${
                    quizAnswers.clubs.includes(item)
                    ? 'bg-[#3e2b5e] text-white border-[#3e2b5e]' 
                    : 'bg-white border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="mt-8 w-full py-3 rounded-xl bg-[#3e2b5e] text-white font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 6: // Jobs
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-[#3e2b5e]">Which on-campus jobs do you have?</h2>
            <p className="text-gray-500 mb-6 text-sm">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {JOBS.map(item => (
                <button
                  key={item}
                  onClick={() => handleMultiSelect('jobs', item)}
                  className={`p-3 text-sm rounded-lg border transition-all ${
                    quizAnswers.jobs.includes(item)
                    ? 'bg-[#3e2b5e] text-white border-[#3e2b5e]' 
                    : 'bg-white border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="mt-8 w-full py-3 rounded-xl bg-[#3e2b5e] text-white font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 7: // Morning/Evening
        return (
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-[#3e2b5e]">Are you a morning or evening person?</h2>
            <div className="grid grid-cols-2 gap-4">
              {TIME_PREFS.map(pref => (
                <button
                  key={pref}
                  onClick={() => {
                    setQuizAnswers({...quizAnswers, timePreference: pref});
                    handleNext();
                  }}
                  className={`p-8 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                    quizAnswers.timePreference === pref
                    ? 'border-[#ffcc00] bg-purple-50 ring-1 ring-[#ffcc00]' 
                    : 'border-gray-200 hover:border-purple-200'
                  }`}
                >
                  <span className="text-3xl">{pref === 'Morning' ? '☀️' : '🌙'}</span>
                  <span className="font-bold text-[#3e2b5e]">{pref}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 8: // Summary
        return (
          <div className="w-full max-w-lg mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-[#3e2b5e]">Review & Confirm</h2>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4 mb-8">
              <SummaryItem label="Major" value={userProfile.major} />
              <SummaryItem label="Classification" value={userProfile.classification} />
              <SummaryItem label="Semester" value={`${userProfile.semester}${getOrdinal(userProfile.semester)}`} />
              <SummaryItem label="Extracurriculars" value={quizAnswers.extracurriculars.join(', ') || 'None'} />
              <SummaryItem label="Clubs" value={quizAnswers.clubs.join(', ') || 'None'} />
              <SummaryItem label="Jobs" value={quizAnswers.jobs.join(', ') || 'None'} />
              <SummaryItem label="Preference" value={quizAnswers.timePreference} />
            </div>

            <button 
              onClick={generateAndNavigate}
              className="w-full py-4 rounded-xl bg-[#ffcc00] text-[#3e2b5e] font-extrabold text-lg shadow-lg hover:bg-[#ffdd4d] transition-colors flex items-center justify-center"
            >
              Confirm Data & Generate
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
       <div className="w-full max-w-2xl mb-8">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#3e2b5e]"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 8) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
       </div>

       <AnimatePresence mode="wait">
         <motion.div
           key={step}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.3 }}
           className="w-full"
         >
           {renderStep()}
         </motion.div>
       </AnimatePresence>
    </div>
  );
}

const SummaryItem = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-start border-b border-gray-50 pb-2 last:border-0">
    <span className="text-gray-500 font-medium text-sm">{label}</span>
    <span className="text-gray-900 font-semibold text-right max-w-[60%]">{value}</span>
  </div>
);

function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}
