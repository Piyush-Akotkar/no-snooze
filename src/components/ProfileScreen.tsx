import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Flame, 
  Sun, 
  Award, 
  Dumbbell, 
  LogOut, 
  Sparkles, 
  BarChart3, 
  User, 
  Moon, 
  UserPlus, 
  Users, 
  ChevronRight, 
  Bell, 
  Lock, 
  ShieldAlert,
  Sliders,
  Check,
  UserCheck
} from 'lucide-react';
import { User as UserType, Routine } from '../types';

interface ProfileScreenProps {
  user: UserType;
  routines: Routine[];
  onBackToDashboard: () => void;
  onNavigateToBuilder: () => void;
  onNavigateToStats: () => void;
  onLogout: () => void;
  onUpdateUser?: (updated: UserType) => void;
}

export default function ProfileScreen({
  user,
  routines,
  onBackToDashboard,
  onNavigateToBuilder,
  onNavigateToStats,
  onLogout,
  onUpdateUser
}: ProfileScreenProps) {
  const [showEditNameModal, setShowEditNameModal] = useState(false);
  const [showMessage, setShowMessage] = useState<string | null>(null);
  const [partnerAdded, setPartnerAdded] = useState(false);
  const [nicknameInput, setNicknameInput] = useState(user.name || 'Alex Mercer');
  const [notificationStatus, setNotificationStatus] = useState(true);

  // Stats calculation
  const totalXP = (user.streakCount || 0) * 125 + 125;
  const userLevel = Math.floor(totalXP / 100) + 1;
  const xpInCurrentLevel = totalXP % 100;
  const xpNeededForNextLevel = 100 - xpInCurrentLevel;
  const levelProgressPercent = xpInCurrentLevel;

  const handleSaveName = () => {
    if (onUpdateUser) {
      onUpdateUser({
        ...user,
        name: nicknameInput
      });
    }
    setShowEditNameModal(false);
    triggerAlert("Display name updated successfully! Level maintained.");
  };

  const triggerAlert = (text: string) => {
    setShowMessage(text);
    setTimeout(() => {
      setShowMessage(null);
    }, 4500);
  };

  const handleAddPartner = () => {
    if (partnerAdded) {
      triggerAlert("Accountability sync is already active. Current peer check-in verified!");
    } else {
      setPartnerAdded(true);
      triggerAlert("Accountability code generated! Syncing with partner...");
    }
  };

  return (
    <div id="profile-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] overflow-y-auto pb-24 text-left">
      
      {/* TopAppBar */}
      <nav className="sticky top-0 bg-[#101415]/80 backdrop-blur-xl z-50 flex justify-between items-center py-3 px-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setShowEditNameModal(true)}
            className="w-10 h-10 rounded-full border-2 border-[#ffb59a] overflow-hidden relative group cursor-pointer active:scale-95 duration-100"
          >
            <img 
              alt="Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv8pWfxcm4l5gKgQvftkGc7Hlxc5gYHm4a_t6_YVV9KtFNS_smQrEpbNIWsfwaYF0OWPjw628WV2AZY8ppyE7pIVDohSxvfHIA9EpXOk1qW0wawzojNx-NwUFMzMrPEwNKy82WDdaVFzM0wwrHF9zuOjGQRNwV7dq6gxYjvlycY0ww8grLVIYgIHPUgWnnEdzhXFLMmvMKMkB9TRA_5nurZNNebhuj0kgeuZFb2CpzkstJkBSUAY4CFNU8y-A8TmhP-Qah4re-vqg"
            />
            <div className="absolute bottom-0 right-0 bg-[#ff5c00] text-white text-[9px] font-extrabold px-1 rounded-sm">
              {userLevel}
            </div>
          </div>
          <h1 className="font-display text-lg font-black text-[#ffb59a] tracking-tight">OPTIMIZE</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowEditNameModal(true)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5 active:scale-95 duration-100"
          >
            <Settings className="w-4 h-4 text-gray-400 hover:text-[#ffb59a]" />
          </button>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="px-6 py-5 space-y-6 max-w-2xl mx-auto w-full">
        
        {/* Dynamic Coach Alert Toast */}
        <AnimatePresence>
          {showMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-[#1d2022] border-l-4 border-l-[#ffb59a] border border-white/5 p-3 rounded-xl flex items-center gap-3 shadow-[0_0_15px_rgba(255,181,154,0.08)]"
            >
              <Sparkles className="w-4 h-4 text-[#ffb59a] flex-shrink-0 animate-pulse" />
              <p className="text-[11px] font-semibold text-gray-200">{showMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Profile Section */}
        <header className="space-y-4 text-center py-2 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#ff5c00]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="inline-flex flex-col items-center cursor-pointer" onClick={() => setShowEditNameModal(true)}>
            <h2 className="text-2xl font-black text-white font-display tracking-tight hover:text-[#ffb59a] transition-colors">
              {user.name || 'Alex Mercer'}
            </h2>
            <p className="text-[10px] font-black text-[#ffb59a] uppercase tracking-[0.25em] mt-1.5 flex items-center gap-1.5 bg-[#ff5c00]/5 border border-[#ff5c00]/15 px-3 py-1 rounded-full">
              Level {userLevel} Disciplined
            </p>
          </div>

          {/* Bento Stats Grid */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-[#1d2022]/45 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center space-y-1.5 border border-white/5 hover:border-white/10 transition-all">
              <span className="w-10 h-10 rounded-xl bg-[#ffb59a]/10 flex items-center justify-center mb-1.5">
                <Sparkles className="w-5 h-5 text-[#ffb59a]" />
              </span>
              <span className="text-xl font-black text-white font-display">{totalXP.toLocaleString()}</span>
              <span className="text-[9px] font-black tracking-widest text-gray-500 uppercase font-mono">Total XP</span>
            </div>
            
            <div className="bg-[#1d2022]/45 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center space-y-1.5 border border-[#ff5c00]/20 hover:border-[#ff5c00]/40 transition-all shadow-[0_0_15px_rgba(255,92,0,0.1)]">
              <span className="w-10 h-10 rounded-xl bg-[#ff5c00]/10 flex items-center justify-center mb-1.5">
                <Flame className="w-5 h-5 text-[#ff5c00] animate-pulse" />
              </span>
              <span className="text-xl font-black text-white font-display">{user.streakCount || 0} Days</span>
              <span className="text-[9px] font-black tracking-widest text-gray-500 uppercase font-mono">Current Streak</span>
            </div>
          </div>
        </header>

        {/* Progress Slider Section */}
        <section className="space-y-2">
          <div className="flex justify-between items-end px-1">
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Level Progress</h3>
            <span className="text-[10px] font-black text-[#ffb59a] font-mono">{xpNeededForNextLevel} XP to Level {userLevel + 1}</span>
          </div>
          <div className="w-full h-3 bg-[#1d2022]/60 rounded-full overflow-hidden border border-white/5 p-0.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${levelProgressPercent}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#ff5c00] to-[#ffb59a] rounded-full shadow-[0_0_12px_rgba(255,92,0,0.4)]"
            />
          </div>
        </section>

        {/* Badges Earned Achievements Section */}
        <section className="space-y-3.5">
          <h3 className="text-xs font-black text-white uppercase tracking-wider pl-1">Achievements</h3>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-none">
            
            {/* Badge 1 */}
            <div className={`flex-shrink-0 w-24 text-center space-y-2 ${user.streakCount >= 7 ? '' : 'opacity-40 grayscale'}`}>
              <div className="w-20 h-20 mx-auto rounded-full bg-[#1d2022]/40 backdrop-blur-md flex items-center justify-center relative border border-[#ffb59a]/35 group overflow-hidden">
                <Award className="w-7 h-7 text-[#ffb59a]" />
                <div className="absolute inset-0 bg-[#ffb59a]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <p className="text-[10px] font-bold text-white leading-tight">7 Day Streak</p>
            </div>

            {/* Badge 2 */}
            <div className="flex-shrink-0 w-24 text-center space-y-2">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#1d2022]/40 backdrop-blur-md flex items-center justify-center relative border border-[#48f5e2]/35 group overflow-hidden">
                <Sun className="w-7 h-7 text-[#48f5e2]" />
                <div className="absolute inset-0 bg-[#48f5e2]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <p className="text-[10px] font-bold text-white leading-tight">Early Bird</p>
            </div>

            {/* Badge 3 */}
            <div className="flex-shrink-0 w-24 text-center space-y-2 opacity-35 grayscale">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#1d2022]/40 backdrop-blur-md flex items-center justify-center border border-white/5">
                <Moon className="w-6 h-6 text-gray-500" />
              </div>
              <p className="text-[10px] font-bold text-gray-500 leading-tight">Night Owl</p>
            </div>

            {/* Badge 4 */}
            <div className="flex-shrink-0 w-24 text-center space-y-2 opacity-35 grayscale">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#1d2022]/40 backdrop-blur-md flex items-center justify-center border border-white/5">
                <Dumbbell className="w-6 h-6 text-gray-500" />
              </div>
              <p className="text-[10px] font-bold text-gray-500 leading-tight">Warrior</p>
            </div>

          </div>
        </section>

        {/* Accountability Partner Section from the template */}
        <section className="pt-1">
          <div className="bg-[#1d2022]/40 backdrop-blur-md border border-[#ff5c00]/20 rounded-2xl p-5 relative overflow-hidden bg-gradient-to-br from-[#ff5c00]/5 to-transparent">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#ff5c00]" />
                  Accountability Sync
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {partnerAdded ? (
                    <span className="text-[#48f5e2] font-semibold">Active: Syncing with Accountability Coach Piyush.</span>
                  ) : (
                    "Share live check-ins with your coach or partner to maintain consecutive streaks."
                  )}
                </p>
              </div>
            </div>
            <button 
              onClick={handleAddPartner}
              className="mt-4 w-full bg-gradient-to-r from-[#ff5c00] to-[#ffb59a] text-[#101415] font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-[0_0_20px_rgba(255,92,0,0.2)] cursor-pointer"
            >
              {partnerAdded ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {partnerAdded ? "Partner Synced" : "Add Partner"}
            </button>
          </div>
        </section>

        {/* List Settings & Navigation from template */}
        <section className="space-y-3 pt-2">
          
          <button 
            onClick={() => setShowEditNameModal(true)}
            className="w-full bg-[#1d2022]/30 border border-white/5 hover:border-white/10 p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#ffb59a]/10 transition-colors">
                <User className="w-4 h-4 text-gray-400 group-hover:text-[#ffb59a]" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm text-white block">Account Settings</span>
                <span className="text-[10px] text-gray-500 font-mono">Verify identity & details</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
          </button>

          <button 
            onClick={() => {
              setNotificationStatus(!notificationStatus);
              triggerAlert(notificationStatus ? "Waker-app notification sound suspended." : "Critical alarm notifications engaged.");
            }}
            className="w-full bg-[#1d2022]/30 border border-white/5 hover:border-white/10 p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#48f5e2]/10 transition-colors">
                <Bell className="w-4 h-4 text-gray-400 group-hover:text-[#48f5e2]" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm text-white block">Notifications</span>
                <span className="text-[10px] text-gray-500 font-mono">
                  {notificationStatus ? "Enabled (Alarm reminders & morning push)" : "Disabled (Sound suspended)"}
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white" />
          </button>

          <button 
            onClick={() => triggerAlert("Cryptographic hash protocol keeps camera verification data strictly on device!")}
            className="w-full bg-[#1d2022]/30 border border-white/5 hover:border-white/10 p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#ff5c00]/10 transition-colors">
                <Lock className="w-4 h-4 text-gray-400 group-hover:text-[#ff5c00]" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm text-white block">Privacy & Security</span>
                <span className="text-[10px] text-gray-500 font-mono">Face check encryption & logs</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white" />
          </button>

          <button 
            onClick={onLogout}
            className="w-full p-4 text-red-400 hover:text-red-300 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest mt-4 group transition-colors"
          >
            <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            Logout Session
          </button>

        </section>

      </main>

      {/* Edit Profile Modal */}
      {showEditNameModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 text-left">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1d2022] border border-white/10 rounded-2xl max-w-sm w-full p-6 space-y-4"
          >
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#ffb59a] uppercase tracking-wider">Account Identity</h4>
              <p className="text-xs text-gray-400">Edit your display name for leaderboards and syncing.</p>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">Nickname</label>
              <input 
                type="text" 
                value={nicknameInput}
                onChange={(e) => setNicknameInput(e.target.value)}
                className="w-full bg-[#101415] border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-[#ff5c00] font-semibold"
                placeholder="Alex Mercer"
              />
            </div>
            <div className="flex gap-3 pt-2 text-xs font-bold uppercase tracking-wider">
              <button 
                onClick={() => setShowEditNameModal(false)}
                className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-xl py-3 border border-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveName}
                className="flex-1 bg-[#ff5c00] text-[#101415] rounded-xl py-3 hover:brightness-110 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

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
        <button 
          onClick={onNavigateToStats}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-white px-4 py-1 transition-all cursor-pointer"
        >
          <BarChart3 className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Stats</span>
        </button>
        <button className="flex flex-col items-center justify-center text-primary-peach rounded-xl px-4 py-1 transition-all">
          <User className="w-4 h-4 text-primary-peach" />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-widest font-sans">Profile</span>
        </button>
      </nav>

    </div>
  );
}
