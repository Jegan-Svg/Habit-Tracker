import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface Habit {
    id: string;
    name: string;
    category: string;
    meta: string;
    completed: boolean;
}

interface HabitContextType {
    habits: Habit[];
    addHabit: (habit: Habit) => void;
    toggleHabit: (id: string) => void;
    deleteHabit: (id: string) => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [habits, setHabits] = useState<Habit[]>([
        {
            id: '1',
            name: 'Morning Meditation',
            category: 'HEALTH',
            meta: '10 mins • Completed 8:00 AM',
            completed: true,
        },
        {
            id: '2',
            name: 'Hydration Goal',
            category: 'HEALTH',
            meta: '2.5L • 4/8 glasses',
            completed: false,
        },
        {
            id: '3',
            name: 'Deep Work',
            category: 'WORK',
            meta: '45 mins • Focused study',
            completed: false,
        },
        {
            id: '4',
            name: 'Evening Gym',
            category: 'HEALTH',
            meta: '60 mins • Strength training',
            completed: false,
        },
    ]);

    const addHabit = (habit: Habit) => {
        setHabits((prev) => [...prev, habit]);
    };

    const toggleHabit = (id: string) => {
        setHabits((prev) =>
            prev.map((habit) =>
                habit.id === id ? { ...habit, completed: !habit.completed } : habit
            )
        );
    };

    const deleteHabit = (id: string) => {
        setHabits((prev) => prev.filter((habit) => habit.id !== id));
    };

    return (
        <HabitContext.Provider value={{ habits, addHabit, toggleHabit, deleteHabit }}>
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
