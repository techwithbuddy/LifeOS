import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '@/src/theme';

type BadgeTone = 'neutral' | 'purple' | 'blue' | 'success' | 'warning' | 'danger' | 'cyan';

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

const toneMap: Record<BadgeTone, { bg: string; fg: string }> = {
  neutral: { bg: 'rgba(255,255,255,0.07)', fg: colors.textSecondary },
  purple: { bg: colors.purpleSoft, fg: colors.purpleLight },
  blue: { bg: colors.blueSoft, fg: colors.blueLight },
  success: { bg: colors.successSoft, fg: colors.success },
  warning: { bg: colors.warningSoft, fg: colors.warning },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  cyan: { bg: colors.cyanSoft, fg: colors.cyan },
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const palette = toneMap[tone];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
