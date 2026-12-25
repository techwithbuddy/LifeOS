import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { Habit } from '@/src/types';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

const dayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function HabitCard({ habit, onToggle }: HabitCardProps) {
  return (
    <Pressable
      onPress={() => onToggle(habit.id)}
      style={({ pressed }) => [
        styles.card,
        habit.completedToday && { borderColor: `${habit.accentColor}55` },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: `${habit.accentColor}22` }]}>
          <Ionicons
            name={habit.icon as keyof typeof Ionicons.glyphMap}
            size={20}
            color={habit.accentColor}
          />
        </View>

        <View style={styles.info}>
          <Text style={typography.h3}>{habit.title}</Text>
          <Text style={typography.caption}>
            {habit.subtitle} · {habit.streak} day streak
          </Text>
        </View>

        <View
          style={[
            styles.checkCircle,
            habit.completedToday && {
              backgroundColor: habit.accentColor,
              borderColor: habit.accentColor,
            },
          ]}
        >
          {habit.completedToday ? (
            <Ionicons name="checkmark" size={16} color={colors.textInverse} />
          ) : null}
        </View>
      </View>

      <View style={styles.weekRow}>
        {habit.weekHistory.map((done, idx) => (
          <View key={idx} style={styles.dayItem}>
            <View
              style={[
                styles.dayDot,
                done && { backgroundColor: habit.accentColor },
                idx === 6 && !done && styles.todayOutline,
              ]}
            />
            <Text style={[styles.dayLabel, idx === 6 && styles.todayLabel]}>
              {dayLetters[idx]}
            </Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.base,
    gap: spacing.md,
  },
  pressed: {
    opacity: 0.88,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    borderWidth: 1.8,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.xs,
  },
  dayItem: {
    alignItems: 'center',
    gap: 5,
  },
  dayDot: {
    width: 24,
    height: 7,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  todayOutline: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
  },
  todayLabel: {
    color: colors.textPrimary,
  },
});
