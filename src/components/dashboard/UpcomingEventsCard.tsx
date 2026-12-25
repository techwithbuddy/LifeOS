import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/src/components/ui';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { CalendarEvent } from '@/src/types';

interface UpcomingEventsCardProps {
  events: CalendarEvent[];
}

export function UpcomingEventsCard({ events }: UpcomingEventsCardProps) {
  return (
    <Card style={styles.card}>
      {events.map((event, index) => (
        <View
          key={event.id}
          style={[
            styles.row,
            index < events.length - 1 && styles.rowBorder,
          ]}
        >
          <View style={[styles.bar, { backgroundColor: event.accentColor }]} />
          <View style={styles.info}>
            <Text style={typography.h3} numberOfLines={1}>
              {event.title}
            </Text>
            <Text style={typography.caption}>
              {event.timeRange} · {event.location}
            </Text>
          </View>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.base,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  bar: {
    width: 3,
    height: 34,
    borderRadius: radius.full,
  },
  info: {
    flex: 1,
    gap: 2,
  },
});
