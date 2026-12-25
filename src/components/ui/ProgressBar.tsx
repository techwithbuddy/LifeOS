import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius } from '@/src/theme';

interface ProgressBarProps {
  progress: number; // 0..100
  height?: number;
  color?: string;
}

export function ProgressBar({ progress, height = 7, color }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <View style={[styles.track, { height, borderRadius: radius.full }]}>
      {color ? (
        <View
          style={[
            styles.fill,
            {
              width: `${clamped}%`,
              height,
              backgroundColor: color,
              borderRadius: radius.full,
            },
          ]}
        />
      ) : (
        <LinearGradient
          colors={colors.gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.fill,
            {
              width: `${clamped}%`,
              height,
              borderRadius: radius.full,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  fill: {
    minWidth: 0,
  },
});
