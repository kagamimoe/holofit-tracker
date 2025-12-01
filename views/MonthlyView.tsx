import React, { useState, useMemo } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  isToday
} from 'date-fns';
import { GlassCard } from '../components/GlassCard';
import { ViewState, WorkoutRecord } from '../types';

interface MonthlyViewProps {
  setViewState: (view: ViewState) => void;
  workouts: WorkoutRecord[];
  dailyTarget: number;
}

export const MonthlyView: React.FC<MonthlyViewProps> = ({ setViewState, workouts, dailyTarget }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const days = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [currentDate]);

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  // Helper to find workout for a specific day
  const getWorkoutsForDay = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return workouts.filter(w => w.date === dateStr);
  };

  const getDayTotalMinutes = (dayWorkouts: WorkoutRecord[]) => {
    return dayWorkouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);
  };

  // Apple Fitness Style Ring Component
  const ActivityRing = ({ percentage }: { percentage: number }) => {
    const color = '#22c55e'; // Vibrant Green similar to Apple's Exercise ring
    const trackColor = '#e2e8f0'; // Subtle slate-200 track
    
    // SVG Configuration
    const size = 36;
    const strokeWidth = 5; 
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    
    // Cap visual progress at 100% for a clean closed circle
    const progress = Math.min(percentage, 100);
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
      <div className="absolute inset-[2px] flex items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full transform -rotate-90">
          {/* Background Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
            opacity={0.6}
          />
          {/* Progress Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full max-w-md mx-auto w-full p-6">
      
      {/* Header */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setViewState('HOME')}
          className="p-2 rounded-full bg-white hover:bg-white/80 shadow-sm border border-slate-100 transition-colors mr-4 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-slate-900">运动进度</h1>
      </div>

      {/* Calendar Controls */}
      <GlassCard className="p-4 mb-4 flex items-center justify-between">
        <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-bold text-slate-800">
          {format(currentDate, 'yyyy年 M月')}
        </h2>
        <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
          <ChevronRight className="w-5 h-5" />
        </button>
      </GlassCard>

      {/* Grid */}
      <GlassCard className="p-4 flex-1">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-xs font-semibold text-slate-400 uppercase py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-y-3 gap-x-1">
          {days.map((day, idx) => {
            const dayWorkouts = getWorkoutsForDay(day);
            const totalMinutes = getDayTotalMinutes(dayWorkouts);
            const hasWorkout = dayWorkouts.length > 0;
            
            // Goal logic: Use user defined dailyTarget
            const goalPercentage = (totalMinutes / (dailyTarget || 60)) * 100;
            
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDate = isToday(day);

            return (
              <div 
                key={day.toString()} 
                className={`
                  aspect-square relative flex items-center justify-center
                  ${!isCurrentMonth ? 'opacity-30' : 'opacity-100'}
                `}
              >
                {/* Ring Layer - Renders behind the text */}
                {hasWorkout && (
                    <ActivityRing percentage={goalPercentage} />
                )}

                {/* Date Number */}
                <span className={`
                    text-xs font-medium z-10 relative select-none
                    ${isTodayDate && !hasWorkout ? 'bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full shadow-md' : ''}
                    ${isTodayDate && hasWorkout ? 'text-slate-900 font-bold' : ''}
                    ${!isTodayDate ? 'text-slate-600' : ''}
                  `}>
                  {format(day, 'd')}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-8 border-t border-slate-100 pt-4">
          <h3 className="text-sm font-semibold text-slate-400 mb-3">本月总结</h3>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-50 rounded-2xl p-4">
                <span className="text-xs text-slate-500 font-medium block">每日目标</span>
                <span className="text-xl font-bold text-slate-900 mt-1 block">
                   {dailyTarget} <span className="text-sm font-normal text-slate-400">分钟</span>
                </span>
             </div>
             <div className="bg-slate-50 rounded-2xl p-4">
                <span className="text-xs text-slate-500 font-medium block">总时长 (分钟)</span>
                <span className="text-xl font-bold text-green-500 mt-1 block">
                   {workouts
                      .filter(w => isSameMonth(new Date(w.date), currentDate))
                      .reduce((acc, curr) => acc + curr.durationMinutes, 0)}
                </span>
             </div>
          </div>
        </div>

      </GlassCard>
    </div>
  );
};