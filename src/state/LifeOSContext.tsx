import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAuth } from '@/src/state/AuthContext';

import {
  fetchTasks,
  createTask,
  updateTaskStatus,
  removeTask,
} from '@/src/services/taskService';
import * as Haptics from 'expo-haptics';
import {
  initialAIMessages,
  initialEvents,
  initialGoals,
  initialHabits,
  initialTasks,
  initialUserProfile,
} from '@/src/data/mockData';
import { sendAssistantPrompt } from '@/src/services/aiService';
import type {
  AIMessage,
  CalendarEvent,
  Goal,
  Habit,
  Task,
  TaskCategory,
  TaskPriority,
  UserProfile,
} from '@/src/types';
import { formatShortTime } from '@/src/utils/date';

interface NewTaskInput {
  title: string;
  notes?: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueLabel?: string;
  isToday?: boolean;
}

interface NewHabitInput {
  title: string;
  subtitle: string;
  targetPerDay: string;
  accentColor: string;
  icon: string;
}

interface LifeOSContextValue {
  hasCompletedOnboarding: boolean;
  completeOnboarding: (focusAreas?: string[]) => void;
  resetOnboarding: () => void;

  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;

  tasks: Task[];
toggleTask: (id: string) => Promise<void>;
addTask: (input: NewTaskInput) => Promise<void>;
deleteTask: (id: string) => Promise<void>;

  habits: Habit[];
  toggleHabitToday: (id: string) => void;
  addHabit: (input: NewHabitInput) => void;

  goals: Goal[];
  toggleGoalMilestone: (goalId: string, milestoneId: string) => void;

  events: CalendarEvent[];

  aiMessages: AIMessage[];
  sendPromptToAssistant: (prompt: string) => Promise<void>;
  clearAIMessages: () => void;

  dailyProgressPercent: number;
  todayTasksCompleted: number;
  todayTasksTotal: number;
  habitsCompletedToday: number;
  habitsTotal: number;
}

const LifeOSContext = createContext<LifeOSContextValue | null>(null);

export function LifeOSProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(initialUserProfile);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [events] = useState<CalendarEvent[]>(initialEvents);
  const [aiMessages, setAIMessages] = useState<AIMessage[]>(initialAIMessages);
useEffect(() => {
  let active = true;

  async function loadTasks() {
    if (authLoading) return;

    if (!user) {
      setTasks([]);
      return;
    }

    try {
      const savedTasks = await fetchTasks(user.id);

      if (active) {
        setTasks(savedTasks);
      }
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  }

  loadTasks();

  return () => {
    active = false;
  };
}, [user?.id, authLoading]);
  const triggerHaptic = useCallback(
    (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
      if (!profile.hapticsEnabled) return;
      Haptics.impactAsync(style).catch(() => {});
    },
    [profile.hapticsEnabled]
  );

  const completeOnboarding = useCallback(
    (focusAreas?: string[]) => {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      if (focusAreas && focusAreas.length > 0) {
        setProfile((prev) => ({ ...prev, focusAreas }));
      }
      setHasCompletedOnboarding(true);
    },
    [triggerHaptic]
  );

  const resetOnboarding = useCallback(() => {
    setHasCompletedOnboarding(false);
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

 const toggleTask = useCallback(
  async (id: string) => {
    if (!user) throw new Error('Please log in first.');

    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const nextCompleted = !task.completed;

    await updateTaskStatus(user.id, id, nextCompleted);

    setTasks((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: nextCompleted }
          : item
      )
    );

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
  },
  [user, tasks, triggerHaptic]
);

const addTask = useCallback(
  async (input: NewTaskInput) => {
    if (!user) throw new Error('Please log in first.');

    const newTask = await createTask(user.id, {
      ...input,
      dueLabel: input.dueLabel ?? 'Today',
      isToday: input.isToday ?? true,
    });

    setTasks((prev) => [newTask, ...prev]);

    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
  },
  [user, triggerHaptic]
);

const deleteTask = useCallback(
  async (id: string) => {
    if (!user) throw new Error('Please log in first.');

    await removeTask(user.id, id);

    setTasks((prev) => prev.filter((task) => task.id !== id));

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
  },
  [user, triggerHaptic]
);
  const toggleHabitToday = useCallback(
    (id: string) => {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
      setHabits((prev) =>
        prev.map((habit) => {
          if (habit.id !== id) return habit;
          const nextCompleted = !habit.completedToday;
          const nextStreak = nextCompleted
            ? habit.streak + 1
            : Math.max(0, habit.streak - 1);
          const nextHistory = [...habit.weekHistory];
          nextHistory[nextHistory.length - 1] = nextCompleted;
          return {
            ...habit,
            completedToday: nextCompleted,
            streak: nextStreak,
            bestStreak: Math.max(habit.bestStreak, nextStreak),
            weekHistory: nextHistory,
          };
        })
      );
    },
    [triggerHaptic]
  );

  const addHabit = useCallback(
    (input: NewHabitInput) => {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      const newHabit: Habit = {
        id: `habit-${Date.now()}`,
        title: input.title.trim(),
        subtitle: input.subtitle.trim() || 'Daily routine',
        targetPerDay: input.targetPerDay.trim() || '1x daily',
        accentColor: input.accentColor,
        icon: input.icon,
        streak: 0,
        bestStreak: 0,
        completedToday: false,
        weekHistory: [false, false, false, false, false, false, false],
      };
      setHabits((prev) => [newHabit, ...prev]);
    },
    [triggerHaptic]
  );

  const toggleGoalMilestone = useCallback(
    (goalId: string, milestoneId: string) => {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
      setGoals((prev) =>
        prev.map((goal) => {
          if (goal.id !== goalId) return goal;
          const milestones = goal.milestones.map((m) =>
            m.id === milestoneId ? { ...m, done: !m.done } : m
          );
          const doneCount = milestones.filter((m) => m.done).length;
          const progress =
            milestones.length > 0
              ? Math.round((doneCount / milestones.length) * 100)
              : 0;
          return { ...goal, milestones, progress };
        })
      );
    },
    [triggerHaptic]
  );

  const sendPromptToAssistant = useCallback(
    async (prompt: string) => {
      const trimmed = prompt.trim();
      if (!trimmed) return;
      triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
      const timestamp = formatShortTime();
      const userMsg: AIMessage = {
        id: `msg-user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp,
      };
      setAIMessages((prev) => [...prev, userMsg]);

      const response = await sendAssistantPrompt({
        prompt: trimmed,
        context: {
          pendingTaskCount: tasks.filter((t) => !t.completed).length,
          completedHabitsToday: habits.filter((h) => h.completedToday).length,
          totalHabits: habits.length,
        },
      });

      const systemMsg: AIMessage = {
        id: `msg-sys-${Date.now() + 1}`,
        role: 'system',
        content: response.message,
        timestamp: formatShortTime(),
      };
      setAIMessages((prev) => [...prev, systemMsg]);
    },
    [habits, tasks, triggerHaptic]
  );

  const clearAIMessages = useCallback(() => {
    setAIMessages(initialAIMessages);
  }, []);

  const derived = useMemo(() => {
    const todayTasks = tasks.filter((t) => t.isToday);
    const todayTasksCompleted = todayTasks.filter((t) => t.completed).length;
    const todayTasksTotal = todayTasks.length;
    const habitsCompletedToday = habits.filter((h) => h.completedToday).length;
    const habitsTotal = habits.length;
    const totalItems = todayTasksTotal + habitsTotal;
    const completedItems = todayTasksCompleted + habitsCompletedToday;
    const dailyProgressPercent =
      totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return {
      dailyProgressPercent,
      todayTasksCompleted,
      todayTasksTotal,
      habitsCompletedToday,
      habitsTotal,
    };
  }, [habits, tasks]);

  const value = useMemo<LifeOSContextValue>(
    () => ({
      hasCompletedOnboarding,
      completeOnboarding,
      resetOnboarding,
      profile,
      updateProfile,
      tasks,
      toggleTask,
      addTask,
      deleteTask,
      habits,
      toggleHabitToday,
      addHabit,
      goals,
      toggleGoalMilestone,
      events,
      aiMessages,
      sendPromptToAssistant,
      clearAIMessages,
      ...derived,
    }),
    [
      hasCompletedOnboarding,
      completeOnboarding,
      resetOnboarding,
      profile,
      updateProfile,
      tasks,
      toggleTask,
      addTask,
      deleteTask,
      habits,
      toggleHabitToday,
      addHabit,
      goals,
      toggleGoalMilestone,
      events,
      aiMessages,
      sendPromptToAssistant,
      clearAIMessages,
      derived,
    ]
  );

  return (
    <LifeOSContext.Provider value={value}>{children}</LifeOSContext.Provider>
  );
}

export function useLifeOS(): LifeOSContextValue {
  const ctx = useContext(LifeOSContext);
  if (!ctx) {
    throw new Error('useLifeOS must be used within a LifeOSProvider');
  }
  return ctx;
}
