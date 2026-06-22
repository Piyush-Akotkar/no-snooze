import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Clock, 
  Save, 
  Info, 
  AlertTriangle,
  Type,
  Eye,
  Settings,
  Activity,
  CheckCircle
} from 'lucide-react';
import { Task, Routine } from '../types';
import AnimatedIcon, { getIconTypeForTaskName } from './AnimatedIcon';

interface RoutineBuilderScreenProps {
  routine: Routine | null;
  onSave: (id: string, wakeUpTime: string, tasks: Task[], name: string, type: string) => Promise<void>;
  onBack: () => void;
}

const PRESET_TEMPLATES = [
  {
    name: "Morning Routine",
    type: "morning",
    icon: "🌅",
    desc: "Wake up random object, Brush teeth, Toilet, Drink water, Exercise, Bath, Breakfast",
    wakeUpTime: "06:00",
    tasks: [
      { name: "Wake Up", duration: 2, icon: "alarm", targetDescription: "random object" },
      { name: "Brush Teeth", duration: 5, icon: "brush", targetDescription: "toothbrush or brushing selfie" },
      { name: "Toilet", duration: 10, icon: "toilet", targetDescription: "bathroom door" },
      { name: "Drink Water", duration: 2, icon: "water", targetDescription: "water bottle" },
      { name: "Exercise", duration: 20, icon: "exercise", targetDescription: "gym/exercise selfie" },
      { name: "Bath", duration: 15, icon: "bath", targetDescription: "towel or bathroom mirror" },
      { name: "Breakfast", duration: 15, icon: "breakfast", targetDescription: "photo of food" }
    ]
  },
  {
    name: "Gym Routine",
    type: "gym",
    icon: "💪",
    desc: "Gym clothes, Main door, Reach Gym, Cardio, Weights, Mat stretch, Protein shake",
    wakeUpTime: "07:00",
    tasks: [
      { name: "Wear Gym Clothes", duration: 5, icon: "exercise", targetDescription: "gym outfit selfie" },
      { name: "Leave Home", duration: 2, icon: "general", targetDescription: "photo of main door" },
      { name: "Reach Gym", duration: 5, icon: "general", targetDescription: "gym entrance photo" },
      { name: "Cardio", duration: 20, icon: "exercise", targetDescription: "gym equipment photo" },
      { name: "Weight Training", duration: 30, icon: "exercise", targetDescription: "gym selfie" },
      { name: "Stretching", duration: 10, icon: "exercise", targetDescription: "exercise mat photo" },
      { name: "Protein Shake", duration: 5, icon: "water", targetDescription: "photo of shake" }
    ]
  },
  {
    name: "Work Routine",
    type: "work",
    icon: "💻",
    desc: "Reach desk, Open laptop, Daily tasks check, Deep focus, Short breaks",
    wakeUpTime: "09:00",
    tasks: [
      { name: "Reach Desk", duration: 2, icon: "work", targetDescription: "desk photo" },
      { name: "Open Laptop", duration: 2, icon: "work", targetDescription: "laptop photo" },
      { name: "Check Today's Tasks", duration: 5, icon: "work", targetDescription: "screenshot or desk photo" },
      { name: "Deep Work Session", duration: 45, icon: "work", targetDescription: "timer" },
      { name: "Short Break", duration: 10, icon: "water", targetDescription: "water bottle photo" },
      { name: "Deep Work Session 2", duration: 45, icon: "work", targetDescription: "timer" }
    ]
  },
  {
    name: "Study Routine",
    type: "study",
    icon: "📚",
    desc: "Study table, Books setup, Study sessions, Hydration review, Revision deck",
    wakeUpTime: "08:30",
    tasks: [
      { name: "Sit at Study Table", duration: 2, icon: "general", targetDescription: "desk photo" },
      { name: "Open Books", duration: 2, icon: "general", targetDescription: "book photo" },
      { name: "Study Session 1", duration: 45, icon: "general", targetDescription: "timer" },
      { name: "Short Break", duration: 10, icon: "water", targetDescription: "water bottle photo" },
      { name: "Study Session 2", duration: 45, icon: "general", targetDescription: "timer" },
      { name: "Revision", duration: 20, icon: "general", targetDescription: "notebook photo" }
    ]
  },
  {
    name: "Music practice",
    type: "music",
    icon: "🎸",
    desc: "Instrument setup, Warm up, Practice, Record yourself, Listen & review",
    wakeUpTime: "17:00",
    tasks: [
      { name: "Setup Instrument", duration: 5, icon: "music", targetDescription: "instrument photo" },
      { name: "Warm Up", duration: 10, icon: "music", targetDescription: "selfie with instrument" },
      { name: "Practice Session", duration: 30, icon: "music", targetDescription: "timer" },
      { name: "Record Yourself", duration: 10, icon: "music", targetDescription: "upload recording" },
      { name: "Listen & Review", duration: 10, icon: "music", targetDescription: "timer" }
    ]
  },
  {
    name: "Meditation Routine",
    type: "music",
    icon: "🧘",
    desc: "Zen area prepare, Sit, Meditation timer, Deep breathing, Journal thoughts",
    wakeUpTime: "07:00",
    tasks: [
      { name: "Prepare Space", duration: 2, icon: "general", targetDescription: "room photo" },
      { name: "Sit Comfortably", duration: 2, icon: "general", targetDescription: "meditation area photo" },
      { name: "Meditation", duration: 15, icon: "general", targetDescription: "timer" },
      { name: "Deep Breathing", duration: 5, icon: "exercise", targetDescription: "timer" },
      { name: "Journal Thoughts", duration: 10, icon: "work", targetDescription: "notebook photo" }
    ]
  },
  {
    name: "Hydration check",
    type: "custom",
    icon: "🚰",
    desc: "Drink water, Refill bottle, Drink again focus session trackers",
    wakeUpTime: "10:00",
    tasks: [
      { name: "Drink Water", duration: 2, icon: "water", targetDescription: "water bottle photo" },
      { name: "Refill Bottle", duration: 2, icon: "water", targetDescription: "filled bottle photo" },
      { name: "Drink Again", duration: 2, icon: "water", targetDescription: "water bottle photo" }
    ]
  },
  {
    name: "House Cleaning",
    type: "custom",
    icon: "🏠",
    desc: "Make Bed, Organize Desk, Sweep Floor, Trash empty",
    wakeUpTime: "09:30",
    tasks: [
      { name: "Make Bed", duration: 5, icon: "general", targetDescription: "bed photo" },
      { name: "Organize Desk", duration: 10, icon: "work", targetDescription: "desk photo" },
      { name: "Sweep Floor", duration: 15, icon: "general", targetDescription: "floor photo" },
      { name: "Take Out Trash", duration: 5, icon: "toilet", targetDescription: "trash bin photo" }
    ]
  },
  {
    name: "Special Wake Up",
    type: "morning",
    icon: "🔥",
    desc: "Wakeup random object, bathroom check, wash face, drink, open window, make bed",
    wakeUpTime: "05:00",
    tasks: [
      { name: "Wake Up", duration: 2, icon: "alarm", targetDescription: "random object" },
      { name: "Go To Bathroom", duration: 2, icon: "toilet", targetDescription: "bathroom selfie" },
      { name: "Splash Water On Face", duration: 2, icon: "bath", targetDescription: "mirror selfie" },
      { name: "Drink Water", duration: 2, icon: "water", targetDescription: "water bottle photo" },
      { name: "Open Window", duration: 2, icon: "general", targetDescription: "window photo" },
      { name: "Make Bed", duration: 5, icon: "general", targetDescription: "bed photo" }
    ]
  }
];

export default function RoutineBuilderScreen({ routine, onSave, onBack }: RoutineBuilderScreenProps) {
  const [name, setName] = useState<string>(routine?.name || 'Custom Routine');
  const [type, setType] = useState<string>(routine?.type || 'custom');
  const [wakeUpTime, setWakeUpTime] = useState<string>(routine?.wakeUpTime || '06:00');
  const [tasks, setTasks] = useState<Task[]>(routine?.tasks || []);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskDuration, setNewTaskDuration] = useState<number>(5);
  const [newTaskTarget, setNewTaskTarget] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Rich pre-configured suggestions with auto icon-mapping and target proof descriptions
  const suggestions = [
    { name: 'Wake Up', dur: 1, icon: 'alarm', target: 'pillow, blanket, or sleeping bed' },
    { name: 'Drink Water', dur: 2, icon: 'water', target: 'water glass, bottle, or sipping cup' },
    { name: 'Brush Teeth', dur: 3, icon: 'brush', target: 'toothbrush, toothpaste, or tooth selfie' },
    { name: 'Toilet', dur: 3, icon: 'toilet', target: 'sink cabinet, mirror, or bathroom door' },
    { name: 'Bath & Shower', dur: 15, icon: 'bath', target: 'shower faucet, soap, water tap, or bath towel' },
    { name: 'Exercise', dur: 15, icon: 'exercise', target: 'workout shoes, dumbbell, or exercise stretch posture' },
    { name: 'Tune Guitar', dur: 2, icon: 'music', target: 'guitar body, musical tuner, or instrumental keys' },
    { name: 'Review Goals', dur: 5, icon: 'work', target: 'notebook, wall planner, calendar, or calendar chart' }
  ];

  const handleAddTask = (nameToUse?: string, durationToUse?: number, iconToUse?: string, targetToUse?: string) => {
    const finalName = (nameToUse || newTaskName).trim();
    const finalDuration = durationToUse || newTaskDuration;
    
    if (!finalName) {
      setError('Please provide a name for the task.');
      return;
    }

    if (tasks.length >= 10) {
      setError('Maximum 10 tasks allowed in a routine sequence.');
      return;
    }

    const calculatedIcon = iconToUse || getIconTypeForTaskName(finalName);
    const finalTarget = (targetToUse || newTaskTarget || finalName.toLowerCase() || 'item').trim();

    const newTask: Task = {
      id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: finalName,
      duration: Math.max(1, finalDuration),
      icon: calculatedIcon,
      targetDescription: finalTarget
    };

    setTasks([...tasks, newTask]);
    setNewTaskName('');
    setNewTaskTarget('');
    setError('');
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newTasks = [...tasks];
    const temp = newTasks[index];
    newTasks[index] = newTasks[index - 1];
    newTasks[index - 1] = temp;
    setTasks(newTasks);
  };

  const handleMoveDown = (index: number) => {
    if (index === tasks.length - 1) return;
    const newTasks = [...tasks];
    const temp = newTasks[index];
    newTasks[index] = newTasks[index + 1];
    newTasks[index + 1] = temp;
    setTasks(newTasks);
  };

  const handleSaveRoutine = async () => {
    if (!name.trim()) {
      setError('Please enter a routine name.');
      return;
    }
    if (tasks.length === 0) {
      setError('You must add at least one task to your routine sequence.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      await onSave(routine?._id || '', wakeUpTime, tasks, name, type);
      onBack();
    } catch (err: any) {
      setError(err.message || 'Failed to save routine. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div id="routine-builder-screen" className="flex flex-col h-full bg-[#101415] text-[#e0e3e5] overflow-y-auto pb-24 text-left">
      
      {/* TopAppBar matching requested OPTIMIZE design */}
      <header className="sticky top-0 w-full z-50 bg-[#101415]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex justify-between items-center px-6 py-3 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button 
              id="back-btn"
              onClick={onBack}
              className="text-[#ffb59a] hover:text-white active:scale-95 transition-all p-2 -ml-2 rounded-lg bg-white/5 border border-white/5"
              title="Return to Hub"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[9px] font-black text-[#ff5c00] tracking-widest uppercase block">SEQUENCE BUILDER</span>
              <h1 className="font-display text-base font-extrabold text-white tracking-tight leading-tight">Edit Routine</h1>
            </div>
          </div>
          
          <div className="w-10 h-10 rounded-full border-2 border-[#ff5c00] overflow-hidden">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv8pWfxcm4l5gKgQvftkGc7Hlxc5gYHm4a_t6_YVV9KtFNS_smQrEpbNIWsfwaYF0OWPjw628WV2AZY8ppyE7pIVDohSxvfHIA9EpXOk1qW0wawzojNx-NwUFMzMrPEwNKy82WDdaVFzM0wwrHF9zuOjGQRNwV7dq6gxYjvlycY0ww8grLVIYgIHPUgWnnEdzhXFLMmvMKMkB9TRA_5nurZNNebhuj0kgeuZFb2CpzkstJkBSUAY4CFNU8y-A8TmhP-Qah4re-vqg"
            />
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="px-6 py-5 space-y-6 max-w-lg mx-auto w-full">
        
        {/* Error notification block */}
        {error && (
          <div id="builder-error" className="bg-red-500/10 text-red-200 text-xs py-2.5 px-3 rounded-xl flex items-start gap-2 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-pulse">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <span className="font-sans font-medium">{error}</span>
          </div>
        )}

        {/* Preset Sequences Slider Section */}
        <section className="space-y-2.5">
          <label className="block text-[10px] font-black text-[#ffb59a] uppercase tracking-[0.2em] font-sans flex items-center justify-between">
            <span>⚡ PRESET SEQUENCES</span>
            <span className="text-[9px] text-gray-500 font-normal lowercase tracking-normal">Overwrites flow</span>
          </label>
          <div className="flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-none -mx-6 px-6">
            {PRESET_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.name}
                type="button"
                onClick={() => {
                  setName(tmpl.name);
                  setType(tmpl.type);
                  setWakeUpTime(tmpl.wakeUpTime);
                  const importedTasks = tmpl.tasks.map((t, i) => ({
                    id: `task_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 4)}`,
                    name: t.name,
                    duration: t.duration,
                    icon: t.icon,
                    targetDescription: t.targetDescription
                  }));
                  setTasks(importedTasks);
                }}
                className="bg-[#1d2022]/40 border border-white/5 hover:border-[#ff5c00]/30 py-2.5 px-3.5 rounded-xl text-xs transition-all cursor-pointer flex-shrink-0 flex items-center gap-2.5 hover:bg-[#1d2022] active:scale-[0.98]"
              >
                <span className="text-base">{tmpl.icon}</span>
                <div className="text-left leading-tight">
                  <p className="text-white font-bold text-[11px]">{tmpl.name}</p>
                  <p className="text-[8.5px] text-gray-400 font-bold font-mono uppercase mt-0.5">{tmpl.tasks.length} tasks • {tmpl.wakeUpTime}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 1: Routine Identity */}
        <section className="bg-[#1d2022]/40 border border-white/5 p-4.5 rounded-2xl text-left hover:border-white/10 transition-all space-y-4">
          <div>
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-1.5">Routine Name</span>
            <input
              id="routine-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b-2 border-white/10 focus:border-[#ff5c00] outline-none py-1.5 text-lg font-bold text-white transition-colors"
            />
          </div>

          <div className="pt-3 border-t border-white/5 flex items-center justify-between">
            <div className="flex-1">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">Alarm Call Time</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-[#ffb59a] tracking-tighter font-display leading-none">{wakeUpTime}</span>
                <span className="text-xs font-black text-[#ff5c00] font-mono leading-none">AM</span>
              </div>
            </div>
            
            <div className="relative">
              <input
                id="alarm-time-input"
                type="time"
                value={wakeUpTime}
                onChange={(e) => setWakeUpTime(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer w-12 h-12 z-10"
              />
              <button className="bg-white/5 border border-white/10 hover:border-[#ffb59a]/30 h-11 w-11 rounded-full flex items-center justify-center text-[#ffb59a] active:scale-95 transition-all">
                <Clock className="w-5 h-5 pointer-events-none" />
              </button>
            </div>
          </div>
        </section>

        {/* Step 2: Task Form */}
        <section className="space-y-3">
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.18em] font-sans">
            Add Sequential Goals
          </label>
          <div className="bg-[#1d2022]/40 border border-white/5 p-4.5 rounded-2xl text-left hover:border-white/10 transition-all space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-wide block mb-1.5">Task Label</span>
                <input
                  id="task-name-input"
                  type="text"
                  placeholder="e.g. Brush Teeth"
                  value={newTaskName}
                  onChange={(e) => setNewTaskName(e.target.value)}
                  className="w-full bg-[#101415]/70 border border-white/5 px-3 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#ff5c00] placeholder:text-gray-600 font-semibold"
                />
              </div>
              <div className="col-span-1">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-wide block mb-1.5">Duration</span>
                <div className="relative flex items-center">
                  <input
                    id="task-duration-input"
                    type="number"
                    min="1"
                    max="120"
                    placeholder="Mins"
                    value={newTaskDuration}
                    onChange={(e) => setNewTaskDuration(parseInt(e.target.value, 10) || 5)}
                    className="w-full bg-[#101415]/70 border border-white/5 pl-3 pr-7 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#ff5c00] font-mono font-bold"
                  />
                  <span className="absolute right-3 text-[10px] text-gray-500 font-mono font-bold">m</span>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block mb-1.5">
                📸 Camera Identification Goal
              </span>
              <input
                id="task-target-input"
                type="text"
                placeholder="Object to verify (e.g. towel, bottle, toothpaste)"
                value={newTaskTarget}
                onChange={(e) => setNewTaskTarget(e.target.value)}
                className="w-full bg-[#101415]/70 border border-white/5 px-3 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#ff5c00] placeholder:text-gray-600 font-semibold"
              />
            </div>

            <button
              id="add-task-btn"
              type="button"
              onClick={() => handleAddTask()}
              className="w-full bg-gradient-to-r from-[#ff5c00] to-[#ffb59a] text-[#101415] font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform shadow-[0_0_15px_rgba(255,92,0,0.15)] cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#101415]" /> Append Task
            </button>

            {/* Quick Suggestions Chips */}
            <div className="pt-3 border-t border-white/5">
              <span className="text-[9px] text-gray-500 block mb-2 font-black uppercase tracking-wider font-mono">
                💡 Quick Mappings:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {suggestions.slice(0, 6).map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => handleAddTask(s.name, s.dur, s.icon, s.target)}
                    className="bg-white/5 border border-white/5 text-gray-300 text-[9.5px] font-extrabold px-2.5 py-1.5 rounded-lg hover:border-[#ffb59a]/40 hover:text-white transition-all cursor-pointer"
                  >
                    + {s.name} ({s.dur}m)
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step 3: Sequence Sorting Deck */}
        <section className="space-y-3.5">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-sm font-semibold text-white tracking-wide uppercase">Sequence Pipeline</h2>
            <span className="text-[10px] font-black text-[#ffb59a] font-mono tracking-wider bg-[#ff5c00]/10 border border-[#ff5c00]/15 px-2 py-0.5 rounded-md uppercase">
              {tasks.reduce((sum, t) => sum + t.duration, 0)}m Total
            </span>
          </div>

          <div id="sequence-list-container" className="space-y-2.5">
            {tasks.map((taskItem, idx) => {
              const itemIcon = taskItem.icon || getIconTypeForTaskName(taskItem.name);
              // Use user's design active-glow highlights alternatively
              const isExerciseHighlight = taskItem.name.toLowerCase().includes('exercise') || taskItem.name.toLowerCase().includes('gym');
              
              return (
                <motion.div
                  layout
                  key={taskItem.id}
                  className={`flex items-center gap-3 bg-[#1d2022]/40 p-3.5 rounded-2xl border border-white/5 transition-all text-left group hover:border-[#ffb59a]/30 ${
                    isExerciseHighlight ? 'border-[#ff5c00]/25 bg-gradient-to-r from-[#ff5c00]/5 to-transparent' : ''
                  }`}
                >
                  {/* Dynamic Index Circle */}
                  <div className="w-5.5 h-5.5 rounded-full bg-white/5 text-[10px] font-black font-mono text-gray-400 flex items-center justify-center border border-white/5">
                    {idx + 1}
                  </div>

                  {/* Task Icon */}
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center flex-shrink-0">
                    <AnimatedIcon iconType={itemIcon} className="w-4.5 h-4.5 text-[#ffb59a]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{taskItem.name}</p>
                    <p className="text-[10px] text-gray-400 font-semibold font-sans flex items-center gap-x-2 mt-0.5 flex-wrap">
                      <span className="text-[#48f5e2] font-semibold font-mono">
                        {taskItem.duration} Mins
                      </span>
                      <span className="text-gray-500 truncate block">
                        check: <b className="text-white font-mono">{taskItem.targetDescription || 'camera verify'}</b>
                      </span>
                    </p>
                  </div>

                  {/* Move Up/Down Controls / Drag Indicators */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="p-1 px-1.5 text-gray-500 hover:text-white rounded disabled:opacity-10 pointer-events-auto"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === tasks.length - 1}
                      className="p-1 px-1.5 text-gray-500 hover:text-white rounded disabled:opacity-10 pointer-events-auto"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-[1px] h-3.5 bg-white/5"></div>
                    <button
                      type="button"
                      onClick={() => handleDeleteTask(taskItem.id)}
                      className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
                      title="Delete Goal"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}

            {tasks.length === 0 && (
              <div className="text-center py-10 border border-dashed border-white/10 rounded-2xl text-gray-500 text-xs">
                ⚠️ Empty Sequence. Append your custom morning goals using the form above.
              </div>
            )}
          </div>
        </section>

        {/* Informational Guidance bar */}
        <section className="bg-[#0b0f10] border border-white/5 p-3 rounded-2xl flex items-start gap-2.5 text-[10px] text-gray-400 uppercase font-mono tracking-wider">
          <Info className="w-4 h-4 text-[#48f5e2] flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Snapshots are validated live via face-check & verification rules. Ensure clarity.
          </p>
        </section>

      </main>

      {/* Sticky footer action block */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#101415] via-[#101415]/95 to-transparent pt-8 z-40">
        <div className="max-w-lg mx-auto">
          <button
            id="save-routine-btn"
            onClick={handleSaveRoutine}
            disabled={saving || tasks.length === 0}
            className="w-full bg-gradient-to-r from-[#ff5c00] to-[#ffb59a] text-[#101415] h-14 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,92,0,0.2)] cursor-pointer disabled:opacity-50"
          >
            {saving ? (
              <span className="w-5 h-5 border-2 border-[#101415] border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                Save Routine <CheckCircle className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
