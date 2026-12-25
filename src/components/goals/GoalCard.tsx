import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card, ProgressBar } from '@/src/components/ui';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { Goal } from '@/src/types';

interface GoalCardProps {
  goal: Goal;
  onToggleMilestone: (goalId: string, milestoneId: string) => void;
}

export function GoalCard({ goal, onToggleMilestone }: GoalCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Badge label={goal.category} tone="purple" />
          <Text style={[typography.h2, styles.title]}>{goal.title}</Text>
          <Text style={typography.caption}>Target · {goal.targetDate}</Text>
        </View>
        <Text style={[styles.percent, { color: goal.accentColor }]}>
          {goal.progress}%
        </Text>
      </View>

      <ProgressBar progress={goal.progress} height={8} color={goal.accentColor} />

      <View style={styles.milestones}>
        {goal.milestones.map((m) => (
          <Pressable
            key={m.id}
            onPress={() => onToggleMilestone(goal.id, m.id)}
            style={({ pressed }) => [styles.milestoneRow, pressed && { opacity: 0.75 }]}
          >
            <View
              style={[
                styles.dot,
                m.done && { backgroundColor: goal.accentColor, borderColor: goal.accentColor },
              ]}
            >
              {m.done ? (
                <Ionicons name="checkmark" size={11} color={colors.textInverse} />
              ) : null}
            </View>
            <Text style={[styles.milestoneText, m.done && styles.milestoneDone]}>
              {m.title}
            </Text>
          </Pressable>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.base,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
    gap: spacing.xs + 2,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
  },
  percent: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  milestones: {
    gap: spacing.sm + 2,
    paddingTop: spacing.xs,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
  },
  milestoneDone: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
});
