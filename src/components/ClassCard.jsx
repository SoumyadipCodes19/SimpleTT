import React from 'react';
import { BookOpen, Layers, MapPin } from 'lucide-react';

const getCourseColor = (code) => {
    const colors = [
        'bg-blue-50 text-blue-700 border-blue-200',
        'bg-emerald-50 text-emerald-700 border-emerald-200',
        'bg-violet-50 text-violet-700 border-violet-200',
        'bg-amber-50 text-amber-700 border-amber-200',
        'bg-pink-50 text-pink-700 border-pink-200',
        'bg-cyan-50 text-cyan-700 border-cyan-200',
    ];
    let hash = 0;
    for (let i = 0; i < code.length; i++) hash += code.charCodeAt(i);
    return colors[hash % colors.length];
}

const getAccentColor = (code) => {
    const colorClasses = getCourseColor(code);
    const textClass = colorClasses.split(' ')[1];
    return textClass ? textClass.replace('text-', 'bg-') : 'bg-gray-500';
}

const ClassCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex gap-5 relative overflow-hidden group">
        {/* Left Accent Bar */}
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getAccentColor(course.code)}`}></div>

        {/* Time Block */}
        <div className="flex flex-col items-center justify-center min-w-[80px] border-r border-gray-100 pr-5 py-1">
            <span className="text-lg font-bold text-gray-800">
                {course.time.split(' ')[0]} 
                <span className="text-xs font-normal text-gray-500 ml-0.5">{course.time.split(' ')[1]}</span>
            </span>
            <span className="text-xs font-medium text-gray-400 uppercase mt-1">
                {course.time.split('-')[1]}
            </span>
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getCourseColor(course.code)}`}>
                    {course.code}
                </span>
                {course.isLab ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        <Layers size={10} /> LAB
                    </span>
                ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                        <BookOpen size={10} /> THEORY
                    </span>
                )}
            </div>
            <h3 className="font-bold text-lg text-gray-800 leading-tight">
                {course.name}
            </h3>
            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                    <MapPin size={12} /> Slot: {course.slot}
                </span>
            </div>
        </div>
    </div>
  );
};

export default ClassCard;
