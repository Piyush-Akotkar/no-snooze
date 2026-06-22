import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Edit2, 
  Flame, 
  Bell, 
  CheckCircle, 
  ChevronRight, 
  LogOut, 
  Clock, 
  HelpCircle,
  PlusCircle,
  Calendar,
  Sparkles,
  Award,
  BarChart3,
  User
} from 'lucide-react';
import { User as UserType, Routine, RoutineHistory } from '../types';
import AnimatedIcon, { getIconTypeForTaskName } from './AnimatedIcon';

interface DashboardScreenProps {
  user: UserType;
  routines: Routine[];
  selectedRoutine: Routine | null;
  onSelectRoutine: (id: string) => void;
  onStartRoutine: () => void;
  onEditRoutine: () => void;
  onLogout: () => void;
  onRefreshData: () => void;
  onViewStats: () => void;
  onViewProfile: () => void;
}

export default function DashboardScreen({
  user,
  routines,
  selectedRoutine,
  onSelectRoutine,
  onStartRoutine,
  onEditRoutine,
  onLogout,
  onRefreshData,
  onViewStats,
  onViewProfile
}: DashboardScreenProps) {
  const [nextAlarmDate, setNextAlarmDate] = useState<string>('');
  const [timeUntilAlarm, setTimeUntilAlarm] = useState<string>('');
  const [todayCompleted, setTodayCompleted] = useState<boolean>(false);

  // Re-calculate the next trigger date based on time string e.g., "06:00" or "06:00 AM"
  useEffect(() => {
    if (!selectedRoutine) return;

    const calculateAlarm = () => {
      const timeStr = selectedRoutine.wakeUpTime || "06:00";
      let hours = 6;
      let minutes = 0;

      if (timeStr && typeof timeStr === 'string' && timeStr.includes(':')) {
        const parts = timeStr.split(':');
        hours = parseInt(parts[0], 10) || 6;
        const minutesPart = parts[1] || '00';
        
        // Handle AM/PM if present
        if (minutesPart.toLowerCase().includes('pm') && hours < 12) {
          hours += 12;
        } else if (minutesPart.toLowerCase().includes('am') && hours === 12) {
          hours = 0;
        }
        
        minutes = parseInt(minutesPart.replace(/[a-zA-Z\s]/g, ''), 10) || 0;
      }

      const now = new Date();
      const alarmDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);

      if (alarmDate.getTime() <= now.getTime()) {
        alarmDate.setDate(alarmDate.getDate() + 1);
      }

      setNextAlarmDate(alarmDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));

      // Time offset countdown bounds
      const diffMs = alarmDate.getTime() - now.getTime();
      const totalSeconds = Math.floor(diffMs / 1000);
      const diffHours = Math.floor(totalSeconds / 3600);
      const diffMins = Math.floor((totalSeconds % 3600) / 60);

      if (diffHours === 0) {
        setTimeUntilAlarm(`in ${diffMins} min${diffMins !== 1 ? 's' : ''}`);
      } else {
        setTimeUntilAlarm(`in ${diffHours} hr${diffHours !== 1 ? 's' : ''} ${diffMins} min${diffMins !== 1 ? 's' : ''}`);
      }
    };

    calculateAlarm();
    const interval = setInterval(calculateAlarm, 30000);
    return () => clearInterval(interval);
  }, [selectedRoutine]);

  // Read logging history cards
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const finishedToday = routines.some(r => {
      const key = `routine_history_${r._id}_${todayStr}`;
      return localStorage.getItem(key) === 'completed';
    });
    setTodayCompleted(finishedToday);
  }, [selectedRoutine, routines]);

  const routine = selectedRoutine || routines[0];
  const totalRoutineDuration = routine?.tasks.reduce((sum, t) => sum + t.duration, 0) || 0;

  // Streak badge status
  const getStreakLabel = () => {
    const sc = user.streakCount || 0;
    if (sc >= 30) return { text: "30-Day Master", classes: "bg-amber-100 text-amber-800 border-amber-200" };
    if (sc >= 7) return { text: "7-Day Warrior", classes: "bg-[#9e682e]/10 text-[#9e682e] border-[#9e682e]/20" };
    return { text: "Routine Seeker", classes: "bg-orange-50 text-orange-650 border border-orange-100" };
  };

  const streakBadge = getStreakLabel();

  // Dynamic aesthetic accent theme mapping for each category!
  const getRoutineThemeConfig = (type: string) => {
    switch (type) {
      case 'morning':
        return {
          tabEmoji: "🌅",
          accentColor: "#9e682e", // Amber Clay
          bannerBg: "bg-amber-500",
          cardAccent: "hover:border-amber-200",
          lightAccentBg: "bg-amber-50",
          textColor: "text-amber-800"
        };
      case 'gym':
        return {
          tabEmoji: "🏋️",
          accentColor: "#10b981", // Emerald
          bannerBg: "bg-emerald-600",
          cardAccent: "hover:border-emerald-200",
          lightAccentBg: "bg-emerald-50",
          textColor: "text-emerald-800"
        };
      case 'music':
        return {
          tabEmoji: "🎸",
          accentColor: "#f43f5e", // Rose Pink
          bannerBg: "bg-rose-500",
          cardAccent: "hover:border-rose-200",
          lightAccentBg: "bg-rose-50",
          textColor: "text-rose-800"
        };
      case 'work':
        return {
          tabEmoji: "💼",
          accentColor: "#6366f1", // Indigo
          bannerBg: "bg-indigo-600",
          cardAccent: "hover:border-indigo-200",
          lightAccentBg: "bg-indigo-50",
          textColor: "text-indigo-800"
        };
      default:
        return {
          tabEmoji: "✨",
          accentColor: "#9e682e",
          bannerBg: "bg-[#9e682e]",
          cardAccent: "hover:border-amber-200",
          lightAccentBg: "bg-amber-50",
          textColor: "text-amber-800"
        };
    }
  };

  const themeConfig = getRoutineThemeConfig(routine?.type || 'morning');

  return (
    <div id="dashboard-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] overflow-y-auto">
      {/* Top App Bar Header styled after Stitch */}
      <header className="px-6 pt-6 pb-2.5 flex justify-between items-center bg-[#101415]/90 backdrop-blur-xl sticky top-0 z-40 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#ab897d]/35 shadow-sm">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQUhHFOaSlhN9qJntSCdvun0XcHun1QNZr5k7Jl2gS5sT8msNQpr3ogwlc54zU7FDS2cSgFZ6DpDOui7sS_OUKLcn2tugopL4rqlqBYn5xy__S7Rc3nmDs4zxGrY480T8gNvGWQiaa-MNqw4dfZoxpmqZwMufQc-K0PqSh82Qe7u4Dd9n0MtHQcv_Bkfbac4BuzAALzPEqvJPfpQ1prY-0ZINBJNS4txzLJedPKEp634wna88xnlPNB0ugfJPYNCFFqhX9RLaY5XQ"
            />
            <div className="absolute bottom-0 right-0 bg-primary-orange text-white text-[8px] font-black px-1 rounded-sm">15</div>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display text-xs font-extrabold text-primary-peach tracking-wide uppercase">RISE, {user.name}!</span>
            <span className="text-[9px] font-bold text-secondary-teal uppercase tracking-widest mt-0.5">DISCIPLINED</span>
          </div>
        </div>
        <button 
          id="logout-btn" 
          onClick={onLogout} 
          className="w-9 h-9 bg-[#323537]/35 hover:bg-[#323537]/75 border border-white/5 flex items-center justify-center text-[#e0e3e5] hover:text-white rounded-xl transition-all cursor-pointer"
          title="Logout Sequence"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Main content scroll area with Stitch glass bento styling */}
      <div className="flex-1 px-6 pt-5 pb-8 space-y-5">
        
        {/* Streak & XP Section */}
        <section className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            <div className="relative mb-1">
              <Flame className="w-8 h-8 text-primary-orange flame-glow" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{user.streakCount} Days</h2>
            <p className="font-sans text-[9px] font-bold text-dark-text-variant uppercase tracking-widest mt-1">Current Streak</p>
          </div>
          <div className="glass-card rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            <div className="mb-1">
              <Sparkles className="w-8 h-8 text-secondary-teal" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{user.streakCount * 125 || 125}</h2>
            <p className="font-sans text-[9px] font-bold text-dark-text-variant uppercase tracking-widest mt-1">Total XP</p>
          </div>
        </section>

        {/* Next Alarm Card banner Section */}
        <section>
          <div className="glass-card rounded-2xl p-5 relative overflow-hidden group">
            <div className="absolute top-4 right-4 z-10">
              <button 
                id="edit-routine-btn" 
                onClick={onEditRoutine} 
                className="bg-[#323537]/40 hover:bg-[#323537]/70 p-2.5 rounded-xl border border-white/5 transition-all text-white cursor-pointer active:scale-95"
                title="Customize Schedule"
              >
                <Edit2 className="w-3.5 h-3.5 text-primary-peach" />
              </button>
            </div>
            <div className="flex flex-col gap-1 text-left">
              <p className="font-sans text-[10px] font-extrabold text-[#48f5e2] uppercase tracking-[0.27em]">Next Alarm</p>
              <h1 className="font-display text-4xl font-extrabold text-white mt-1.5 flex items-baseline gap-1">
                {routine?.wakeUpTime || '06:00'} 
                <span className="text-sm font-medium uppercase tracking-widest opacity-80">
                  { (routine?.wakeUpTime || '').toLowerCase().includes('pm') ? 'PM' : 'AM' }
                </span>
              </h1>
              <p className="font-sans text-xs font-semibold text-dark-text-variant mt-1.5">{routine?.name || 'My Routine'}</p>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex-1 h-2 bg-[#101415]/60 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-primary-orange rounded-full shadow-[0_0_8px_#ff5c00]" style={{ width: '38%' }}></div>
              </div>
              <span className="font-sans text-[9px] font-bold text-[#e0e3e5] bg-[#323537]/70 border border-white/5 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                {timeUntilAlarm || 'Calculating...'}
              </span>
            </div>
          </div>
        </section>

        {/* Start Launcher button Core Control */}
        <section>
          {todayCompleted ? (
            <div id="today-completed-alert" className="glass-card border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3.5 text-emerald-400 text-left">
              <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide">Flow completed today!</p>
                <p className="text-[10px] text-emerald-300 mt-0.5 leading-relaxed">
                  All morning proof targets verified on camera today. Good job!
                </p>
              </div>
            </div>
          ) : (
            <button
              id="start-routine-btn"
              onClick={onStartRoutine}
              className="w-full text-white font-bold p-5 rounded-2xl transition-all active:scale-98 flex items-center justify-between gap-4 cursor-pointer relative overflow-hidden group border border-white/15"
              style={{
                background: 'linear-gradient(135deg, #ff5c00 0%, #ff833e 100%)',
                boxShadow: '0 4px 20px rgba(255, 92, 0, 0.4)'
              }}
            >
              <div className="text-left z-10">
                <span className="text-[9px] uppercase tracking-widest font-black text-white/80 block font-mono">
                  PROVER LAUNCHER
                </span>
                <p className="text-lg font-black font-display mt-0.5">
                  Launch {routine?.name || 'Routine'}
                </p>
                <p className="text-xs text-white/85 font-normal mt-1 font-sans">
                  {routine?.tasks?.length || 0} tasks • {totalRoutineDuration} mins sequence
                </p>
              </div>
              <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center z-10 backdrop-blur-md">
                <Play className="w-5 h-5 text-white fill-current animate-pulse" />
              </div>
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out"></div>
            </button>
          )}
        </section>

        {/* Select Active Routines Tabs */}
        <section className="space-y-2">
          <div className="flex justify-between items-center px-0.5">
            <h3 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">My Active Sequences</h3>
            <span className="text-[9px] text-[#48f5e2] uppercase tracking-widest font-bold font-mono">Active Selector</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
            {routines.map((r) => {
              const isSelected = r._id === routine?._id;
              const rc = getRoutineThemeConfig(r.type);
              return (
                <button
                  key={r._id}
                  onClick={() => onSelectRoutine(r._id)}
                  className={`py-2 px-3.5 rounded-xl border text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    isSelected
                      ? "bg-primary-peach border-primary-peach text-[#101415] shadow-[0_0_12px_rgba(255,181,154,0.3)]"
                      : "bg-[#323537]/35 border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-[13px]">{rc.tabEmoji}</span>
                  <span>{r.name || 'Routine'}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Upcoming Tasks timeline lists styled as Stitch glass-cards */}
        <section id="sequence-preview" className="space-y-3.5">
          <div className="flex justify-between items-center px-0.5">
            <h3 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">Routine Track ({routine?.tasks?.length || 0} stages)</h3>
            <span className="text-[8.5px] font-mono font-bold text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Verification Requested
            </span>
          </div>
          
          <div className="space-y-3 text-left">
            {routine?.tasks?.map((taskItem, idx) => {
              const itemIcon = taskItem.icon || getIconTypeForTaskName(taskItem.name);
              const isFirst = idx === 0;
              return (
                <div 
                  key={taskItem.id}
                  className={`glass-card rounded-2xl p-4 flex items-center justify-between group transition-all duration-300 ${
                    isFirst ? "active-task-glow border-[#ffb59a]/40 scale-[1.015]" : "hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isFirst ? "bg-primary-orange/20 text-[#ffb59a]" : "bg-[#323537]/50 text-gray-400 group-hover:text-white"
                    }`}>
                      <AnimatedIcon iconType={itemIcon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-sans text-xs font-bold text-white group-hover:text-primary-peach transition-colors truncate">{taskItem.name}</h4>
                      <p className="font-mono text-[9px] text-dark-text-variant mt-0.5 truncate uppercase tracking-widest">
                        Target: <span className="text-[#48f5e2] font-semibold">{taskItem.targetDescription || taskItem.name}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <span className="text-[10px] font-mono font-bold text-gray-400 bg-white/5 py-1 px-2 rounded-lg">
                      {taskItem.duration} min
                    </span>
                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                      isFirst ? "border-primary-peach bg-primary-peach/10" : "border-white/10 group-hover:border-primary-peach/30"
                    }`}>
                      <div className={`w-2.5 h-2.5 rounded-full ${isFirst ? 'bg-primary-peach animate-pulse' : 'bg-transparent'}`}></div>
                    </div>
                  </div>
                </div>
              );
            })}

            {(!routine?.tasks || routine.tasks.length === 0) && (
              <div className="text-center py-8 text-gray-400 text-xs italic glass-card rounded-2xl border border-dashed border-white/10">
                Sequence empty. Click customize above to insert physical verification triggers!
              </div>
            )}
          </div>
        </section>

        {/* Compact Developer Simulator controls styled inside glass-panel */}
        <section className="pt-2">
          <div className="flex items-center justify-between bg-[#323537]/25 p-3 rounded-2xl border border-white/5 shadow-2xs text-[10px] text-gray-400">
            <span className="font-bold flex items-center gap-1.5 text-primary-peach">
              <Sparkles className="w-3.5 h-3.5 text-primary-orange" /> Test Session
            </span>
            <div className="flex gap-2">
              <button
                id="trigger-alarm-test"
                onClick={onStartRoutine}
                className="bg-primary-peach hover:bg-primary-peach/90 text-dark-surface font-extrabold py-1.5 px-3 rounded-xl transition-all text-[9.5px] cursor-pointer"
              >
                Simulate Flow
              </button>
              <button
                 id="sim-clear-history"
                 onClick={() => {
                   const todayStr = new Date().toISOString().split('T')[0];
                   routines.forEach(r => {
                     localStorage.removeItem(`routine_history_${r._id}_${todayStr}`);
                   });
                   onRefreshData();
                   alert("Dashboard active status reset successfully.");
                   window.location.reload();
                 }}
                 className="bg-white/10 hover:bg-white/15 text-white/95 font-semibold py-1.5 px-3 rounded-xl transition-all text-[9.5px] cursor-pointer"
              >
                Reset State
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Styled Bottom Navigation Bar after Stitch */}
      <nav className="border-t border-white/5 bg-[#101415]/90 backdrop-blur-md flex justify-around items-center py-2.5 px-4 sticky bottom-0 z-40">
        <button className="flex flex-col items-center justify-center text-primary-peach rounded-xl px-4 py-1 transition-all">
          <Sparkles className="w-4 h-4 text-primary-peach" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Dash</span>
        </button>
        <button 
          onClick={onEditRoutine} 
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <Edit2 className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Routines</span>
        </button>
        <button 
          onClick={onViewStats} 
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <BarChart3 className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Stats</span>
        </button>
        <button 
          onClick={onViewProfile} 
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <User className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Profile</span>
        </button>
      </nav>
    </div>
  );
}
