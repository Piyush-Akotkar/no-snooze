import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, RotateCw, CheckCircle, Wifi, Battery, AlertCircle, LogOut } from 'lucide-react';
import { User, Routine, RoutineHistory, Task } from './types';
import { getApiUrl } from './utils/api';
import AuthScreen from './components/AuthScreen';
import DashboardScreen from './components/DashboardScreen';
import RoutineBuilderScreen from './components/RoutineBuilderScreen';
import AlarmRinger from './components/AlarmRinger';
import TaskTimerScreen from './components/TaskTimerScreen';
import CompletionScreen from './components/CompletionScreen';
import StatsScreen from './components/StatsScreen';
import ProfileScreen from './components/ProfileScreen';

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [selectedRoutineId, setSelectedRoutineId] = useState<string | null>(null);
  const [history, setHistory] = useState<RoutineHistory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeScreen, setActiveScreen] = useState<'dashboard' | 'builder' | 'ringing' | 'timer' | 'completed' | 'stats' | 'profile'>('dashboard');
  
  // Completed session stats references
  const [completedMinutes, setCompletedMinutes] = useState(0);
  const [completedTasksCount, setCompletedTasksCount] = useState(0);

  // Active task stage tracker for active session loop
  const [currentTaskIndex, setCurrentTaskIndex] = useState<number>(0);
  const [sessionMinutesSpent, setSessionMinutesSpent] = useState<number>(0);
  const [sessionTasksCompleted, setSessionTasksCompleted] = useState<number>(0);

  // Digital Mock Clock inside status bar
  const [statusBarTime, setStatusBarTime] = useState('');

  // Derived active routine helper
  const routine = routines.find(r => r._id === selectedRoutineId) || routines[0] || null;

  // Local storage token load on start
  useEffect(() => {
    const savedToken = localStorage.getItem('routine_alarm_token');
    const savedUserStr = localStorage.getItem('routine_alarm_user');
    
    if (savedToken && savedUserStr) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUserStr));
      } catch (err) {
        localStorage.removeItem('routine_alarm_token');
        localStorage.removeItem('routine_alarm_user');
      }
    }
    setLoading(false);

    // Keep dynamic status bar clock active
    const updateTime = () => {
      const now = new Date();
      setStatusBarTime(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch Routines list & History whenever authentication changes
  useEffect(() => {
    if (!token || !user) return;

    const fetchData = async () => {
      try {
        const userId = user._id;
        const routinesKey = `routine_alarm_routines_${userId}`;
        const historyKey = `routine_alarm_history_${userId}`;

        // Load routines from localStorage or seed defaults if empty
        let localRoutinesStr = localStorage.getItem(routinesKey);
        let currentRoutinesList: Routine[] = [];

        if (localRoutinesStr) {
          try {
            currentRoutinesList = JSON.parse(localRoutinesStr);
          } catch (e) {
            console.error('Failed parsing local routines', e);
          }
        }

        if (!currentRoutinesList || currentRoutinesList.length === 0) {
          // Default Seed Routines
          currentRoutinesList = [
            {
              _id: `routine_morning_${userId}`,
              userId,
              name: "Morning Routine",
              type: "morning",
              wakeUpTime: "06:00",
              tasks: [
                { id: "tm1", name: "Wake Up", duration: 1, icon: "alarm", targetDescription: "bed, pillow, or sleeping-related item" },
                { id: "tm2", name: "Brush Teeth", duration: 3, icon: "brush", targetDescription: "toothbrush, toothpaste, or teeth selfie" },
                { id: "tm3", name: "Toilet", duration: 3, icon: "toilet", targetDescription: "sink, mirror, toilet paper, or bathroom door" },
                { id: "tm4", name: "Bath & Shower", duration: 15, icon: "bath", targetDescription: "shower faucet, soap, water tap, or towel" },
                { id: "tm5", name: "Exercise Stretch", duration: 15, icon: "exercise", targetDescription: "gym shoe, floor mat, pants, or exercise pose" },
                { id: "tm6", name: "Drink Water", duration: 1, icon: "water", targetDescription: "water bottle, drinking glass, cup, or mug" }
              ]
            },
            {
              _id: `routine_gym_${userId}`,
              userId,
              name: "Gym Workout Flow",
              type: "gym",
              wakeUpTime: "07:30",
              tasks: [
                { id: "tg1", name: "Pre Workout Water", duration: 1, icon: "water", targetDescription: "water cup, bottle, or glass" },
                { id: "tg2", name: "Warm Up Stretches", duration: 5, icon: "exercise", targetDescription: "gym mat, floor, or sneakers" },
                { id: "tg3", name: "Strength Set", duration: 30, icon: "work", targetDescription: "dumbbell, kettlebell, pushup stance, or weight bench" },
                { id: "tg4", name: "Cooldown Drink", duration: 2, icon: "water", targetDescription: "protein shaker, water bottle, or fridge" }
              ]
            }
          ];
          localStorage.setItem(routinesKey, JSON.stringify(currentRoutinesList));
        }

        setRoutines(currentRoutinesList);
        if (currentRoutinesList.length > 0 && !selectedRoutineId) {
          setSelectedRoutineId(currentRoutinesList[0]._id);
        }

        // Load History
        let localHistoryStr = localStorage.getItem(historyKey);
        let currentHistoryList: RoutineHistory[] = [];
        if (localHistoryStr) {
          try {
            currentHistoryList = JSON.parse(localHistoryStr);
          } catch (e) {
            console.error('Failed parsing local history', e);
          }
        }
        setHistory(currentHistoryList);

        // Also attempt a silent background fetch as a secondary fallback if online
        try {
          const routinesRes = await fetch(getApiUrl('/api/routines'), {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (routinesRes.ok) {
            const rData = await routinesRes.json();
            if (rData && rData.length > 0) {
              setRoutines(rData);
              localStorage.setItem(routinesKey, JSON.stringify(rData));
              if (!selectedRoutineId) {
                setSelectedRoutineId(rData[0]._id);
              }
            }
          }
        } catch (apiErr) {
          console.log('Running in local offline mode for routines');
        }

        try {
          const historyRes = await fetch(getApiUrl('/api/history'), {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (historyRes.ok) {
            const hData = await historyRes.json();
            if (hData) {
              setHistory(hData);
              localStorage.setItem(historyKey, JSON.stringify(hData));
            }
          }
        } catch (apiErr) {
          console.log('Running in local offline mode for history');
        }

      } catch (e) {
        console.error('Data loading failure', e);
      }
    };
    fetchData();
  }, [token]);

  // Real-time multi-alarm matching scheduler
  // Monitors if current wall-clock hour/minute matches ANY available routine's scheduled wakeUpTime
  useEffect(() => {
    if (!token || routines.length === 0 || activeScreen !== 'dashboard') return;

    const monitorAlarm = () => {
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];

      for (const r of routines) {
        // Prevents triggering if this routine was already executed today
        const historyKey = `routine_history_${r._id}_${todayStr}`;
        if (localStorage.getItem(historyKey) === 'completed') {
          continue;
        }

        const timeStr = r.wakeUpTime || "06:00";
        let alarmHours = 6;
        let alarmMinutes = 0;

        if (timeStr && typeof timeStr === 'string' && timeStr.includes(':')) {
          const parts = timeStr.split(':');
          alarmHours = parseInt(parts[0], 10) || 6;
          const minutesPart = parts[1] || '00';
          
          if (minutesPart.toLowerCase().includes('pm') && alarmHours < 12) {
            alarmHours += 12;
          } else if (minutesPart.toLowerCase().includes('am') && alarmHours === 12) {
            alarmHours = 0;
          }
          
          alarmMinutes = parseInt(minutesPart.replace(/[a-zA-Z\s]/g, ''), 10) || 0;
        }

        if (now.getHours() === alarmHours && now.getMinutes() === alarmMinutes) {
          setSelectedRoutineId(r._id);
          setCurrentTaskIndex(0);
          setSessionMinutesSpent(0);
          setSessionTasksCompleted(0);
          setActiveScreen('ringing');
          break; // trigger single match alarm ringer first
        }
      }
    };

    const interval = setInterval(monitorAlarm, 10000);
    return () => clearInterval(interval);
  }, [token, routines, activeScreen]);

  // Auth outcomes
  const handleAuthSuccess = (newToken: string, newUser: User) => {
    localStorage.setItem('routine_alarm_token', newToken);
    localStorage.setItem('routine_alarm_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('routine_alarm_token');
    localStorage.removeItem('routine_alarm_user');
    
    // Clear all completed local storage keys from current session
    const todayStr = new Date().toISOString().split('T')[0];
    routines.forEach(r => {
      localStorage.removeItem(`routine_history_${r._id}_${todayStr}`);
    });

    setToken(null);
    setUser(null);
    setRoutines([]);
    setSelectedRoutineId(null);
    setHistory([]);
    setActiveScreen('dashboard');
  };

  // Multiple Routines Builder outcome saving
  const handleSaveRoutine = async (id: string, wakeUpTime: string, tasks: Task[], name: string, type: string) => {
    if (!token || !user) return;
    
    const userId = user._id;
    const routinesKey = `routine_alarm_routines_${userId}`;
    const newRoutineObj: Routine = { _id: id, userId, wakeUpTime, tasks, name, type };

    // Update state and save natively in local storage instantly
    setRoutines(prev => {
      const isNew = !prev.some(r => r._id === id);
      const nextList = isNew 
        ? [...prev, newRoutineObj]
        : prev.map(r => r._id === id ? newRoutineObj : r);
      
      localStorage.setItem(routinesKey, JSON.stringify(nextList));
      return nextList;
    });

    // Background sync to backend if reachable
    try {
      await fetch(getApiUrl(`/api/routines/${id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ wakeUpTime, tasks, name, type })
      });
    } catch (e) {
      console.log('Background sync to server deferred (offline mode)');
    }
  };

  // Move from Ringing photo-validation success to the countdown timer
  const handleCompleteWakeup = () => {
    setActiveScreen('timer');
  };

  // Conductor handler triggered by the Single Task Timer Screen on completing a task countdown stage!
  const handleTaskFinishedInTimer = (minutesSpent: number) => {
    const curRoutine = routine || routines[0];
    if (!curRoutine) return;

    const nextIndex = currentTaskIndex + 1;
    const updatedSpentMinutes = sessionMinutesSpent + minutesSpent;
    const updatedCompletedCount = sessionTasksCompleted + 1;

    setSessionMinutesSpent(updatedSpentMinutes);
    setSessionTasksCompleted(updatedCompletedCount);

    if (nextIndex < curRoutine.tasks.length) {
      // Loop: go back to alarm ringing for the next task block!
      setCurrentTaskIndex(nextIndex);
      setActiveScreen('ringing');
    } else {
      // End of sequence successfully achieved! Set completed flag in local storage for today
      const todayStr = new Date().toISOString().split('T')[0];
      localStorage.setItem(`routine_history_${curRoutine._id}_${todayStr}`, 'completed');

      // Commit full completed session statistics history on Server
      handleCompleteAllTasks(updatedSpentMinutes, updatedCompletedCount);
    }
  };

  // Complete entire routine session sequence & commit stats to local storage and sync online
  const handleCompleteAllTasks = async (totalTimeMinutes: number, tasksCompleted: number) => {
    setCompletedMinutes(totalTimeMinutes);
    setCompletedTasksCount(tasksCompleted);

    if (token && user) {
      const userId = user._id;
      const historyKey = `routine_alarm_history_${userId}`;

      // 1. Immediately log completion history locally
      const mockHistoryItem: RoutineHistory = {
        _id: `history_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        userId: userId,
        date: new Date().toISOString(),
        completed: true,
        completedAt: new Date().toISOString()
      };

      setHistory(prev => {
        const nextList = [mockHistoryItem, ...prev];
        localStorage.setItem(historyKey, JSON.stringify(nextList));
        return nextList;
      });

      // 2. Increment user streaks directly in client-side state
      const updatedUser = { ...user, streakCount: user.streakCount + 1 };
      setUser(updatedUser);
      localStorage.setItem('routine_alarm_user', JSON.stringify(updatedUser));

      // 3. Silently attempt synchronization with background backend service
      try {
        const response = await fetch(getApiUrl('/api/history'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const res = await response.json();
          // If server offers a more authoritative streak calculation, adopt it seamlessly
          const syncedUser = { ...user, streakCount: res.streakCount };
          setUser(syncedUser);
          localStorage.setItem('routine_alarm_user', JSON.stringify(syncedUser));

          const historyRes = await fetch(getApiUrl('/api/history'), {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (historyRes.ok) {
            const hData = await historyRes.json();
            setHistory(hData);
            localStorage.setItem(historyKey, JSON.stringify(hData));
          }
        }
      } catch (err) {
        console.log('Synchronized session locally. Pending online reconnect.');
      }
    }

    setActiveScreen('completed');
  };

  const refreshData = async () => {
    if (!token || !user) return;
    try {
      const userId = user._id;
      const historyKey = `routine_alarm_history_${userId}`;

      const historyRes = await fetch(getApiUrl('/api/history'), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (historyRes.ok) {
        const hData = await historyRes.json();
        setHistory(hData);
        localStorage.setItem(historyKey, JSON.stringify(hData));
      }
    } catch (e) {
      console.log('Fetch refreshed stats offline from local caches');
    }
  };

  const handleStartSessionTrigger = () => {
    setCurrentTaskIndex(0);
    setSessionMinutesSpent(0);
    setSessionTasksCompleted(0);
    setActiveScreen('ringing');
  };

  // Render correct active panel
  const renderScreen = () => {
    if (!token) {
      return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
    }

    switch (activeScreen) {
      case 'dashboard':
        return (
          <DashboardScreen
            user={user!}
            routines={routines}
            selectedRoutine={routine}
            onSelectRoutine={(id) => setSelectedRoutineId(id)}
            onStartRoutine={handleStartSessionTrigger}
            onEditRoutine={() => setActiveScreen('builder')}
            onLogout={handleLogout}
            onRefreshData={refreshData}
            onViewStats={() => setActiveScreen('stats')}
            onViewProfile={() => setActiveScreen('profile')}
          />
        );
      case 'builder':
        return (
          <RoutineBuilderScreen
            routine={routine}
            onSave={handleSaveRoutine}
            onBack={() => setActiveScreen('dashboard')}
          />
        );
      case 'ringing':
        const ringingTask = routine?.tasks[currentTaskIndex] || { id: 'default', name: 'Wake Up', duration: 1 };
        return (
          <AlarmRinger
            wakeupTime={routine?.wakeUpTime || '06:00'}
            task={ringingTask}
            token={token}
            onCompleteWakeup={handleCompleteWakeup}
          />
        );
      case 'timer':
        const activeTimerTask = routine?.tasks[currentTaskIndex] || { id: 'default', name: 'In Progress', duration: 1 };
        return (
          <TaskTimerScreen
            task={activeTimerTask}
            taskIndex={currentTaskIndex}
            totalTasksCount={routine?.tasks?.length || 1}
            onCompleteTask={handleTaskFinishedInTimer}
          />
        );
      case 'completed':
        return (
          <CompletionScreen
            totalTimeMinutes={completedMinutes}
            tasksCompleted={completedTasksCount}
            currentStreak={user?.streakCount || 1}
            onDone={() => setActiveScreen('dashboard')}
          />
        );
      case 'stats':
        return (
          <StatsScreen
            user={user!}
            routines={routines}
            selectedRoutine={routine}
            history={history}
            onBackToDashboard={() => setActiveScreen('dashboard')}
            onNavigateToBuilder={() => setActiveScreen('builder')}
            onNavigateToProfile={() => setActiveScreen('profile')}
            onLogout={handleLogout}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={user!}
            routines={routines}
            onBackToDashboard={() => setActiveScreen('dashboard')}
            onNavigateToBuilder={() => setActiveScreen('builder')}
            onNavigateToStats={() => setActiveScreen('stats')}
            onLogout={handleLogout}
            onUpdateUser={(updated) => {
              setUser(updated);
              localStorage.setItem('routine_alarm_user', JSON.stringify(updated));
            }}
          />
        );
      default:
        return <div className="text-center py-20">Screen not found</div>;
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white font-sans">
        <Activity className="w-10 h-10 text-[#9e682e] animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wide text-gray-400">Loading Morning Routine Hub...</p>
      </div>
    );
  }

  return (
    <div 
      id="app-container" 
      className="min-h-screen w-full bg-[#101415] flex flex-col items-center justify-center p-0 sm:p-6 select-none relative overflow-hidden"
    >
      {/* Decorative vector ambient glow background */}
      <span className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary-orange/5 blur-3xl pointer-events-none animate-pulse"></span>
      <span className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-secondary-teal/5 blur-3xl pointer-events-none animate-pulse"></span>

      {/* Main Responsive Device container mockup frame */}
      <div 
        id="device-chassis"
        className="w-full h-screen sm:max-w-[400px] sm:h-[845px] sm:rounded-[42px] sm:border-8 sm:border-slate-800 bg-[#101415] sm:shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden relative"
      >
        {/* Mobile Device Notch & Status Bar */}
        <div id="device-status-bar" className="bg-[#101415] text-[#e0e3e5] px-6 py-2.5 flex items-center justify-between text-xs font-semibold border-b border-white/5 z-50">
          <span id="status-clock" className="font-mono tracking-tight font-medium text-[#e0e3e5]">{statusBarTime || '9:41 AM'}</span>
          <div className="w-20 h-4.5 bg-slate-900 absolute left-1/2 -translate-x-1/2 top-1 rounded-b-xl hidden sm:block"></div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <Wifi className="w-3.5 h-3.5 text-secondary-teal" />
            <span className="text-[9px] uppercase font-bold tracking-wider mr-1 font-sans text-gray-400">5G</span>
            <Battery className="w-4.5 h-4.5 text-primary-peach" />
          </div>
        </div>

        {/* Screen layout presenter */}
        <div className="flex-1 overflow-hidden relative bg-[#101415]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen + (token ? '_auth' : '_unauth')}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="h-full w-full"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Workspace Footer disclaimer */}
      <p className="text-[10px] text-gray-500 mt-4 text-center max-w-xs leading-relaxed hidden sm:block font-sans">
        <b>Routine Alarm PWA</b> is optimized with an offline-first service worker and high-performance Stitch design.
      </p>
    </div>
  );
}
