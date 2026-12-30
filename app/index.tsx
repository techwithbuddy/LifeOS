
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useAuth } from '@/src/state/AuthContext';
import { colors, radius, spacing, typography } from '@/src/theme';

export default function SplashScreen() {
  const router = useRouter();
  const { session, loading } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;

  const navigateNext = () => {
    if (loading) return;

    if (session) {
      router.replace('/(tabs)');
    } else {
      router.replace('/login');
    }
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 65,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  useEffect(() => {
    if (loading) return;

    const timer = setTimeout(() => {
      navigateNext();
    }, 1500);

    return () => clearTimeout(timer);
  }, [loading, session]);

  return (
    <Pressable
      style={styles.container}
      onPress={navigateNext}
    >
      <LinearGradient
        colors={['#12172A', '#0A0D14', '#0A0D14']}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        style={[
          styles.brandWrap,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <LinearGradient
          colors={colors.gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoMark}
        >
          <Ionicons
            name="aperture-outline"
            size={38}
            color={colors.textPrimary}
          />
        </LinearGradient>

        <View style={styles.textWrap}>
          <Text style={styles.title}>LifeOS</Text>
          <Text style={[typography.bodySecondary, styles.tagline]}>
            Your personal operating system
          </Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={typography.caption}>Phase 1 · Prototype</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandWrap: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  logoMark: {
    width: 82,
    height: 82,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.purple,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 10,
  },
  textWrap: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: -1.2,
    color: colors.textPrimary,
  },
  tagline: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  footer: {
    position: 'absolute',
    bottom: 44,
  },
});
