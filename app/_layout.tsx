import { Stack } from "expo-router";
import { HabitProvider } from "../context/HabitContext";

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  return (
    <HabitProvider>
      <Stack initialRouteName="index">
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(screens)" options={{ headerShown: false }} />
        <Stack.Screen name="add-habit" options={{ title: 'Add Habit' }} />
      </Stack>
    </HabitProvider>
  );
}
