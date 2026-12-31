import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { TaskCategory, TaskPriority } from '@/src/types';

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    notes?: string;
    category: TaskCategory;
    priority: TaskPriority;
    dueLabel: string;
    isToday: boolean;
  }) => Promise<void>;
}

const categories: TaskCategory[] = ['Work', 'Personal', 'Health', 'Learning', 'Finance'];
const priorities: TaskPriority[] = ['high', 'medium', 'low'];

export function AddTaskModal({ visible, onClose, onSubmit }: AddTaskModalProps) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Work');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [isToday, setIsToday] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSave = async () => {
    if (!title.trim() || saving) return;

    setSaving(true);
    setErrorMessage('');

    try {
      await onSubmit({
        title: title.trim(),
        notes: notes.trim() || undefined,
        category,
        priority,
        dueLabel: isToday ? 'Today' : 'Upcoming',
        isToday,
      });

      setTitle('');
      setNotes('');
      setCategory('Work');
      setPriority('medium');
      setIsToday(true);

      onClose();
    } catch (error) {
      console.error('Task creation failed:', error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to save task. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={typography.h2}>New Task</Text>
            <Pressable onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
            <View style={styles.field}>
              <Text style={typography.label}>Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="What needs to get done?"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
                autoFocus
              />
            </View>

            <View style={styles.field}>
              <Text style={typography.label}>Notes (optional)</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Add context or next step..."
                placeholderTextColor={colors.textMuted}
                style={[styles.input, styles.textArea]}
                multiline
              />
            </View>

            <View style={styles.field}>
              <Text style={typography.label}>Category</Text>
              <View style={styles.chipRow}>
                {categories.map((cat) => (
                  <Pressable
                    key={cat}
                    onPress={() => setCategory(cat)}
                    style={[styles.chip, category === cat && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
                      {cat}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={typography.label}>Priority</Text>
              <View style={styles.chipRow}>
                {priorities.map((p) => (
                  <Pressable
                    key={p}
                    onPress={() => setPriority(p)}
                    style={[styles.chip, priority === p && styles.chipActive]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        styles.capitalize,
                        priority === p && styles.chipTextActive,
                      ]}
                    >
                      {p}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={typography.label}>Schedule</Text>
              <View style={styles.chipRow}>
                <Pressable
                  onPress={() => setIsToday(true)}
                  style={[styles.chip, isToday && styles.chipActive]}
                >
                  <Text style={[styles.chipText, isToday && styles.chipTextActive]}>Today</Text>
                </Pressable>
                <Pressable
                  onPress={() => setIsToday(false)}
                  style={[styles.chip, !isToday && styles.chipActive]}
                >
                  <Text style={[styles.chipText, !isToday && styles.chipTextActive]}>Upcoming</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>

          {errorMessage ? (
            <Text style={{ color: '#EF4444', fontSize: 13 }}>
              {errorMessage}
            </Text>
          ) : null}

          <Button
            label={saving ? 'Saving...' : 'Add Task'}
            onPress={handleSave}
            disabled={!title.trim() || saving}
            icon="add-circle-outline"
            iconPosition="left"
            size="lg"
            fullWidth
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  sheet: {
    backgroundColor: colors.backgroundSecondary,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    maxHeight: '85%',
    gap: spacing.base,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
    marginBottom: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  body: {
    gap: spacing.base,
    paddingBottom: spacing.sm,
  },
  field: {
    gap: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    fontSize: 15,
    color: colors.textPrimary,
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: 'top',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.purpleSoft,
    borderColor: colors.borderAccent,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.purpleLight,
    fontWeight: '600',
  },
  capitalize: {
    textTransform: 'capitalize',
  },
});
