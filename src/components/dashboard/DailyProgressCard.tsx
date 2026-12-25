import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ProgressRing } from '@/src/components/ui';
import { colors, radius, spacing, typography } from '@/src/theme';

interface DailyProgressCardProps {
  percent: number;
  tasksCompleted: number;
  tasksTotal: number;
  habitsCompleted: number;
  habitsTotal: number;
}

export function DailyProgressCard({
  percent,
  tasksCompleted,
  tasksTotal,
  habitsCompleted,
  habitsTotal,
}: DailyProgressCardProps) {
  return (
    <LinearGradient
      colors={colors.gradients.heroCard}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.left}>
        <Text style={typography.label}>Daily Progress</Text>
        <Text style={[typography.h2, styles.headline]}>
          {percent >= 80
            ? 'Strong momentum today'
            : percent >= 40
            ? 'Steady pace forward'
            : 'Ready for a focused day'}
        </Text>

        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>
              {tasksCompleted}/{tasksTotal}
            </Text>
            <Text style={styles.metricLabel}>Tasks</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metric}>
            <Text style={styles.metricValue}>
              {habitsCompleted}/{habitsTotal}
            </Text>
            <Text style={styles.metricLabel}>Habits</Text>
          </View>
        </View>
      </View>

      <ProgressRing progress={percent} size={94} strokeWidth={9}>
        <Text style={styles.percentText}>{percent}%</Text>
      </ProgressRing>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    gap: spacing.base,
  },
  left: {
    flex: 1,
    gap: spacing.sm,
  },
  headline: {
    lineHeight: 25,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    marginTop: spacing.xs,
  },
  metric: {
    gap: 1,
  },
  metricValue: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metricLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  divider: {
    width: 1,
    height: 26,
    backgroundColor: colors.borderStrong,
  },
  percentText: {
    fontSize: 21,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
});
