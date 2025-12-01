import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Timer, 
  Calendar, 
  Footprints, 
  Bike, 
  Dumbbell, 
  Waves, 
  Flame, 
  Flower, 
  MoreHorizontal, 
  Zap 
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { ViewState, WorkoutRecord, WorkoutType } from '../types';

interface AddWorkoutViewProps {
  setViewState: (view: ViewState) => void;
  onAddWorkout: (workout: Omit<WorkoutRecord, 'id' | 'timestamp'>) => void;
}

export const AddWorkoutView: React.FC<AddWorkoutViewProps> = ({ setViewState, onAddWorkout }) => {
  const [type, setType] = useState<WorkoutType>(WorkoutType.RUNNING);
  const [duration, setDuration] = useState<string>('30');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddWorkout({
      type,
      durationMinutes: parseInt(duration) || 0,
      date,
    });
    setViewState('HOME');
  };

  const getIconForType = (t: WorkoutType) => {
    switch (t) {
      case WorkoutType.RUNNING: return <Zap className="w-6 h-6" />;
      case WorkoutType.WALKING: return <Footprints className="w-6 h-6" />;
      case WorkoutType.CYCLING: return <Bike className="w-6 h-6" />;
      case WorkoutType.YOGA: return <Flower className="w-6 h-6" />;
      case WorkoutType.HIIT: return <Flame className="w-6 h-6" />;
      case WorkoutType.STRENGTH: return <Dumbbell className="w-6 h-6" />;
      case WorkoutType.SWIMMING: return <Waves className="w-6 h-6" />;
      default: return <MoreHorizontal className="w-6 h-6" />;
    }
  };

  return (
    <div className="flex flex-col h-full max-w-md mx-auto w-full p-6">
      
      {/* Header */}
      <div className="flex items-center mb-6 shrink-0">
        <button 
          onClick={() => setViewState('HOME')}
          className="p-2 rounded-full bg-white hover:bg-white/80 shadow-sm border border-slate-100 transition-colors mr-4 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-slate-900">新增运动</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
        
        {/* Type Selection - Compact Grid */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-500 mb-3 ml-1">
            选择类型
          </label>
          <GlassCard className="p-3">
            <div className="grid grid-cols-4 gap-2">
              {(Object.values(WorkoutType) as WorkoutType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`
                    relative py-3 px-1 rounded-xl text-[10px] font-semibold transition-all duration-200 flex flex-col items-center justify-center gap-2 aspect-square
                    ${type === t 
                      ? 'bg-slate-800 text-white shadow-lg shadow-slate-800/20 scale-105 z-10' 
                      : 'bg-slate-50/50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}
                  `}
                >
                  <div className={`${type === t ? 'text-cyan-400' : 'text-current'}`}>
                    {getIconForType(t)}
                  </div>
                  <span className="truncate w-full text-center">{t}</span>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Duration & Date - Side by Side */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {/* Duration Input */}
          <GlassCard className="p-4 flex flex-col justify-between">
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-1.5 bg-pink-100 rounded-lg text-pink-600">
                <Timer className="w-4 h-4" />
              </div>
              <label className="text-xs font-semibold text-slate-400">时长(分)</label>
            </div>
            <div className="relative">
               <input 
                type="number" 
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-transparent border-none p-0 text-3xl font-bold text-slate-900 focus:outline-none focus:ring-0 placeholder-slate-300"
              />
            </div>
          </GlassCard>

          {/* Date Input */}
          <GlassCard className="p-4 flex flex-col justify-between">
            <div className="flex items-center space-x-2 mb-2">
               <div className="p-1.5 bg-purple-100 rounded-lg text-purple-600">
                <Calendar className="w-4 h-4" />
              </div>
              <label className="text-xs font-semibold text-slate-400">日期</label>
            </div>
            <div className="relative">
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent border-none p-0 text-lg font-semibold text-slate-900 focus:outline-none focus:ring-0 [color-scheme:light] -ml-1"
              />
            </div>
          </GlassCard>
        </div>

        {/* Submit Button - Pushed to bottom */}
        <div className="mt-auto">
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg shadow-lg shadow-slate-300 hover:shadow-xl hover:scale-[1.01] hover:bg-slate-800 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>保存记录</span>
          </button>
        </div>

      </form>
    </div>
  );
};