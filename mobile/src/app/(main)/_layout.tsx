import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="home" />
      <Stack.Screen name="driver/index" />
      <Stack.Screen name="driver/create" />
      <Stack.Screen name="driver/[tripId]" />
      <Stack.Screen name="passenger/index" />
      <Stack.Screen name="passenger/create" />
      <Stack.Screen name="passenger/[requestId]" />
    </Stack>
  );
}
