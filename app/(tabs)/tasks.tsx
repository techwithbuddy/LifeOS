import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AddTaskModal, TaskRow } from '@/src/components/tasks';
import { EmptyState, ScreenHeader } from '@/src/components/ui';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { colors, layout, radius, spacing } from '@/src/theme';

type FilterTab = 'all' | 'today' | 'upcoming' | 'done';

const filters: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'done', label: 'Completed' },
];

export default function TasksScreen() {
  const { tasks, toggleTask, addTask, deleteTask } = useLifeOS();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [modalVisible, setModalVisible] = useState(false);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'today':
        return tasks.filter((t) => t.isToday && !t.completed);
      case 'upcoming':
        return tasks.filter((t) => !t.isToday && !t.completed);
      case 'done':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [filter, tasks]);

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <ScreenHeader
            title="Tasks"
            subtitle={`${pendingCount} open items`}
            rightElement={
              <Pressable
                onPress={() => setModalVisible(true)}
                style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.85 }]}
              >
                <Ionicons name="add" size={22} color={colors.textPrimary} />
              </Pressable>
            }
          />

          <View style={styles.filterRow}>
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setFilter(item.id)}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.list}>
            {filteredTasks.length === 0 ? (
              <EmptyState
                icon="checkmark-done-outline"
                title="Nothing here yet"
                message="Switch filters or tap the + button to add a new task."
              />
            ) : (
              filteredTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </View>
        </View>
      </ScrollView>

      <AddTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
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
  },
  addBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  filterPill: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterPillActive: {
    backgroundColor: colors.purpleSoft,
    borderColor: colors.borderAccent,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterTextActive: {
    color: colors.purpleLight,
  },
  list: {
    gap: spacing.sm + 2,
  },
});
