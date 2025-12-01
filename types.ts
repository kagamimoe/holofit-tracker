export enum WorkoutType {
  RUNNING = '跑步',
  WALKING = '步行',
  CYCLING = '骑行',
  YOGA = '瑜伽',
  HIIT = '高强度间歇',
  STRENGTH = '力量训练',
  SWIMMING = '游泳',
  OTHER = '其他'
}

export interface WorkoutRecord {
  id: string;
  type: WorkoutType;
  durationMinutes: number; // in minutes
  calories?: number;
  date: string; // ISO string YYYY-MM-DD
  timestamp: number; // For sorting
}

export type ViewState = 'HOME' | 'ADD' | 'CALENDAR' | 'ONBOARDING';

export interface HomeViewProps {
  setViewState: (view: ViewState) => void;
  workouts: WorkoutRecord[];
  username: string;
}

export interface MonthlyViewProps {
  setViewState: (view: ViewState) => void;
  workouts: WorkoutRecord[];
  dailyTarget: number;
}