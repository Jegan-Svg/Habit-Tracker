import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useColorScheme as useDeviceColorScheme } from 'react-native';
import { LightTheme, DarkTheme } from '@/constants/Theme';

type ThemeColors = typeof DarkTheme | typeof LightTheme;

interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: () => void;
    colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType>({
    isDarkMode: true,
    toggleTheme: () => {},
    colors: DarkTheme,
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const deviceTheme = useDeviceColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(deviceTheme === 'dark');

    const toggleTheme = () => setIsDarkMode((prev) => !prev);
    const colors = isDarkMode ? DarkTheme : LightTheme;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};
