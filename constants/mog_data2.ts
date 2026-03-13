import { Ionicons } from '@expo/vector-icons';
import { Habit } from '@/context/HabitContext';
import { Achievement, UserLevelData, SeasonData, TimeRange, HabitData, CompletionData, UserProfile, UserPreferences } from './mog_data'; // Reusing the types from mog_data

// --- Mock Data Set 2 (e.g., Fitness / Discipline Focus) ---

export const MOCK_USER_LEVEL_2: UserLevelData = {
    currentLevel: 42,
    currentXP: 8750,
    xpForNextLevel: 10000,
    tier: 'Grandmaster',
    totalBadges: 28,
};

export const MOCK_SEASON_2: SeasonData = {
    name: 'Summer Body Challenge',
    currentXP: 4500,
    maxXP: 5000,
    daysRemaining: 7,
};

export const MOCK_ACHIEVEMENTS_2: Achievement[] = [
    {
        id: '101',
        title: 'Iron Pumper',
        description: 'Log 20 weightlifting sessions.',
        icon: 'barbell',
        earned: true,
        earnedDate: '2025-05-10',
    },
    {
        id: '102',
        title: 'Marathoner',
        description: 'Run 100 miles total.',
        icon: 'walk',
        earned: true,
        earnedDate: '2025-06-01',
    },
    {
        id: '103',
        title: 'Zen Master',
        description: 'Complete 50 meditation sessions.',
        icon: 'leaf',
        earned: false,
        progress: 42,
        maxProgress: 50,
    },
    {
        id: '104',
        title: 'Hydration Hero',
        description: 'Drink a gallon of water for 30 consecutive days.',
        icon: 'water',
        earned: false,
        progress: 15,
        maxProgress: 30,
    },
    {
        id: '105',
        title: 'Early Riser',
        description: 'Wake up before 6 AM for a whole month.',
        icon: 'alarm',
        earned: false,
        progress: 5,
        maxProgress: 30,
    },
    {
        id: '106',
        title: 'Unstoppable',
        description: 'Reach an overall habit streak of 365 days.',
        icon: 'rocket',
        earned: true,
        earnedDate: '2025-01-01',
    },
];

export const MOCK_HABITS_2: Habit[] = [
    {
        id: '10',
        name: 'Heavy Lifting',
        category: 'HEALTH',
        meta: '45 min • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '11',
        name: 'Yoga',
        category: 'MINDFULNESS',
        meta: '20 min • Daily goal',
        completed: true,
        history: [new Date().toISOString().split('T')[0]],
    },
    {
        id: '12',
        name: 'Learn Spanish',
        category: 'PERSONAL GROWTH',
        meta: '1 lesson • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '13',
        name: 'Write Novel',
        category: 'PRODUCTIVITY',
        meta: '500 words • Daily goal',
        completed: false,
        history: [],
    },
    {
        id: '14',
        name: 'Protein Shake',
        category: 'HEALTH',
        meta: '1 serving • Daily goal',
        completed: true,
        history: [new Date().toISOString().split('T')[0]],
    },
    {
        id: '15',
        name: 'Gratitude Journal',
        category: 'MINDFULNESS',
        meta: '3 things • Daily goal',
        completed: false,
        history: [],
    },
];

export const generateMockCompletionData2 = (): CompletionData[] => {
    const data: CompletionData[] = [];
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        // Consistently high completion
        const completion = Math.min(100, Math.max(70, Math.floor(Math.random() * 30) + 70 + Math.cos(i / 15) * 10));
        data.push({
            date: date.toISOString().split('T')[0],
            completionPercentage: completion,
            totalHabits: Math.floor(Math.random() * 2) + 6, // 6-7 habits
            completedHabits: Math.floor((completion / 100) * 7),
        });
    }
    return data.reverse(); 
};

export const MOCK_COMPLETION_DATA_2 = generateMockCompletionData2();

export const MOCK_USER_PROFILE_2: UserProfile = {
    name: 'Sarah Connor',
    joinYear: 2021,
    avatarUrl: require('../assets/images/favicon.png'),
    tier: 'Legend',
};
