import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

/**
 * Tanvion.net — Mobile App Root Layout
 *
 * In Phase 09 this will be expanded with auth flow, offline sync,
 * and full field engineer screens.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: 'Login' }} />
      </Stack>
    </>
  );
}