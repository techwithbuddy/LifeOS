import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { checkBackendHealth } from '@/src/services/api';
import {
  AIInsightCard,
  DailyProgressCard,
  QuickActionsRow,
  UpcomingEventsCard,
} from '@/src/components/dashboard';
import { AddTaskModal, TaskRow } from '@/src/components/tasks';
import { Card, ProgressBar } from '@/src/components/ui';
import { sampleDailyInsight } from '@/src/data/mockData';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { colors, layout, radius, spacing, typography } from '@/src/theme';
import { formatFullDate, getTimeOfDayGreeting } from '@/src/utils/date';

export default function DashboardScreen() {
  const router = useRouter();
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [backendStatus, setBackendStatus] = useState<
    'checking' | 'connected' | 'disconnected'
  >('checking');

  useEffect(() => {
    let mounted = true;

    checkBackendHealth()
      .then(() => {
        if (mounted) setBackendStatus('connected');
      })
      .catch(() => {
        if (mounted) setBackendStatus('disconnected');
      });

    return () => {
      mounted = false;
    };
  }, []);

  const {
    profile,
    tasks,
    toggleTask,
    addTask,
    events,
    dailyProgressPercent,
    todayTasksCompleted,
    todayTasksTotal,
    habitsCompletedToday,
    habitsTotal,
  } = useLifeOS();

  const todayTasks = tasks.filter((t) => t.isToday).slice(0, 4);
  const habitPercent =
    habitsTotal > 0 ? Math.round((habitsCompletedToday / habitsTotal) * 100) : 0;

  const greeting = getTimeOfDayGreeting();
  const dateLabel = formatFullDate();
  const firstName = profile.name.split(' ')[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={typography.caption}>{dateLabel}</Text>
              <Text style={typography.h1}>
                {greeting}, {firstName}
              </Text>
            </View>
            <Pressable
              onPress={() => router.push('/(tabs)/profile')}
              style={({ pressed }) => [styles.avatar, pressed && { opacity: 0.8 }]}
            >
              <Text style={styles.avatarText}>{profile.initials}</Text>
            </Pressable>
          </View>

          {/* Daily Progress Hero */}
          <DailyProgressCard

            percent={dailyProgressPercent}
            tasksCompleted={todayTasksCompleted}
            tasksTotal={todayTasksTotal}
            habitsCompleted={habitsCompletedToday}
            habitsTotal={habitsTotal}
          />


          {/* Quick Actions */}
          <QuickActionsRow
            actions={[
              {
                id: 'qa-task',
                label: 'New Task',
                icon: 'add-circle-outline',
                tint: colors.purpleLight,
                bg: colors.purpleSoft,
                onPress: () => setAddModalOpen(true),
              },
              {
                id: 'qa-ai',
                label: 'Ask AI',
                icon: 'sparkles-outline',
                tint: colors.blueLight,
                bg: colors.blueSoft,
                onPress: () => router.push('/(tabs)/ai'),
              },
              {
                id: 'qa-habits',
                label: 'Habits',
                icon: 'flame-outline',
                tint: colors.success,
                bg: colors.successSoft,
                onPress: () => router.push('/(tabs)/habits'),
              },
              {
                id: 'qa-goals',
                label: 'Goals',
                icon: 'flag-outline',
                tint: colors.cyan,
                bg: colors.cyanSoft,
                onPress: () => router.push('/goals'),
              },
            ]}
          />

          {/* AI Daily Insight */}
          <AIInsightCard
            insight={sampleDailyInsight}
            onPress={() => router.push('/(tabs)/ai')}
          />

          {/* Today's Tasks */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={typography.h2}>Today&apos;s Tasks</Text>
              <Pressable onPress={() => router.push('/(tabs)/tasks')}>
                <Text style={styles.link}>See all</Text>
              </Pressable>
            </View>
            <View style={styles.stack}>
              {todayTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  compact
                />
              ))}
            </View>
          </View>

          {/* Habit Completion */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={typography.h2}>Habit Completion</Text>
              <Pressable onPress={() => router.push('/(tabs)/habits')}>
                <Text style={styles.link}>Track</Text>
              </Pressable>
            </View>
            <Card style={styles.habitSummaryCard}>
              <View style={styles.habitRow}>
                <Text style={typography.h3}>
                  {habitsCompletedToday} of {habitsTotal} completed
                </Text>
                <Text style={styles.habitPercent}>{habitPercent}%</Text>
              </View>
              <ProgressBar progress={habitPercent} height={8} />
              <Text style={typography.caption}>
                Consistent daily check-ins build momentum toward your goals.
              </Text>
            </Card>
          </View>

          {/* Upcoming Events */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={typography.h2}>Upcoming Events</Text>
              <Text style={typography.caption}>{events.length} today</Text>
            </View>
            <UpcomingEventsCard events={events} />
          </View>
        </View>
      </ScrollView>

      <AddTaskModal
        visible={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={addTask}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: spacing.xxxl,
  },
  container: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    gap: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.purpleSoft,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.purpleLight,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.purpleLight,
  },
  stack: {
    gap: spacing.sm,
  },
  habitSummaryCard: {
    gap: spacing.md,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  habitPercent: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.blueLight,
  },
  backendStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
  },

  backendStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
