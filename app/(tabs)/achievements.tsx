import React, { useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Svg, Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';

// --- Types ---

interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    earned: boolean;
    earnedDate?: string;
    progress?: number; // 0-100 for ongoing
    maxProgress?: number;
}

interface UserLevelData {
    currentLevel: number;
    currentXP: number;
    xpForNextLevel: number;
    tier: string;
    totalBadges: number;
}

interface SeasonData {
    name: string;
    currentXP: number;
    maxXP: number;
    daysRemaining: number;
}

// --- Mock Data ---

const MOCK_USER_LEVEL: UserLevelData = {
    currentLevel: 18,
    currentXP: 3450,
    xpForNextLevel: 5000,
    tier: 'Master',
    totalBadges: 12,
};

const MOCK_SEASON: SeasonData = {
    name: 'Winter Season',
    currentXP: 1250,
    maxXP: 2500,
    daysRemaining: 14,
};

const MOCK_ACHIEVEMENTS: Achievement[] = [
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

// --- Components ---

const ProgressBar = ({ progress }: { progress: number }) => {
    return (
        <View style={styles.progressBarBackground}>
            <LinearGradient
                colors={['#4facfe', '#00f2fe']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBarFill, { width: `${progress}%` }]}
            />
        </View>
    );
};

const CircularProgress = ({
    progress,
    size = 120,
    strokeWidth = 10
}: {
    progress: number;
    size?: number;
    strokeWidth?: number;
}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Background Circle */}
                <Circle
                    stroke="rgba(255, 255, 255, 0.1)"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress Circle (Rotated to start from top) */}
                <Circle
                    stroke="#4facfe"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            {/* Center Content */}
            <View style={styles.circularContent}>
                <Text style={styles.levelText}>{MOCK_USER_LEVEL.currentLevel}</Text>
                <Text style={styles.levelLabel}>LEVEL</Text>
            </View>
        </View>
    );
};

const AchievementsScreen = () => {
    const router = useRouter();

    // --- Derived Calculations ---

    const levelProgress = useMemo(() => {
        // XP progress within current level
        return Math.min(100, Math.max(0, (MOCK_USER_LEVEL.currentXP / MOCK_USER_LEVEL.xpForNextLevel) * 100));
    }, []);

    const xpRemaining = useMemo(() => {
        return MOCK_USER_LEVEL.xpForNextLevel - MOCK_USER_LEVEL.currentXP;
    }, []);

    const seasonProgress = useMemo(() => {
        return Math.min(100, Math.max(0, (MOCK_SEASON.currentXP / MOCK_SEASON.maxXP) * 100));
    }, []);

    const unlockedAchievements = useMemo(() => {
        return MOCK_ACHIEVEMENTS.filter(a => a.earned).sort((a, b) => new Date(b.earnedDate || '').getTime() - new Date(a.earnedDate || '').getTime());
    }, []);

    const lockedAchievements = useMemo(() => {
        return MOCK_ACHIEVEMENTS.filter(a => !a.earned);
    }, []);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Achievements</Text>
                <TouchableOpacity>
                    <Ionicons name="share-outline" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Level Ring Section */}
                <View style={styles.levelSection}>
                    <CircularProgress progress={levelProgress} size={150} strokeWidth={12} />
                    <View style={styles.levelInfo}>
                        <Text style={styles.tierText}>{MOCK_USER_LEVEL.tier}</Text>
                        <Text style={styles.xpText}>{MOCK_USER_LEVEL.currentXP} / {MOCK_USER_LEVEL.xpForNextLevel} XP</Text>
                        <Text style={styles.xpRemainingText}>{xpRemaining} XP to next level</Text>
                    </View>
                </View>

                {/* Season Progress */}
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Season Progress</Text>
                        <Text style={styles.seasonTime}>{MOCK_SEASON.daysRemaining} days left</Text>
                    </View>
                    <View style={styles.seasonCard}>
                        <View style={styles.seasonHeader}>
                            <Text style={styles.seasonName}>{MOCK_SEASON.name}</Text>
                            <Text style={styles.seasonXP}>{MOCK_SEASON.currentXP} / {MOCK_SEASON.maxXP} XP</Text>
                        </View>
                        <ProgressBar progress={seasonProgress} />
                    </View>
                </View>

                {/* Unlocked Badges */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Recent Badges</Text>
                    <View style={styles.badgesGrid}>
                        {unlockedAchievements.map((achievement) => (
                            <View key={achievement.id} style={styles.badgeCard}>
                                <View style={styles.badgeIconContainer}>
                                    <Ionicons name={achievement.icon} size={32} color="#FFD700" />
                                </View>
                                <Text style={styles.badgeTitle}>{achievement.title}</Text>
                                <Text style={styles.badgeDate}>{achievement.earnedDate}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Locked Achievements */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Locked</Text>
                    {lockedAchievements.map((achievement) => {
                        const progress = achievement.maxProgress
                            ? Math.round(((achievement.progress || 0) / achievement.maxProgress) * 100)
                            : 0;

                        return (
                            <View key={achievement.id} style={styles.lockedCard}>
                                <View style={[styles.badgeIconContainer, styles.lockedIconContainer]}>
                                    <Ionicons name="lock-closed" size={24} color="#889eb5" />
                                </View>
                                <View style={styles.lockedInfo}>
                                    <Text style={styles.lockedTitle}>{achievement.title}</Text>
                                    <Text style={styles.lockedDesc}>{achievement.description}</Text>
                                    {achievement.maxProgress && (
                                        <View style={styles.progressContainer}>
                                            <View style={styles.miniProgressBarBg}>
                                                <View style={[styles.miniProgressBarFill, { width: `${progress}%` }]} />
                                            </View>
                                            <Text style={styles.progressText}>{achievement.progress}/{achievement.maxProgress}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        );
                    })}
                </View>

            </ScrollView>
        </View>
    );
};

export default AchievementsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A1C3C',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    levelSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    circularContent: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    levelText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
    },
    levelLabel: {
        fontSize: 12,
        color: '#889eb5',
        letterSpacing: 1,
    },
    levelInfo: {
        marginTop: 20,
        alignItems: 'center',
    },
    tierText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4facfe',
        marginBottom: 5,
    },
    xpText: {
        fontSize: 16,
        color: '#fff',
        marginBottom: 5,
    },
    xpRemainingText: {
        fontSize: 14,
        color: '#889eb5',
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    seasonTime: {
        fontSize: 14,
        color: '#4facfe',
    },
    seasonCard: {
        backgroundColor: '#162544',
        borderRadius: 16,
        padding: 20,
    },
    seasonHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    seasonName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    seasonXP: {
        fontSize: 14,
        color: '#889eb5',
    },
    progressBarBackground: {
        height: 8,
        backgroundColor: '#0A1C3C',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    badgeCard: {
        backgroundColor: '#162544',
        width: '48%',
        borderRadius: 16,
        padding: 15,
        alignItems: 'center',
        marginBottom: 15,
    },
    badgeIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255, 215, 0, 0.1)', // Gold tint
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
    },
    badgeTitle: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
        textAlign: 'center',
    },
    badgeDate: {
        color: '#889eb5',
        fontSize: 12,
    },
    lockedCard: {
        backgroundColor: '#162544',
        borderRadius: 16,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        opacity: 0.8, // Slight fade for locked look
        borderWidth: 1,
        borderColor: 'transparent',
    },
    lockedIconContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginRight: 15,
        marginBottom: 0,
        width: 50,
        height: 50,
    },
    lockedInfo: {
        flex: 1,
    },
    lockedTitle: {
        color: '#ccc', // Grayer title
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    lockedDesc: {
        color: '#667',
        fontSize: 12,
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniProgressBarBg: {
        flex: 1,
        height: 4,
        backgroundColor: '#0A1C3C',
        borderRadius: 2,
        marginRight: 10,
        overflow: 'hidden',
    },
    miniProgressBarFill: {
        height: '100%',
        backgroundColor: '#4facfe',
        borderRadius: 2,
    },
    progressText: {
        color: '#889eb5',
        fontSize: 10,
    },
});
