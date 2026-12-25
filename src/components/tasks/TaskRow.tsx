import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge } from '@/src/components/ui';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { Task, TaskPriority } from '@/src/types';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

const priorityTone: Record<TaskPriority, 'danger' | 'warning' | 'neutral'> = {
  high: 'danger',
  medium: 'warning',
  low: 'neutral',
};

export function TaskRow({ task, onToggle, onDelete, compact = false }: TaskRowProps) {
  return (
    <Pressable
      onPress={() => onToggle(task.id)}
      style={({ pressed }) => [
        styles.container,
        compact && styles.compact,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.checkbox,
          task.completed && styles.checkboxDone,
        ]}
      >
        {task.completed ? (
          <Ionicons name="checkmark" size={14} color={colors.textPrimary} />
        ) : null}
      </View>

      <View style={styles.content}>
        <Text
          style={[
            typography.body,
            styles.title,
            task.completed && styles.titleDone,
          ]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={typography.caption}>{task.dueLabel}</Text>
          <View style={styles.dot} />
          <Text style={typography.caption}>{task.category}</Text>
          {!compact ? (
            <Badge label={task.priority} tone={priorityTone[task.priority]} />
          ) : null}
        </View>
        {!compact && task.notes ? (
          <Text style={[typography.caption, styles.notes]} numberOfLines={2}>
            {task.notes}
          </Text>
        ) : null}
      </View>

      {onDelete ? (
        <Pressable
          onPress={() => onDelete(task.id)}
          hitSlop={10}
          style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.6 }]}
        >
          <Ionicons name="trash-outline" size={17} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.base,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  compact: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  pressed: {
    opacity: 0.85,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radius.full,
    borderWidth: 1.8,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxDone: {
    backgroundColor: colors.purple,
    borderColor: colors.purple,
  },
  content: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontWeight: '500',
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: radius.full,
    backgroundColor: colors.textMuted,
  },
  notes: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 4,
    marginTop: 1,
  },
});
