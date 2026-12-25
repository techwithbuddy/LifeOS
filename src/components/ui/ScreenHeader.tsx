import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, typography } from '@/src/theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
}

export function ScreenHeader({ title, subtitle, rightElement }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {subtitle ? <Text style={[typography.caption, styles.subtitle]}>{subtitle}</Text> : null}
        <Text style={typography.h1}>{title}</Text>
      </View>
      {rightElement ? <View style={styles.right}>{rightElement}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  left: {
    flex: 1,
    gap: 2,
  },
  subtitle: {
    textTransform: 'none',
    letterSpacing: 0.1,
  },
  right: {
    flexShrink: 0,
  },
});
