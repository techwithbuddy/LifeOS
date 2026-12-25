import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { colors, layout, radius } from '@/src/theme';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'accent';
  noPadding?: boolean;
}

export function Card({
  variant = 'default',
  noPadding = false,
  style,
  children,
  ...rest
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variant === 'elevated' && styles.elevated,
        variant === 'accent' && styles.accent,
        !noPadding && styles.padded,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  elevated: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.borderStrong,
  },
  accent: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.borderAccent,
  },
  padded: {
    padding: layout.cardPadding,
  },
});
