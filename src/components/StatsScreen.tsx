import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  Flame, 
  Sun, 
  Award, 
  Dumbbell, 
  Send, 
  Sparkles, 
  Clock, 
  User, 
  BarChart3, 
  ArrowLeft,
  ChevronRight,
  LogOut,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { User as UserType, Routine, RoutineHistory } from '../types';

interface StatsScreenProps {
  user: UserType;
  routines: Routine[];
  selectedRoutine: Routine | null;
  history: RoutineHistory[];
  onBackToDashboard: () => void;
  onNavigateToBuilder: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export default function StatsScreen({
  user,
  routines,
  selectedRoutine,
  history,
  onBackToDashboard,
  onNavigateToBuilder,
  onNavigateToProfile,
  onLogout
}: StatsScreenProps) {
  const [coachNotification, setCoachNotification] = useState<string | null>(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    // Trigger bar animations on mount
    const timer = setTimeout(() => setAnimateBars(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const totalXP = (user.streakCount || 0) * 125 + 125;
  const userLevel = Math.floor(totalXP / 100) + 1;

  // Active routine wake up time reference
  const routine = selectedRoutine || routines[0];
  const goalWakeupTime = routine?.wakeUpTime ? `${routine.wakeUpTime} AM` : '6:00 AM';

  // Simulate consistency accuracy
  const consistencyPercentage = user.streakCount > 0 ? Math.min(85 + user.streakCount * 2, 98) : 92;

  // Weekday heights matching the user style heights e.g., 90%, 100%, 70%, 95%, 85%, 40%, 60%
  const dayBars = [
    { label: 'Mon', value: 90, color: 'bg-primary-orange' },
    { label: 'Tue', value: 100, color: 'bg-[#ff5c00]' },
    { label: 'Wed', value: 70, color: 'bg-primary-orange' },
    { label: 'Thu', value: 95, color: 'bg-[#ff5c00]' },
    { label: 'Fri', value: 85, color: 'bg-primary-orange' },
    { label: 'Sat', value: 40, color: 'bg-secondary-teal' },
    { label: 'Sun', value: 60, color: 'bg-secondary-teal' },
  ];

  // Calendar dates matching the original mock style (28, 29, 30 grayed, then days 1-12 active-streak, 13 today's outline)
  // Let's build a real calendar logic or represent the aesthetic block beautifully.
  const calendarDays = [
    { num: 28, inactive: true },
    { num: 29, inactive: true },
    { num: 30, inactive: true },
    { num: 1, streak: true },
    { num: 2, streak: true },
    { num: 3, streak: true },
    { num: 4, streak: true },
    { num: 5, streak: true },
    { num: 6, streak: true },
    { num: 7, streak: true },
    { num: 8, streak: true },
    { num: 9, streak: true },
    { num: 10, streak: true },
    { num: 11, streak: true },
    { num: 12, streak: true },
    { num: 13, today: true },
    { num: 14 },
    { num: 15 },
    { num: 16 },
    { num: 17 },
    { num: 18 },
  ];

  const handleSendCoachUpdate = () => {
    setCoachNotification("Coach Piyush: 'Incredible work on your morning streak! The camera verification proves your discipline. Speed up tomorrow morning! 🔥'");
    setTimeout(() => {
      setCoachNotification(null);
    }, 6000);
  };

  return (
    <div id="stats-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] overflow-y-auto pb-24 text-left">
      
      {/* Top AppBar matching requested OPTIMIZE template */}
      <header className="sticky top-0 w-full z-50 bg-[#101415]/80 backdrop-blur-xl border-b border-white/5 py-3 px-6">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-[#ffb59a] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcGOW2OURkUbF_qZl91btWrRp6chzzIebT-6c6rKaAkIJsDVwepnl-6pCj3gtK_QBT8ivt_wTv3HtXhLTQkd2tRT062iLBmwso-nJAp-Tm2Tw4oyk0o3AcV0H4rMVAkbQmHxIoQ5jsOTcivsr97FU1tF8Fd8-J4kioRJbVofh0HFAQCLFBfM8Qa0oYSDLMjwYL-JoAerNuhTYnXj95ToQ93ba3VFYH3YnjlXbQiKG0tUbu7_i8vDI65Q0tNcy7XmGtTjg-Vcun8PY"
              />
              <span className="absolute -bottom-1 -right-1 bg-[#ffb59a] text-[#101415] text-[9px] font-black px-1.5 rounded-full border border-[#101415] uppercase tracking-tighter">LVL {userLevel}</span>
            </div>
            <h1 className="font-display text-lg font-black text-[#ffb59a] tracking-tight">OPTIMIZE</h1>
          </div>
          
          <button 
            id="stats-logout-btn"
            onClick={onLogout}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
            title="Logout Sequence"
          >
            <LogOut className="w-4 h-4 text-[#ffb59a]" />
          </button>
        </div>
      </header>

      {/* Main Stats container */}
      <div className="px-6 py-5 space-y-6">
        
        {/* Progress Intro Section */}
        <section>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ff5c00]">PERFORMANCE STATS</span>
          <h2 className="text-2xl font-extrabold font-display text-[#ffb59a] tracking-tight mt-1">Your Progress</h2>
          <p className="text-gray-400 text-xs mt-1 leading-relaxed">Disciplined action leads to peak performance.</p>
        </section>

        {/* Dynamic Coach Notification Toast Banner */}
        {coachNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-primary-peach/10 border border-[#ffb59a]/30 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs text-[#ffb59a] relative overflow-hidden shadow-[0_0_15px_rgba(255,181,154,0.1)]"
          >
            <Sparkles className="w-4 h-4 text-[#ff5c00] flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed font-sans font-medium">{coachNotification}</span>
          </motion.div>
        )}

        {/* Wake-up Consistency Area */}
        <section className="bg-[#1d2022]/40 border border-white/5 p-5 rounded-2xl text-left hover:border-white/10 transition-all relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#48f5e2]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide uppercase">Wake-up Consistency</h3>
              <p className="text-gray-400 font-mono text-[10px] uppercase font-bold tracking-wider mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-secondary-teal" /> Goal: {goalWakeupTime}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[#48f5e2] font-black font-display text-xl block">{consistencyPercentage}%</span>
              <p className="text-gray-500 text-[9px] uppercase font-bold tracking-wider">Accuracy Score</p>
            </div>
          </div>

          {/* Graphical Bars */}
          <div className="h-32 flex items-end justify-between gap-1.5 pt-4">
            {dayBars.map((bar, index) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-white/5 rounded-t-lg relative h-[100%] overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: animateBars ? `${bar.value}%` : 0 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 105, delay: index * 0.05 }}
                    className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-300 ${bar.color} group-hover:brightness-125`}
                  />
                </div>
                <span className="font-mono text-[9px] text-gray-500 font-bold uppercase">{bar.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Habit Streaks calendar section */}
        <section className="bg-[#1d2022]/40 border border-white/5 p-5 rounded-2xl text-left hover:border-white/10 transition-all">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">Habit Streaks</h3>
            <div className="flex items-center gap-1 bg-[#ff5c00]/10 border border-[#ff5c00]/15 px-3 py-1 rounded-full">
              <Flame className="w-4 h-4 text-[#ff5c00] animate-pulse" />
              <span className="text-[10px] font-black text-[#ffb59a] uppercase tracking-wide">{user.streakCount} Day Streak</span>
            </div>
          </div>

          {/* Calendar week alignment */}
          <div className="grid grid-cols-7 gap-2 text-center">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={i} className="aspect-square flex items-center justify-center text-[10px] text-gray-500 font-black tracking-normal">
                {day}
              </div>
            ))}

            {/* Simulated monthly days */}
            {calendarDays.map((day, i) => {
              if (day.inactive) {
                return (
                  <div key={i} className="aspect-square flex items-center justify-center text-xs font-bold text-white/25">
                    {day.num}
                  </div>
                );
              }
              if (day.streak) {
                return (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.1 }}
                    className="aspect-square rounded-full bg-[#ff5c00] text-[#101415] flex items-center justify-center text-xs font-black shadow-[0_0_12px_rgba(255,92,0,0.45)]"
                  >
                    {day.num}
                  </motion.div>
                );
              }
              if (day.today) {
                return (
                  <div key={i} className="aspect-square rounded-full border-2 border-[#ffb59a]/70 flex items-center justify-center text-xs font-black text-[#ffb59a] animate-pulse">
                    {day.num}
                  </div>
                );
              }
              return (
                <div key={i} className="aspect-square rounded-full border border-white/5 flex items-center justify-center text-xs text-gray-400 font-bold bg-[#101415]/40 hover:border-white/15 cursor-pointer">
                  {day.num}
                </div>
              );
            })}
          </div>
        </section>

        {/* Badges Carousel Section */}
        <section className="space-y-3">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider pl-1">Unlocked Achievements</h3>
          <div className="flex overflow-x-auto gap-4 pb-2.5 -mx-6 px-6 scrollbar-none">
            
            {/* Badge 1 */}
            <div className="flex-shrink-0 w-36 bg-[#1d2022]/40 border border-white/5 p-4 rounded-2xl text-center space-y-2 group hover:border-[#48f5e2]/30 transition-colors">
              <div className="w-14 h-14 mx-auto bg-[#48f5e2]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-[#48f5e2]/10">
                <Sun className="w-6 h-6 text-[#48f5e2]" />
              </div>
              <p className="font-bold text-xs text-white">Early Bird</p>
              <p className="text-[8.5px] text-gray-400 uppercase tracking-widest font-mono font-bold">30 Days Early</p>
            </div>

            {/* Badge 2 */}
            <div className="flex-shrink-0 w-36 bg-[#1d2022]/40 border border-white/5 p-4 rounded-2xl text-center space-y-2 group hover:border-[#ff5c00]/30 transition-colors">
              <div className="w-14 h-14 mx-auto bg-[#ff5c00]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-[#ff5c00]/10">
                <Award className="w-6 h-6 text-[#ffb59a]" />
              </div>
              <p className="font-bold text-xs text-white">7 Day Warrior</p>
              <p className="text-[8.5px] text-gray-400 uppercase tracking-widest font-mono font-bold">Perfect Week</p>
            </div>

            {/* Badge 3 */}
            <div className="flex-shrink-0 w-36 bg-[#1d2022]/40 border border-white/5 p-4 rounded-2xl text-center space-y-2 group hover:border-violet-500/30 transition-colors">
              <div className="w-14 h-14 mx-auto bg-violet-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-violet-500/10">
                <Dumbbell className="w-5 h-5 text-violet-350 text-violet-400" />
              </div>
              <p className="font-bold text-xs text-white">Fit Champion</p>
              <p className="text-[8.5px] text-gray-400 uppercase tracking-widest font-mono font-bold">Morning Pump</p>
            </div>

          </div>
        </section>

        {/* Accountability Coach Card matching layout from requested UI */}
        <section className="bg-[#1d2022]/40 border border-white/5 border-l-4 border-l-[#ff5c00] p-4.5 rounded-2xl text-left hover:border-white/10 transition-all">
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <img 
                alt="Accountability Coach" 
                className="w-16 h-16 rounded-2xl object-cover border border-white/5" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPmW6vOZ3pMiBEQDOJdL03O0jJfo5kT27P5SQwWzr8h-EwnmAcZdIQkDkDyZVYP6F4QxE4JGj0lPkcRUM6XXNoeXQYW18h6ukO9QV8o6Hw-fwI5flBry9ERVS459VuFOhuTB8Ha1cn9Wb_FHkV-dFaijFXtAd0yCUNUmL-T6HqIdBKEDqebosl_gK1R3EyBMvklTTEDkbXmiXbVyYuo7bfA0eIqoykbEixq9hujCDPV8U65M97FHZPyizsZzxOHNVVd8n5acSPLVw"
              />
              <div className="absolute -top-1.5 -right-1.5 bg-[#48f5e2] text-[#00201d] px-1.5 py-0.5 rounded-md text-[8.5px] font-black uppercase tracking-wider border border-[#101415]">COACH</div>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Accountability</h3>
              <p className="text-gray-300 text-xs mt-1 leading-relaxed">
                Piyush is watching your progress. <span className="text-[#ffb59a] font-extrabold font-mono text-[11px]">"Keep that streak alive!"</span>
              </p>
              <div className="mt-3">
                <button 
                  onClick={handleSendCoachUpdate}
                  className="text-secondary-teal text-[11px] font-extrabold hover:underline uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  Send Update <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Styled Bottom Navigation Bar after Stitch */}
      <nav className="border-t border-white/5 bg-[#101415]/90 backdrop-blur-md flex justify-around items-center py-2.5 px-4 absolute bottom-0 left-0 w-full z-40">
        <button 
          onClick={onBackToDashboard}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Dash</span>
        </button>
        <button 
          onClick={onNavigateToBuilder} 
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <Dumbbell className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Routines</span>
        </button>
        <button className="flex flex-col items-center justify-center text-primary-peach rounded-xl px-4 py-1 transition-all">
          <BarChart3 className="w-4 h-4 text-primary-peach" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Stats</span>
        </button>
        <button 
          onClick={onNavigateToProfile}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <User className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Profile</span>
        </button>
      </nav>
    </div>
  );
}
