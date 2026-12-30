import React from 'react';
import { Alert } from 'react-native';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card, ScreenHeader } from '@/src/components/ui';
import { aiServiceConfig } from '@/src/services/aiService';
import { supabaseConfig } from '@/src/services/supabaseConfig';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { signOut } from '@/src/services/authService';
import { useAuth } from '@/src/state/AuthContext';
import { colors, layout, radius, spacing, typography } from '@/src/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile, resetOnboarding, goals } = useLifeOS();
  const { user } = useAuth();

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'LifeOS User';

  const displayEmail = user?.email || '';

  const initials = displayName
    .split(' ')
    .map((part: string) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace('/login');
    } catch (error) {
      Alert.alert(
        'Logout Failed',
        error instanceof Error ? error.message : 'Please try again.'
      );
    }
  };

  const handleReplayOnboarding = () => {
    resetOnboarding();
    router.replace('/onboarding');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <ScreenHeader title="Profile" subtitle="Account & preferences" />

          {/* Identity Card */}
          <Card variant="accent" style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={typography.h2}>{displayName}</Text>
              <Text style={typography.bodySecondary}>LifeOS Member</Text>
              <Text style={typography.caption}>{displayEmail}</Text>
            </View>
          </Card>

          {/* Focus Areas */}
          <View style={styles.section}>
            <Text style={typography.label}>Focus Areas</Text>
            <View style={styles.focusRow}>
              {profile.focusAreas.map((area) => (
                <Badge key={area} label={area} tone="purple" />
              ))}
            </View>
          </View>

          {/* Shortcuts */}
          <View style={styles.section}>
            <Text style={typography.label}>Workspace</Text>
            <Card noPadding>
              <Pressable
                onPress={() => router.push('/goals')}
                style={({ pressed }) => [styles.row, styles.rowBorder, pressed && styles.pressed]}
              >
                <View style={styles.rowLeft}>
                  <Ionicons name="flag-outline" size={20} color={colors.cyan} />
                  <Text style={typography.body}>Goals & Milestones</Text>
                </View>
                <View style={styles.rowRight}>
                  <Text style={typography.caption}>{goals.length} active</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                </View>
              </Pressable>

              <Pressable
                onPress={handleReplayOnboarding}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <View style={styles.rowLeft}>
                  <Ionicons name="play-circle-outline" size={20} color={colors.purpleLight} />
                  <Text style={typography.body}>Replay Onboarding</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </Pressable>
            </Card>
          </View>

          {/* Preferences */}
          <View style={styles.section}>
            <Text style={typography.label}>Preferences</Text>
            <Card noPadding>
              <View style={[styles.row, styles.rowBorder]}>
                <View style={styles.rowLeft}>
                  <Ionicons name="notifications-outline" size={20} color={colors.blueLight} />
                  <Text style={typography.body}>Daily Briefing</Text>
                </View>
                <Switch
                  value={profile.notificationsEnabled}
                  onValueChange={(value) => updateProfile({ notificationsEnabled: value })}
                  trackColor={{ false: colors.surfaceHighlight, true: colors.purple }}
                  thumbColor={colors.textPrimary}
                />
              </View>

              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <Ionicons name="phone-portrait-outline" size={20} color={colors.success} />
                  <Text style={typography.body}>Haptic Feedback</Text>
                </View>
                <Switch
                  value={profile.hapticsEnabled}
                  onValueChange={(value) => updateProfile({ hapticsEnabled: value })}
                  trackColor={{ false: colors.surfaceHighlight, true: colors.purple }}
                  thumbColor={colors.textPrimary}
                />
              </View>
            </Card>
          </View>

          {/* Future Backend Status */}
          <View style={styles.section}>
            <Text style={typography.label}>Integrations (Phase 2)</Text>
            <Card noPadding>
              <View style={[styles.row, styles.rowBorder]}>
                <View style={styles.rowLeft}>
                  <Ionicons name="server-outline" size={20} color={colors.textSecondary} />
                  <Text style={typography.body}>Supabase Auth & DB</Text>
                </View>
                <Badge
                  label={supabaseConfig.isConfigured ? 'Connected' : 'Pending'}
                  tone={supabaseConfig.isConfigured ? 'success' : 'neutral'}
                />
              </View>

              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <Ionicons name="sparkles-outline" size={20} color={colors.textSecondary} />
                  <Text style={typography.body}>FastAPI AI Engine</Text>
                </View>
                <Badge
                  label={aiServiceConfig.endpointConfigured ? 'Connected' : 'Pending'}
                  tone={aiServiceConfig.endpointConfigured ? 'success' : 'neutral'}
                />
              </View>
            </Card>
          </View>

          <Text style={[typography.caption, styles.version]}>

            <Card noPadding>
              <Pressable
                onPress={handleLogout}
                style={({ pressed }) => [
                  styles.row,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.rowLeft}>
                  <Ionicons
                    name="log-out-outline"
                    size={20}
                    color={colors.danger}
                  />
                  <Text style={[typography.body, { color: colors.danger }]}>
                    Log Out
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={colors.textMuted}
                />
              </Pressable>
            </Card>

            LifeOS v1.0.0 · Phase 1 Prototype (Mock Data)
          </Text>
        </View>
      </ScrollView>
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
    gap: spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.purpleSoft,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.purpleLight,
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  section: {
    gap: spacing.sm,
  },
  focusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.base,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  pressed: {
    backgroundColor: colors.surfaceElevated,
  },
  version: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
