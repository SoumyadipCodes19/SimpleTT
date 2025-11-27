import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, BookOpen, AlertCircle, LayoutGrid
} from 'lucide-react';
import DayNavigator from './components/DayNavigator';
import ClassCard from './components/ClassCard';
import { parseTimetable } from './utils/parser';

const TimetableApp = () => {
  const [inputText, setInputText] = useState('');
  const [parsedData, setParsedData] = useState({});
  const [activeDay, setActiveDay] = useState("Monday");
  const [error, setError] = useState(null);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // Set initial day to today if it's a weekday
  useEffect(() => {
    // FIX: 'long' must be lowercase
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    if (days.includes(today)) {
      setActiveDay(today);
    }
  }, []);

  const onTextChange = (e) => {
    const val = e.target.value;
    setInputText(val);
    if(val.trim() === "") {
        setParsedData({});
        return;
    }
    try {
        const schedule = parseTimetable(val);
        setParsedData(schedule);
        setError(null);
    } catch (err) {
        setError(err.message);
    }
  };

  const changeDay = (direction) => {
    const currentIndex = days.indexOf(activeDay);
    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % days.length;
      setActiveDay(days[nextIndex]);
    } else {
      const prevIndex = (currentIndex - 1 + days.length) % days.length;
      setActiveDay(days[prevIndex]);
    }
  };

  const activeCourses = parsedData[activeDay] || [];

  return (
    <div className="flex h-screen bg-white text-slate-800 font-sans overflow-hidden">
      
      {/* Left Sidebar: Input */}
      <div className="w-80 bg-slate-50 border-r border-gray-200 flex flex-col z-20 shadow-xl">
          <div className="p-5 border-b border-gray-200 bg-white">
              <div className="flex items-center gap-2 mb-1">
                <div className="bg-indigo-600 p-1.5 rounded text-white">
                  <LayoutGrid size={18} />
                </div>
                <h1 className="font-bold text-gray-800 text-lg">TimeTable</h1>
              </div>
              <p className="text-xs text-slate-500">Simplify your registration slip</p>
          </div>

          <div className="flex-1 flex flex-col p-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <BookOpen size={14} /> Paste Data Below
              </label>
              <textarea
                  className="flex-1 w-full p-3 rounded-lg border border-gray-200 bg-white resize-none text-xs font-mono text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="Paste from 'Sl.No'..."
                  value={inputText}
                  onChange={onTextChange}
              />
              {error && (
                <div className="mt-3 p-3 bg-red-50 text-red-600 text-xs rounded-lg border border-red-100 flex gap-2">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    {error}
                </div>
              )}
          </div>
          
          <div className="p-4 border-t border-gray-200 bg-white text-center">
             <p className="text-[10px] text-gray-400">Supported: Fall/Winter Semesters</p>
          </div>
      </div>

      {/* Right Main Area: Visualizer */}
      <div className="flex-1 flex flex-col bg-slate-50/50 relative">
        
        <DayNavigator 
            activeDay={activeDay} 
            setActiveDay={setActiveDay} 
            onPrev={() => changeDay('prev')}
            onNext={() => changeDay('next')}
            days={days}
        />

        {/* Schedule Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
            {Object.keys(parsedData).length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-300">
                    <Calendar size={80} strokeWidth={1} className="mb-4" />
                    <p className="text-lg font-medium text-gray-400">No data found</p>
                    <p className="text-sm">Paste your timetable on the left to begin</p>
                </div>
            ) : (
                <div className="max-w-3xl mx-auto">
                    {activeCourses.length === 0 ? (
                         <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                            <Clock size={48} className="mb-2 opacity-50" />
                            <p>No classes scheduled for {activeDay}</p>
                            <p className="text-sm text-green-600 font-medium mt-2">Enjoy your free time!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {activeCourses.map((c, idx) => (
                                <ClassCard key={idx} course={c} />
                            ))}
                            
                            <div className="text-center pt-8 pb-4">
                                <p className="text-xs text-gray-300 uppercase tracking-widest">End of Day</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TimetableApp;
