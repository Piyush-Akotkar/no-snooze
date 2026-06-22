import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, ChevronRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Task } from '../types';
import { playNotificationBeep } from '../utils/audio';
import AnimatedIcon, { getIconTypeForTaskName } from './AnimatedIcon';

interface TaskTimerScreenProps {
  task: Task;
  taskIndex: number;
  totalTasksCount: number;
  onCompleteTask: (minutesSpent: number) => void;
}

export default function TaskTimerScreen({ 
  task, 
  taskIndex, 
  totalTasksCount, 
  onCompleteTask 
}: TaskTimerScreenProps) {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(true);
  const timerRef = useRef<any>(null);

  const totalDurationSeconds = (task?.duration || 1) * 60;

  // Initialize timer whenever the active task changes
  useEffect(() => {
    if (task) {
      setSecondsRemaining(task.duration * 60);
      setIsActive(true);
    }
  }, [task]);

  // Main countdown interval motor
  useEffect(() => {
    if (isActive && secondsRemaining > 0) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            playNotificationBeep();
            // Automatically complete task naturally on timer exhaustion
            onCompleteTask(task.duration);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, secondsRemaining, task]);

  // Manually skipping / completing
  const handleNextAction = () => {
    playNotificationBeep();
    
    // Calculate actual elapsed minutes (rounded up)
    const secondsSpent = totalDurationSeconds - secondsRemaining;
    const minutesSpent = Math.max(1, Math.ceil(secondsSpent / 60));
    
    onCompleteTask(minutesSpent);
  };

  const formatDistanceStr = (totalSecs: number) => {
    const mm = Math.floor(totalSecs / 60);
    const ss = totalSecs % 60;
    return `${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`;
  };

  const progressPercent = totalDurationSeconds > 0 
    ? ((totalDurationSeconds - secondsRemaining) / totalDurationSeconds) * 100 
    : 0;

  const currentIconType = task.icon || getIconTypeForTaskName(task.name);

  return (
    <div id="countdown-timer-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] justify-between pb-8">
      
      {/* Top Header info styled like Stitch */}
      <div className="px-6 pt-6 pb-4 border-b border-white/5 flex items-center justify-between text-left bg-[#0b0f10]/80 backdrop-blur-md">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#ffb59a] block font-sans">
            Routine Tracking
          </span>
          <h2 className="text-sm font-semibold font-display text-white mt-0.5">
            Task {taskIndex + 1} of {totalTasksCount}
          </h2>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono block">Action Timer</span>
          <span className="inline-block text-[9px] font-black text-[#ff5c00] px-1.5 py-0.5 bg-white/5 rounded border border-white/5 uppercase font-sans mt-0.5">
            Level {taskIndex + 1}
          </span>
        </div>
      </div>

      {/* Circle Clock counter */}
      <div className="flex-1 flex flex-col items-center justify-center py-6 px-6 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={task.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            className="w-full flex flex-col items-center"
          >
            {/* Circle container */}
            <div className="relative w-64 h-64 flex items-center justify-center mb-6">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  fill="transparent"
                  stroke="#1d2022"
                  strokeWidth="8"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  fill="transparent"
                  stroke="#48f5e2"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 110}`}
                  strokeDashoffset={`${2 * Math.PI * 110 * (1 - progressPercent / 100)}`}
                  className="transition-all duration-1000 ease-linear"
                  style={{ filter: 'drop-shadow(0 0 4px rgba(72,245,226,0.3))' }}
                />
              </svg>

              {/* Central text layout */}
              <div className="absolute flex flex-col items-center justify-center space-y-1">
                <AnimatedIcon iconType={currentIconType} className="w-10 h-10 mb-1 text-[#ffb59a]" />
                <span id="countdown-clock" className="text-5xl font-mono font-bold tracking-tighter text-white block leading-none">
                  {formatDistanceStr(secondsRemaining)}
                </span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block font-sans pt-1">
                  {isActive ? 'Remaining' : 'Paused'}
                </span>
              </div>
            </div>

            {/* Task Prompt description */}
            <div id="active-task-container" className="text-center max-w-sm space-y-1 px-4">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono">
                Active Sequence Task
              </span>
              <h3 id="timer-task-name" className="text-xl font-extrabold font-display tracking-tight text-white uppercase">
                {task?.name}
              </h3>
              <p className="text-xs text-[#ffb59a] font-semibold font-mono">
                Standard preset: {task?.duration} min{task?.duration !== 1 ? 's' : ''}
              </p>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Control Actions footer */}
      <div className="px-6 space-y-4">
        
        {/* Horizontal dots timeline indicator bar styled like Stitch */}
        <div className="flex items-center gap-1.5 px-1">
          {Array.from({ length: totalTasksCount }).map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                i === taskIndex
                  ? 'bg-[#ff5c00] scale-y-110 shadow-[0_0_8px_#ff5c00]'
                  : i < taskIndex
                  ? 'bg-[#ff5c00]/30'
                  : 'bg-white/5'
              }`}
            ></div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Play / Pause toggle */}
          <button
            id="pause-play-btn"
            onClick={() => setIsActive(!isActive)}
            className="p-4 bg-white/5 hover:bg-white/10 border border-white/5 text-white rounded-2xl cursor-pointer transition-all active:scale-95 flex items-center justify-center"
            title={isActive ? "Pause Task Timer" : "Resume Task Timer"}
          >
            {isActive ? <Pause className="w-5 h-5 text-primary-peach" /> : <Play className="w-5 h-5 text-primary-peach" />}
          </button>

          {/* Quick manual complete trigger */}
          <button
            id="complete-task-timer-btn"
            onClick={handleNextAction}
            className="flex-1 text-[#101415] bg-[#ffb59a] hover:bg-white font-extrabold py-4 px-6 rounded-2xl shadow-md cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4.5 h-4.5" />
            <span>Complete Task</span>
            <ChevronRight className="w-4 h-4 ml-1 opacity-80" />
          </button>
        </div>

        {/* Alarm skip advisory warning */}
        <div className="flex items-center justify-center gap-1.5 text-gray-500 text-[9px] uppercase font-bold tracking-wider font-sans">
          <ShieldAlert className="w-3.5 h-3.5 text-primary-orange" /> Stay moving • Sequence auto-triggers warnings on completion
        </div>

      </div>

    </div>
  );
}
