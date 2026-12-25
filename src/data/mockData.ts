import type {
  AIMessage,
  CalendarEvent,
  DailyInsight,
  Goal,
  Habit,
  Task,
  UserProfile,
} from '@/src/types';
import { colors } from '@/src/theme';

export const initialUserProfile: UserProfile = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Product Designer',
  email: 'alex.morgan@example.com',
  focusAreas: ['Deep Work', 'Health', 'Learning'],
  dailyBriefingTime: '08:00 AM',
  hapticsEnabled: true,
  notificationsEnabled: true,
};

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Finalize Q1 product roadmap',
    notes: 'Align design milestones with engineering capacity before sync.',
    category: 'Work',
    priority: 'high',
    dueLabel: '11:00 AM',
    isToday: true,
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Review design system spacing tokens',
    notes: 'Verify contrast ratios on dark elevated surfaces.',
    category: 'Work',
    priority: 'medium',
    dueLabel: '2:30 PM',
    isToday: true,
    completed: true,
  },
  {
    id: 'task-3',
    title: '30-minute zone 2 run',
    notes: 'Keep pace steady along the park loop.',
    category: 'Health',
    priority: 'medium',
    dueLabel: '6:00 PM',
    isToday: true,
    completed: false,
  },
  {
    id: 'task-4',
    title: 'Update monthly budget snapshot',
    notes: 'Categorize subscriptions and recurring bills.',
    category: 'Finance',
    priority: 'low',
    dueLabel: 'Evening',
    isToday: true,
    completed: false,
  },
  {
    id: 'task-5',
    title: 'Read chapter 4 of Designing Data-Intensive Apps',
    category: 'Learning',
    priority: 'low',
    dueLabel: 'Tomorrow',
    isToday: false,
    completed: false,
  },
  {
    id: 'task-6',
    title: 'Book annual health checkup',
    category: 'Personal',
    priority: 'medium',
    dueLabel: 'This week',
    isToday: false,
    completed: false,
  },
];

export const initialHabits: Habit[] = [
  {
    id: 'habit-1',
    title: 'Morning Meditation',
    subtitle: '10 min breathwork',
    icon: 'sparkles-outline',
    accentColor: colors.purple,
    streak: 12,
    bestStreak: 21,
    targetPerDay: '10 min',
    completedToday: true,
    weekHistory: [true, true, true, false, true, true, true],
  },
  {
    id: 'habit-2',
    title: 'Deep Focus Block',
    subtitle: '90 min uninterrupted',
    icon: 'flash-outline',
    accentColor: colors.blue,
    streak: 7,
    bestStreak: 14,
    targetPerDay: '90 min',
    completedToday: true,
    weekHistory: [true, false, true, true, true, true, true],
  },
  {
    id: 'habit-3',
    title: 'Hydration Goal',
    subtitle: '2.5L daily intake',
    icon: 'water-outline',
    accentColor: colors.cyan,
    streak: 5,
    bestStreak: 18,
    targetPerDay: '2.5 L',
    completedToday: false,
    weekHistory: [true, true, false, true, true, true, false],
  },
  {
    id: 'habit-4',
    title: 'Evening Reflection',
    subtitle: '3 wins & tomorrow priority',
    icon: 'moon-outline',
    accentColor: colors.success,
    streak: 9,
    bestStreak: 15,
    targetPerDay: '5 min',
    completedToday: false,
    weekHistory: [true, true, true, true, false, true, false],
  },
  {
    id: 'habit-5',
    title: 'Reading',
    subtitle: '20 pages non-fiction',
    icon: 'book-outline',
    accentColor: colors.warning,
    streak: 4,
    bestStreak: 11,
    targetPerDay: '20 pages',
    completedToday: false,
    weekHistory: [false, true, true, false, true, true, false],
  },
];

export const initialGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Ship LifeOS Personal MVP',
    category: 'Career & Build',
    targetDate: 'Mar 31, 2027',
    progress: 65,
    accentColor: colors.purple,
    milestones: [
      { id: 'm1', title: 'Define Phase 1 architecture & design tokens', done: true },
      { id: 'm2', title: 'Build polished Expo Router UI prototype', done: true },
      { id: 'm3', title: 'Connect Supabase auth & database schema', done: false },
      { id: 'm4', title: 'Integrate FastAPI AI assistant endpoints', done: false },
    ],
  },
  {
    id: 'goal-2',
    title: 'Run a Sub-25m 5K',
    category: 'Health & Fitness',
    targetDate: 'May 15, 2027',
    progress: 50,
    accentColor: colors.blue,
    milestones: [
      { id: 'm5', title: 'Establish 3x/week running consistency', done: true },
      { id: 'm6', title: 'Complete 4 weeks of zone 2 base building', done: true },
      { id: 'm7', title: 'Add weekly tempo & interval sessions', done: false },
      { id: 'm8', title: 'Run 5K time trial under 25 minutes', done: false },
    ],
  },
  {
    id: 'goal-3',
    title: 'Read 12 Technical & Design Books',
    category: 'Learning',
    targetDate: 'Dec 31, 2027',
    progress: 25,
    accentColor: colors.cyan,
    milestones: [
      { id: 'm9', title: 'Finish book 1–3 with concise notes', done: true },
      { id: 'm10', title: 'Finish book 4–6', done: false },
      { id: 'm11', title: 'Finish book 7–9', done: false },
      { id: 'm12', title: 'Finish book 10–12', done: false },
    ],
  },
];

export const initialEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Weekly Product Sync',
    timeRange: '11:30 – 12:15 PM',
    location: 'Room 4B · Video',
    accentColor: colors.purple,
  },
  {
    id: 'evt-2',
    title: 'Deep Work: Architecture Review',
    timeRange: '2:00 – 3:30 PM',
    location: 'Focus Mode',
    accentColor: colors.blue,
  },
  {
    id: 'evt-3',
    title: 'Evening Run & Mobility',
    timeRange: '6:00 – 6:45 PM',
    location: 'City Park Loop',
    accentColor: colors.success,
  },
];

export const sampleDailyInsight: DailyInsight = {
  tag: 'Sample Insight · Phase 1',
  title: 'Protect your highest-energy block',
  summary:
    'You have one high-priority task and two focus meetings before 4 PM. Once the FastAPI AI backend is connected, this card will generate live briefings from your real schedule and habits.',
  isPreview: true,
};

export const initialAIMessages: AIMessage[] = [
  {
    id: 'ai-welcome',
    role: 'system',
    content:
      'Welcome to the LifeOS Assistant interface. In Phase 1, this screen is a UI prototype ready to connect to your FastAPI AI backend — live responses are intentionally disabled so no fake AI output is shown.',
    timestamp: 'Ready',
  },
];

export const aiQuickPrompts = [
  'Summarize my priorities for today',
  'Suggest a focus schedule around my meetings',
  'Review my habit streaks this week',
  'Draft my evening reflection prompts',
];

export const onboardingSlides = [
  {
    id: 'slide-1',
    badge: 'UNIFIED WORKSPACE',
    title: 'Your entire day,\none calm surface.',
    description:
      'Bring tasks, habits, goals, and upcoming events together in a focused dark-first interface designed for clarity.',
    icon: 'layers-outline',
    accent: colors.purple,
  },
  {
    id: 'slide-2',
    badge: 'MOMENTUM & HABITS',
    title: 'Build consistency\nwithout the noise.',
    description:
      'Track daily habits, visualize streaks, and connect everyday actions to long-term milestones effortlessly.',
    icon: 'flame-outline',
    accent: colors.blue,
  },
  {
    id: 'slide-3',
    badge: 'AI-READY ARCHITECTURE',
    title: 'Built to evolve\nwith your intelligence.',
    description:
      'Phase 1 launches your polished local prototype, cleanly architected for Supabase sync and your FastAPI AI assistant next.',
    icon: 'sparkles-outline',
    accent: colors.cyan,
  },
];
