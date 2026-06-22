import { 
  Sparkles, 
  Dumbbell, 
  Music, 
  Laptop, 
  GlassWater, 
  Bath, 
  Bell, 
  Smile, 
  CheckCircle2,
  Droplets
} from 'lucide-react';

interface AnimatedIconProps {
  iconType?: string;
  className?: string;
}

export default function AnimatedIcon({ iconType, className = "w-6 h-6" }: AnimatedIconProps) {
  const type = iconType?.toLowerCase() || '';

  if (type === 'brush') {
    return (
      <div className="relative inline-flex items-center justify-center">
        <Sparkles className={`${className} text-sky-400 animate-pulse`} />
        <Smile className="w-3 h-3 text-cyan-500 absolute animate-toothbrush" />
      </div>
    );
  }

  if (type === 'toilet') {
    return (
      <div className="relative inline-flex items-center justify-center animate-flush-toilet">
        <Droplets className={`${className} text-indigo-500`} />
      </div>
    );
  }

  if (type === 'exercise') {
    return (
      <div className="relative inline-flex items-center justify-center animate-workout-bounce">
        <Dumbbell className={`${className} text-emerald-600`} />
      </div>
    );
  }

  if (type === 'music') {
    return (
      <div className="relative inline-flex items-center justify-center animate-music-bob">
        <Music className={`${className} text-rose-500`} />
      </div>
    );
  }

  if (type === 'work') {
    return (
      <div className="relative inline-flex items-center justify-center">
        <Laptop className={`${className} text-amber-600 animate-work-type`} />
        <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-505 bg-green-400"></span>
        </span>
      </div>
    );
  }

  if (type === 'water') {
    return (
      <div className="relative inline-flex items-center justify-center animate-water-sip">
        <GlassWater className={`${className} text-blue-500`} />
      </div>
    );
  }

  if (type === 'bath') {
    return (
      <div className="relative inline-flex items-center justify-center">
        <Bath className={`${className} text-cyan-600`} />
        <div className="absolute top-0 flex space-x-1 animate-bath-drip opacity-60">
          <span className="w-0.5 h-1 bg-cyan-400 rounded-full"></span>
          <span className="w-0.5 h-1 bg-cyan-400 rounded-full"></span>
        </div>
      </div>
    );
  }

  if (type === 'alarm' || type === 'wake') {
    return (
      <div className="relative inline-flex items-center justify-center animate-alarm-ring">
        <Bell className={`${className} text-orange-500`} />
      </div>
    );
  }

  // Fallback default
  return (
    <div className="relative inline-flex items-center justify-center animate-pulse">
      <CheckCircle2 className={`${className} text-amber-500`} />
    </div>
  );
}

// Utility helper to map arbitrary task names to the closest matching icon type
export function getIconTypeForTaskName(name: string): string {
  const norm = name.toLowerCase();
  if (norm.includes('brush') || norm.includes('teeth')) return 'brush';
  if (norm.includes('toilet') || norm.includes('pee') || norm.includes('washroom') || norm.includes('restroom') || norm.includes('bladder')) return 'toilet';
  if (norm.includes('exercise') || norm.includes('stretch') || norm.includes('gym') || norm.includes('workout') || norm.includes('pushup') || norm.includes('lift') || norm.includes('cardio') || norm.includes('run')) return 'exercise';
  if (norm.includes('music') || norm.includes('guitar') || norm.includes('sing') || norm.includes('instrument') || norm.includes('piano') || norm.includes('tune')) return 'music';
  if (norm.includes('work') || norm.includes('study') || norm.includes('write') || norm.includes('code') || norm.includes('laptop') || norm.includes('email') || norm.includes('inbox') || norm.includes('review') || norm.includes('goal')) return 'work';
  if (norm.includes('water') || norm.includes('drink') || norm.includes('sip') || norm.includes('tea') || norm.includes('coffee') || norm.includes('shake')) return 'water';
  if (norm.includes('bath') || norm.includes('shower') || norm.includes('soap') || norm.includes('sink') || norm.includes('wash')) return 'bath';
  if (norm.includes('wake') || norm.includes('alarm') || norm.includes('rise')) return 'alarm';
  return 'general';
}
