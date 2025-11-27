import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DayNavigator = ({ activeDay, setActiveDay, onPrev, onNext, days }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
            {days.map(day => (
                <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        activeDay === day 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                >
                    {day.substring(0, 3)}
                </button>
            ))}
        </div>
        
        <div className="flex items-center gap-2">
            <button 
                onClick={onPrev}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 border border-gray-200 bg-white shadow-sm transition-transform active:scale-95"
            >
                <ChevronLeft size={20} />
            </button>
            <div className="text-center min-w-[100px]">
                <h2 className="font-bold text-gray-800">{activeDay}</h2>
            </div>
            <button 
                onClick={onNext}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 border border-gray-200 bg-white shadow-sm transition-transform active:scale-95"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    </div>
  );
};

export default DayNavigator;
