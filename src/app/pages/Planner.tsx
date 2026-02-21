import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Save, RefreshCw, CheckCircle, Send, User, Bot } from 'lucide-react';
import { usePlanner, Schedule, Course, Activity } from '../context/PlannerContext';
import { generateSchedules, refineSchedule as refineLogic } from '../utils/scheduler';
import { ScheduleGrid } from '../components/ScheduleGrid';

export function Planner() {
  const navigate = useNavigate();
  const { 
    userProfile, quizAnswers, 
    generatedSchedules, setGeneratedSchedules,
    selectedScheduleId, setSelectedScheduleId,
    saveSchedule
  } = usePlanner();

  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "I've generated two optimized schedules based on your degree plan and preferences. Select one to unlock me!" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (generatedSchedules.length === 0) {
      const newSchedules = generateSchedules(userProfile, quizAnswers);
      setGeneratedSchedules(newSchedules);
    }
  }, [userProfile, quizAnswers, generatedSchedules.length, setGeneratedSchedules]);

  useEffect(() => {
    if (selectedScheduleId) {
      if (messages.length === 1) {
         setMessages(prev => [...prev, { role: 'bot', text: "Great choice! I'm here to help. Need to change anything? Just ask (e.g., 'No classes on Friday', 'I have practice at 3pm')." }]);
      }
    }
  }, [selectedScheduleId]);

  const handleSendMessage = () => {
    if (!input.trim()) return;
    
    const newMsg = { role: 'user' as const, text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");

    // Simulate AI processing
    setTimeout(() => {
       const result = refineLogic(generatedSchedules, newMsg.text);
       if (result.changed) {
         setGeneratedSchedules(result.schedules);
         setMessages(prev => [...prev, { role: 'bot', text: "I've updated the schedules based on your request. How do these look?" }]);
       } else {
         setMessages(prev => [...prev, { role: 'bot', text: "I couldn't make any changes based on that request. Try asking for specific adjustments like 'No classes on Friday' or 'I prefer evening classes'." }]);
       }
    }, 1000);
  };

  const handleConfirm = () => {
    const selected = generatedSchedules.find(s => s.id === selectedScheduleId);
    if (selected) {
      saveSchedule(selected);
      navigate('/history');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] gap-6">
      <div className="flex justify-between items-center shrink-0">
        <div>
           <h1 className="text-2xl font-bold text-[#3e2b5e]">Your Optimized Schedules</h1>
           <p className="text-gray-500 text-sm">Select a schedule to refine it with AI.</p>
        </div>
        {selectedScheduleId && (
          <button 
            onClick={handleConfirm}
            className="flex items-center px-6 py-2 bg-[#ffcc00] text-[#3e2b5e] font-bold rounded-lg shadow-md hover:bg-[#ffdd4d] transition-colors hover:shadow-lg transform active:scale-95"
          >
            <Save className="w-5 h-5 mr-2" />
            Confirm Schedule
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-hidden">
        {/* Schedule Visualization Area */}
        <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2 pb-20 custom-scrollbar">
          {generatedSchedules.map((schedule) => (
            <div 
              key={schedule.id}
              onClick={() => setSelectedScheduleId(schedule.id)}
              className={`relative bg-white rounded-xl border-2 transition-all cursor-pointer overflow-hidden group ${
                selectedScheduleId === schedule.id 
                ? 'border-[#ffcc00] ring-4 ring-[#ffcc00]/20 shadow-xl scale-[1.01]' 
                : 'border-transparent hover:border-purple-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="bg-[#3e2b5e] text-white px-4 py-2 flex justify-between items-center sticky top-0 z-20">
                <span className="font-bold">{schedule.label || "Schedule Option"}</span>
                {selectedScheduleId === schedule.id && <CheckCircle className="w-5 h-5 text-[#ffcc00]" />}
              </div>
              
              <div className="p-4">
                <ScheduleGrid schedule={schedule} />
              </div>

              {/* Selection Overlay Hint */}
              {selectedScheduleId !== schedule.id && (
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center pointer-events-none z-10">
                  <span className="opacity-0 group-hover:opacity-100 bg-white px-4 py-2 rounded-full shadow-lg text-sm font-bold text-[#3e2b5e] transform translate-y-4 group-hover:translate-y-0 transition-all">
                    Click to Select
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chatbot Sidebar */}
        <div className="lg:col-span-1 flex flex-col h-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-[#3e2b5e] p-4 text-white flex items-center shrink-0">
            <Bot className="w-6 h-6 mr-2" />
            <span className="font-bold">UniPlanner AI</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  m.role === 'user' 
                  ? 'bg-[#3e2b5e] text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t border-gray-100 shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={selectedScheduleId ? "Ask for changes..." : "Select a schedule first..."}
                disabled={!selectedScheduleId}
                className="flex-1 p-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#3e2b5e] text-sm disabled:bg-gray-50 disabled:text-gray-400"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!selectedScheduleId || !input.trim()}
                className="p-2 bg-[#ffcc00] text-[#3e2b5e] rounded-lg disabled:opacity-50 hover:bg-[#ffdd4d] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
