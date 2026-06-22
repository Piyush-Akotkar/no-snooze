export interface Task {
  id: string;
  name: string;
  duration: number; // in minutes
  icon?: string; // "brush" | "toilet" | "exercise" | "music" | "work" | "water" | "bath" | "alarm" | "general"
  targetDescription?: string; // e.g. "toothbrush", "water bottle", "dumbbell", "laptop"
}

export interface User {
  _id: string;
  name: string;
  email: string;
  streakCount: number;
  lastCompletedAt?: string;
  createdAt: string;
}

export interface Routine {
  _id: string;
  userId: string;
  name: string; // e.g. "Morning Flow", "Gym Power"
  type: string; // "morning" | "gym" | "music" | "work" | "custom"
  wakeUpTime: string;
  tasks: Task[];
}

export interface RoutineHistory {
  _id: string;
  userId: string;
  date: string;
  completed: boolean;
  completedAt: string;
}
