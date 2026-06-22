import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Flame, Sparkles, ArrowRight, Quote, Clock, CheckCircle } from 'lucide-react';

interface CompletionScreenProps {
  totalTimeMinutes: number;
  tasksCompleted: number;
  currentStreak: number;
  onDone: () => void;
}

export default function CompletionScreen({
  totalTimeMinutes,
  tasksCompleted,
  currentStreak,
  onDone
}: CompletionScreenProps) {
  // Let's dynamically calculate XP gathered: e.g., 100 XP per completed goal plus extra streak multiplier bonus
  const xpEarned = tasksCompleted * 100 + (currentStreak * 10);

  return (
    <div id="routine-completed-screen" className="relative flex flex-col min-h-full bg-[#101415] text-[#e0e3e5] pt-8 pb-12 px-6 overflow-y-auto w-full select-none text-left">
      
      {/* Decorative Blur Bubble */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5c00]/5 blur-3xl rounded-full pointer-events-none translate-x-1/4 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#48f5e2]/5 blur-3xl rounded-full pointer-events-none -translate-x-1/4 translate-y-1/4"></div>

      {/* Top Branding Header */}
      <header className="relative z-10 flex justify-center items-center py-4 w-full">
        <h1 className="font-display text-2xl font-black text-[#ffb59a] tracking-tight opacity-90">OPTIMIZE</h1>
      </header>

      {/* Main Success Content Canvas */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full space-y-6 pt-4">
        
        {/* Animated Floating Achievement Icon */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative"
        >
          <div className="w-28 h-28 rounded-full bg-[#ff5c00] flex items-center justify-center border-4 border-[#ffb59a]/20 shadow-[0_0_35px_rgba(255,92,0,0.35)]">
            <Award className="w-14 h-14 text-white" />
          </div>
          {/* Sparkles micro decorative badge */}
          <span className="absolute -top-1 -right-1 bg-[#48f5e2] text-[#101415] p-1.5 rounded-full shadow-[0_0_10px_rgba(72,245,226,0.4)]">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
        </motion.div>

        {/* Success Title */}
        <div className="text-center space-y-2">
          <h2 className="font-display text-xl font-black text-white uppercase tracking-wider">
            Routine Complete!
          </h2>
          <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
            You’ve mastered your morning. The day is yours to command.
          </p>
        </div>

        {/* Bento Stats Grid */}
        <div className="grid grid-cols-2 gap-3.5 w-full">
          {/* XP Earned box */}
          <div className="bg-[#1d2022]/40 backdrop-blur-md border border-white/5 p-4.5 rounded-xl flex flex-col items-center justify-center text-center hover:border-[#ffb59a]/20 transition-all">
            <span className="text-[9px] font-black text-[#ffb59a] uppercase tracking-wider mb-1 font-mono">XP Earned</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-white font-mono">+{xpEarned}</span>
              <Sparkles className="w-4 h-4 text-[#ffb59a]" />
            </div>
          </div>

          {/* Daily Streak Bonus box */}
          <div className="bg-[#1d2022]/40 backdrop-blur-md border border-[#ff5c00]/25 p-4.5 rounded-xl flex flex-col items-center justify-center text-center shadow-[0_0_12px_rgba(255,92,0,0.06)] hover:border-[#ff5c00]/40 transition-all">
            <span className="text-[9px] font-black text-[#48f5e2] uppercase tracking-wider mb-1 font-mono">Daily Streak</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-white font-mono">{currentStreak}</span>
              <Flame className="w-4 h-4 text-[#ff5c00] animate-pulse" />
            </div>
          </div>
        </div>

        {/* Detailed tasks proof note card */}
        <div className="w-full bg-[#1d2022]/20 border border-white/5 py-3 px-4.5 rounded-xl flex items-center justify-between text-[11px] text-gray-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-3.5 h-3.5 text-[#48f5e2]" />
            <span>Success: <b>{tasksCompleted} Sequential Goal{tasksCompleted !== 1 ? 's' : ''}</b> verified</span>
          </div>
          <span className="font-mono text-[10px] text-gray-500 font-bold">{totalTimeMinutes}m total</span>
        </div>

        {/* Elegant Quote Section */}
        <div className="bg-[#1d2022]/40 border border-[#ffb59a]/10 p-5 rounded-2xl w-full relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#ff5c00]"></div>
          <Quote className="text-[#ffb59a]/5 absolute -top-1 -right-2 w-20 h-20 opacity-30 transform rotate-12 pointer-events-none" />
          
          <p className="text-sm font-semibold text-white italic leading-relaxed relative z-10 font-sans">
            "Discipline is the bridge between goals and accomplishment."
          </p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 px-1">— Jim Rohn</p>
        </div>

        {/* Action Button Return CTA */}
        <div className="w-full pt-2">
          <button
            id="complete-done-btn"
            onClick={onDone}
            className="w-full bg-[#ff5c00] hover:bg-[#ffb59a] text-[#101415] h-14 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,92,0,0.3)] cursor-pointer"
          >
            Return to Dash
            <ArrowRight className="w-4 h-4 text-[#101415]" />
          </button>
        </div>

      </main>
      
    </div>
  );
}

