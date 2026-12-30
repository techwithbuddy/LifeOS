import { AuthProvider } from '@/src/state/AuthContext';
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LifeOSProvider } from '@/src/state/LifeOSContext';
import { colors } from '@/src/theme';
import { testBackendConnection } from '@/src/services/api';
import AuthGuard from '@/src/state/AuthGuard';

export default function RootLayout() {
  useEffect(() => {
    testBackendConnection();
  }, []);

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <LifeOSProvider>
          <AuthGuard>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
                animation: 'fade',
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="login" />
              <Stack.Screen name="signup" />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="goals"
                options={{
                  animation: 'slide_from_right',
                }}
              />
            </Stack>
          </AuthGuard>
        </LifeOSProvider>
      </AuthProvider>

    </SafeAreaProvider>
  );
}
