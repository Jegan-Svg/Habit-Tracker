import { Ionicons } from '@expo/vector-icons';
import { Habit } from '@/context/HabitContext';

// --- Types from achievements.tsx ---

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    earned: boolean;
    earnedDate?: string;
    progress?: number;
    maxProgress?: number;
}

export interface UserLevelData {
    currentLevel: number;
    currentXP: number;
    xpForNextLevel: number;
    tier: string;
    totalBadges: number;
}

export interface SeasonData {
    name: string;
    currentXP: number;
    maxXP: number;
    daysRemaining: number;
}

// --- Mock Data from achievements.tsx ---

export const MOCK_USER_LEVEL: UserLevelData = {
    currentLevel: 18,
    currentXP: 3450,
    xpForNextLevel: 5000,
    tier: 'Master',
    totalBadges: 12,
};

export const MOCK_SEASON: SeasonData = {
    name: 'Winter Season',
    currentXP: 1250,
    maxXP: 2500,
    daysRemaining: 14,
};

export const MOCK_ACHIEVEMENTS: Achievement[] = [
    {
        id: '1',
        title: '7 Day Streak',
        description: 'Complete all daily habits for 7 days in a row.',
        icon: 'flame',
        earned: true,
        earnedDate: '2025-01-15',
    },
    {
        id: '2',
        title: 'Early Bird',
        description: 'Complete a habit before 8 AM for 5 days.',
        icon: 'sunny',
        earned: true,
        earnedDate: '2025-01-20',
    },
    {
        id: '3',
        title: 'Consistency King',
        description: 'Maintain a 30-day streak.',
        icon: 'trophy',
        earned: false,
        progress: 18,
        maxProgress: 30,
    },
    {
        id: '4',
        title: 'Night Owl',
        description: 'Complete a habit after 10 PM for 5 days.',
        icon: 'moon',
        earned: false,
        progress: 2,
        maxProgress: 5,
    },
    {
        id: '5',
        title: 'Social Butterfly',
        description: 'Share your progress with a friend.',
        icon: 'share-social',
        earned: false,
        progress: 0,
        maxProgress: 1,
    },
    {
        id: '6',
        title: 'Habit Master',
        description: 'Complete 100 habits in total.',
        icon: 'star',
        earned: true,
        earnedDate: '2025-02-01',
    },
];

// --- Types from statistics.tsx ---

export type TimeRange = 'Day' | 'Week' | 'Month' | 'Year';

export interface HabitData {
    id: string;
    name: string;
    category: string;
    dailyGoal: string; // e.g., "30 min"
    streakDays: number;
}

export interface CompletionData {
    date: string; // ISO YYYY-MM-DD
    completionPercentage: number; // 0-100
    totalHabits: number;
    completedHabits: number;
}

// --- Mock Data from statistics.tsx ---

export const MOCK_HABITS: Habit[] = [
    {
        id: '1',
        name: 'Morning Run',
        category: 'HEALTH',
        meta: '30 min • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '2',
        name: 'Meditation',
        category: 'MINDFULNESS',
        meta: '10 min • Daily goal',
        completed: true,
        history: [new Date().toISOString().split('T')[0]],
    },
    {
        id: '3',
        name: 'Reading',
        category: 'PERSONAL GROWTH',
        meta: '20 pages • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '4',
        name: 'Coding',
        category: 'PRODUCTIVITY',
        meta: '1 hour • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '5',
        name: 'Drink Water',
        category: 'HEALTH',
        meta: '2L • Daily goal',
        completed: true,
        history: [new Date().toISOString().split('T')[0]],
    },
    {
        id: '6',
        name: 'Journaling',
        category: 'MINDFULNESS',
        meta: '1 entry • Daily goal',
        completed: false,
        history: [],
    },
];

export const generateMockCompletionData = (): CompletionData[] => {
    const data: CompletionData[] = [];
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        // Random completion between 40% and 100% with some variance
        const completion = Math.min(100, Math.max(40, Math.floor(Math.random() * 60) + 40 + Math.sin(i / 10) * 20));
        data.push({
            date: date.toISOString().split('T')[0],
            completionPercentage: completion,
            totalHabits: Math.floor(Math.random() * 2) + 10, // 10-12 habits
            completedHabits: Math.floor((completion / 100) * 11),
        });
    }
    return data.reverse(); // Oldest to newest
};

export const MOCK_COMPLETION_DATA = generateMockCompletionData();

// --- Types from settings.tsx ---

export interface UserProfile {
    name: string;
    joinYear: number;
    avatarUrl: any; // Using require() for local assets, string for remote
    tier: string;
}

export interface UserPreferences {
    theme: 'Dark' | 'Light' | 'System';
    remindersEnabled: boolean;
}

// --- Mock Data from settings.tsx ---

export const MOCK_USER_PROFILE: UserProfile = {
    name: 'Alex Rivera',
    joinYear: 2023,
    avatarUrl: require('../assets/images/favicon.png'), // Adjusted path relative to constants folder
    tier: 'Habit Master',
};

