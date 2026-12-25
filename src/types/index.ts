export type TaskPriority = 'high' | 'medium' | 'low';

export type TaskCategory = 'Work' | 'Personal' | 'Health' | 'Learning' | 'Finance';

export interface Task {
  id: string;
  title: string;
  notes?: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueLabel: string;
  isToday: boolean;
  completed: boolean;
}

export interface Habit {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  streak: number;
  bestStreak: number;
  targetPerDay: string;
  completedToday: boolean;
  /** Last 7 days completion booleans (oldest -> today) */
  weekHistory: boolean[];
}

export interface GoalMilestone {
  id: string;
  title: string;
  done: boolean;
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  targetDate: string;
  progress: number; // 0 to 100
  accentColor: string;
  milestones: GoalMilestone[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  timeRange: string;
  location: string;
  accentColor: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'system';
  content: string;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  initials: string;
  role: string;
  email: string;
  focusAreas: string[];
  dailyBriefingTime: string;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface DailyInsight {
  title: string;
  summary: string;
  tag: string;
  isPreview: boolean;
}
