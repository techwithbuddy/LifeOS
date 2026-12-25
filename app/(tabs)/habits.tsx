import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { HabitCard } from '@/src/components/habits';
import { Card, ProgressBar, ScreenHeader } from '@/src/components/ui';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { colors, layout, radius, spacing, typography } from '@/src/theme';

export default function HabitsScreen() {
  const router = useRouter();
  const { habits, toggleHabitToday, habitsCompletedToday, habitsTotal } = useLifeOS();

  const completionPercent =
    habitsTotal > 0 ? Math.round((habitsCompletedToday / habitsTotal) * 100) : 0;

  const bestStreak = habits.reduce((max, h) => Math.max(max, h.bestStreak), 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <ScreenHeader
            title="Habits"
            subtitle="Tap any card to check in"
            rightElement={
              <Pressable
                onPress={() => router.push('/goals')}
                style={({ pressed }) => [styles.goalsBtn, pressed && { opacity: 0.8 }]}
              >
                <Ionicons name="flag-outline" size={16} color={colors.purpleLight} />
                <Text style={styles.goalsBtnText}>Goals</Text>
              </Pressable>
            }
          />

          <Card variant="accent" style={styles.summaryCard}>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>
                  {habitsCompletedToday}/{habitsTotal}
                </Text>
                <Text style={typography.caption}>Done Today</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.purpleLight }]}>
                  {completionPercent}%
                </Text>
                <Text style={typography.caption}>Daily Rate</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.success }]}>
                  {bestStreak}d
                </Text>
                <Text style={typography.caption}>Best Streak</Text>
              </View>
            </View>
            <ProgressBar progress={completionPercent} height={8} />
          </Card>

          <View style={styles.list}>
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={toggleHabitToday}
              />
            ))}
          </View>
        </View>
      </ScrollView>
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
  goalsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.purpleSoft,
    borderWidth: 1,
    borderColor: colors.borderAccent,
  },
  goalsBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.purpleLight,
  },
  summaryCard: {
    gap: spacing.base,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: colors.borderStrong,
  },
  list: {
    gap: spacing.md,
  },
});
