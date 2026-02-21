import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Habit {
    id: string;
    name: string;
    category: string;
    meta: string;
    completed: boolean;
    color?: string;
    history: string[]; // List of dates 'YYYY-MM-DD' when completed
}

interface HabitContextType {
    habits: Habit[];
    addHabit: (habit: Habit) => void;
    toggleHabit: (id: string) => void;
    deleteHabit: (id: string) => void;
    getHabitStats: (id: string) => { currentStreak: number, totalCompletions: number };
    isLoading: boolean;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

const HABITS_STORAGE_KEY = '@habits_data';

export const HabitProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initial load from storage
    useEffect(() => {
        const loadHabits = async () => {
            try {
                const storedHabits = await AsyncStorage.getItem(HABITS_STORAGE_KEY);
                if (storedHabits) {
                    setHabits(JSON.parse(storedHabits));
                } else {
                    // Seed initial data if empty
                    const initialData: Habit[] = [
                        {
                            id: '1',
                            name: 'Morning Meditation',
                            category: 'HEALTH',
                            meta: '10 mins • Completed 8:00 AM',
                            completed: true,
                            history: [new Date().toISOString().split('T')[0]],
                        },
                        {
                            id: '2',
                            name: 'Hydration Goal',
                            category: 'HEALTH',
                            meta: '2.5L • 4/8 glasses',
                            completed: false,
                            history: [],
                        },
                        {
                            id: '3',
                            name: 'Deep Work',
                            category: 'WORK',
                            meta: '45 mins • Focused study',
                            completed: false,
                            history: [],
                        },
                        {
                            id: '4',
                            name: 'Evening Gym',
                            category: 'HEALTH',
                            meta: '60 mins • Strength training',
                            completed: false,
                            history: [],
                        },
                    ];
                    setHabits(initialData);
                    await AsyncStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(initialData));
                }
            } catch (error) {
                console.error('Failed to load habits', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadHabits();
    }, []);

    // Helper to save current habits to storage
    const saveHabits = async (newHabits: Habit[]) => {
        try {
            await AsyncStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(newHabits));
        } catch (error) {
            console.error('Failed to save habits', error);
        }
    };

    const addHabit = (habit: Habit) => {
        const newHabits = [...habits, habit];
        setHabits(newHabits);
        saveHabits(newHabits);
    };

    const toggleHabit = (id: string) => {
        const today = new Date().toISOString().split('T')[0];
        const newHabits = habits.map((habit) => {
            if (habit.id === id) {
                const isCompleting = !habit.completed;
                const newHistory = isCompleting
                    ? [...new Set([...habit.history, today])]
                    : habit.history.filter(d => d !== today);
                return { ...habit, completed: isCompleting, history: newHistory };
            }
            return habit;
        });
        setHabits(newHabits);
        saveHabits(newHabits);
    };

    const deleteHabit = (id: string) => {
        const newHabits = habits.filter((habit) => habit.id !== id);
        setHabits(newHabits);
        saveHabits(newHabits);
    };

    const getHabitStats = (id: string) => {
        const habit = habits.find(h => h.id === id);
        if (!habit) return { currentStreak: 0, totalCompletions: 0 };

        const sortedHistory = [...habit.history].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
        let streak = 0;
        let checkDate = new Date();
        checkDate.setHours(0, 0, 0, 0);

        // Simple streak logic
        for (const dateStr of sortedHistory) {
            const d = new Date(dateStr);
            d.setHours(0, 0, 0, 0);
            const diffDays = Math.floor((checkDate.getTime() - d.getTime()) / (1000 * 3600 * 24));

            if (diffDays <= 1) {
                streak++;
                checkDate = d;
            } else {
                break;
            }
        }

        return { currentStreak: streak, totalCompletions: habit.history.length };
    };

    return (
        <HabitContext.Provider value={{ habits, addHabit, toggleHabit, deleteHabit, getHabitStats, isLoading }}>
            {children}
        </HabitContext.Provider>
    );
};

export const useHabits = () => {
    const context = useContext(HabitContext);
    if (context === undefined) {
        throw new Error('useHabits must be used within a HabitProvider');
    }
    return context;
};
