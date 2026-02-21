import { Stack } from 'expo-router';

export default function ScreensLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen name="add-habit" />
            <Stack.Screen name="habit-details" />
            <Stack.Screen name="settings" />
        </Stack>
    );
}
