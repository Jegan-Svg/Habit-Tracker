import { Stack } from "expo-router";
import { HabitProvider } from "../context/HabitContext";
import { ThemeProvider } from "../context/ThemeContext";
import { UserProvider } from "../context/UserContext";

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  return (
    <UserProvider>
      <ThemeProvider>
        <HabitProvider>
          <Stack initialRouteName="index">
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(screens)" options={{ headerShown: false }} />
          </Stack>
        </HabitProvider>
      </ThemeProvider>
    </UserProvider>
  );
}
