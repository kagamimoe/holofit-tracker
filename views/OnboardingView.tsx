import React, { useState } from 'react';
import { Sparkles, ArrowRight, Timer } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

interface OnboardingViewProps {
  onComplete: (name: string, target: number) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('60');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && target) {
      onComplete(name.trim(), parseInt(target) || 60);
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-6 w-full max-w-md mx-auto">
      <div className="mb-8 text-center animate-[fadeIn_0.8s_ease-out]">
        <div className="inline-flex p-4 bg-cyan-100/50 rounded-full mb-6 shadow-[0_0_40px_rgba(34,211,238,0.3)]">
          <Sparkles className="w-10 h-10 text-cyan-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">欢迎来到 HoloFit</h1>
        <p className="text-slate-500">开启你的全息健身之旅</p>
      </div>

      <GlassCard className="w-full p-8 animate-[slideIn_0.5s_ease-out_0.2s_both]">
        <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-500 mb-3 ml-1">
              怎么称呼你？
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入你的昵称"
              autoFocus
              className="w-full bg-slate-50/50 border-2 border-slate-100 rounded-2xl py-4 px-4 text-xl font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:border-cyan-400 focus:bg-white transition-all text-center"
            />
          </div>

          {/* Target Input */}
          <div>
             <div className="flex items-center space-x-2 mb-3 ml-1">
                <label className="block text-sm font-semibold text-slate-500">
                  每日目标 (分钟)
                </label>
             </div>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="1440"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full bg-slate-50/50 border-2 border-slate-100 rounded-2xl py-4 px-4 text-xl font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:border-cyan-400 focus:bg-white transition-all text-center"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <Timer className="w-5 h-5" />
              </div>
            </div>
            <p className="text-center text-xs text-slate-400 mt-2">推荐每日保持 60 分钟有氧活动</p>
          </div>

          <button
            type="submit"
            disabled={!name.trim() || !target}
            className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg shadow-lg shadow-slate-300 hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 transition-all duration-300 flex items-center justify-center space-x-2 group"
          >
            <span>开始记录</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </GlassCard>
    </div>
  );
};