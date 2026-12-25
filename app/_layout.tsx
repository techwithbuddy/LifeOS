
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LifeOSProvider } from '@/src/state/LifeOSContext';
import { colors } from '@/src/theme';
import { testBackendConnection } from '@/src/services/api';

export default function RootLayout() {
  useEffect(() => {
    testBackendConnection();
  }, []);

  return (
    <SafeAreaProvider>
      <LifeOSProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'fade',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="goals"
            options={{
              animation: 'slide_from_right',
            }}
          />
        </Stack>
      </LifeOSProvider>
    </SafeAreaProvider>
  );
}
