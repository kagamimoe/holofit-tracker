import React, { useMemo } from 'react';
import { Plus, CalendarDays, Activity, Flame } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { HomeViewProps } from '../types';

export const HomeView: React.FC<HomeViewProps> = ({ setViewState, workouts, username }) => {
  
  // Calculate today's stats
  const todayStats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todaysWorkouts = workouts.filter(w => w.date === today);
    const totalMinutes = todaysWorkouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);
    return {
      count: todaysWorkouts.length,
      minutes: totalMinutes
    };
  }, [workouts]);

  return (
    <div className="flex flex-col h-full max-w-md mx-auto w-full p-6 space-y-8">
      
      {/* Header Area */}
      <div className="mt-8 mb-4 flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Activity className="w-5 h-5 text-cyan-600" />
            <span className="text-cyan-600 font-bold tracking-wider text-xs uppercase">HoloFit 健身记录</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            你好，{username}
          </h1>
          <p className="text-slate-500 text-sm mt-2 font-medium">准备好完成今天的目标了吗？</p>
        </div>
      </div>

      {/* Daily Summary Card */}
      <GlassCard className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">今日活动</h2>
            <p className="text-xs text-slate-400 font-medium mt-1">{new Date().toLocaleDateString('zh-CN', { weekday: 'long', month: 'long', day: 'numeric'})}</p>
          </div>
          <div className="p-2 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full shadow-lg shadow-orange-500/20">
            <Flame className="w-5 h-5 text-white" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-extrabold text-slate-900">{todayStats.minutes}</span>
              <span className="text-sm font-semibold text-slate-400">min</span>
            </div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wide mt-1">运动时长</div>
          </div>
          <div>
             <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-extrabold text-slate-900">{todayStats.count}</span>
              <span className="text-sm font-semibold text-slate-400">次</span>
            </div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wide mt-1">运动次数</div>
          </div>
        </div>
      </GlassCard>

      {/* Main Actions */}
      <div className="grid grid-cols-1 gap-4 flex-1">
        <GlassCard 
          hoverEffect={true} 
          onClick={() => setViewState('ADD')}
          className="p-6 flex items-center justify-between min-h-[100px]"
        >
          <div className="flex flex-col items-start space-y-1">
            <span className="p-3 rounded-full bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300">
              <Plus className="w-6 h-6" />
            </span>
            <h3 className="text-lg font-bold text-slate-800 group-hover:translate-x-1 transition-transform pt-2">记录运动</h3>
          </div>
          <div className="absolute right-[-10px] bottom-[-30px] w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-all duration-500"></div>
        </GlassCard>

        <GlassCard 
          hoverEffect={true} 
          onClick={() => setViewState('CALENDAR')}
          className="p-6 flex items-center justify-between min-h-[100px]"
        >
          <div className="flex flex-col items-start space-y-1">
            <span className="p-3 rounded-full bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
              <CalendarDays className="w-6 h-6" />
            </span>
            <h3 className="text-lg font-bold text-slate-800 group-hover:translate-x-1 transition-transform pt-2">月度概览</h3>
          </div>
          <div className="absolute right-[-10px] bottom-[-30px] w-32 h-32 bg-purple-400/10 rounded-full blur-2xl group-hover:bg-purple-400/20 transition-all duration-500"></div>
        </GlassCard>
      </div>
    </div>
  );
};