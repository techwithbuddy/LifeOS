import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Badge, Button } from '@/src/components/ui';
import { onboardingSlides } from '@/src/data/mockData';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { colors, layout, radius, spacing, typography } from '@/src/theme';

const focusOptions = ['Deep Work', 'Health', 'Learning', 'Finance', 'Mindfulness', 'Creativity'];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useLifeOS();
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedFocus, setSelectedFocus] = useState<string[]>([
    'Deep Work',
    'Health',
    'Learning',
  ]);

  const isLast = stepIndex === onboardingSlides.length - 1;
  const slide = onboardingSlides[stepIndex];

  const toggleFocus = (item: string) => {
    setSelectedFocus((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    );
  };

  const handleNext = () => {
    if (isLast) {
      completeOnboarding(selectedFocus);
      router.replace('/(tabs)');
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding(selectedFocus);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={['#12172A', '#0A0D14', '#0A0D14']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.dots}>
            {onboardingSlides.map((s, idx) => (
              <View
                key={s.id}
                style={[styles.dot, idx === stepIndex && styles.dotActive]}
              />
            ))}
          </View>
          <Pressable onPress={handleSkip} hitSlop={10}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.iconOrb, { backgroundColor: `${slide.accent}20`, borderColor: `${slide.accent}45` }]}>
            <Ionicons
              name={slide.icon as keyof typeof Ionicons.glyphMap}
              size={44}
              color={slide.accent}
            />
          </View>

          <Badge label={slide.badge} tone="purple" />

          <Text style={[typography.display, styles.title]}>{slide.title}</Text>
          <Text style={[typography.bodySecondary, styles.description]}>
            {slide.description}
          </Text>

          {isLast ? (
            <View style={styles.focusSection}>
              <Text style={typography.label}>Choose your focus areas</Text>
              <View style={styles.chipWrap}>
                {focusOptions.map((option) => {
                  const active = selectedFocus.includes(option);
                  return (
                    <Pressable
                      key={option}
                      onPress={() => toggleFocus(option)}
                      style={[styles.focusChip, active && styles.focusChipActive]}
                    >
                      <Text
                        style={[
                          styles.focusChipText,
                          active && styles.focusChipTextActive,
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.footer}>
          {stepIndex > 0 ? (
            <Button
              label="Back"
              variant="secondary"
              onPress={() => setStepIndex((prev) => prev - 1)}
              style={styles.backBtn}
            />
          ) : null}
          <Button
            label={isLast ? 'Enter LifeOS' : 'Continue'}
            onPress={handleNext}
            icon="arrow-forward"
            size="lg"
            style={styles.nextBtn}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.base,
    paddingBottom: spacing.xl,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.purple,
  },
  skip: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: spacing.base,
    paddingBottom: spacing.xl,
  },
  iconOrb: {
    width: 92,
    height: 92,
    borderRadius: radius.xl,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 380,
  },
  focusSection: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  focusChip: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  focusChipActive: {
    backgroundColor: colors.purpleSoft,
    borderColor: colors.borderAccent,
  },
  focusChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  focusChipTextActive: {
    color: colors.purpleLight,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backBtn: {
    height: 54,
  },
  nextBtn: {
    flex: 1,
  },
});
