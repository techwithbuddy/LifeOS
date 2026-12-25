import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '@/src/theme';
import type { DailyInsight } from '@/src/types';

interface AIInsightCardProps {
  insight: DailyInsight;
  onPress: () => void;
}

export function AIInsightCard({ insight, onPress }: AIInsightCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [pressed && styles.pressed]}>
      <LinearGradient
        colors={colors.gradients.brandSubtle}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.topRow}>
          <View style={styles.tagRow}>
            <View style={styles.iconWrap}>
              <Ionicons name="sparkles" size={14} color={colors.purpleLight} />
            </View>
            <Text style={styles.tag}>{insight.tag}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
        </View>
        <Text style={typography.h3}>{insight.title}</Text>
        <Text style={typography.bodySecondary}>{insight.summary}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: spacing.base,
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.purpleLight,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});
